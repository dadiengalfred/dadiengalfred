import OpenAI from "openai";
import Parser from "rss-parser";
import BlogPost from "@/models/BlogPost";
import dbConnect from "@/lib/db";

const openai = new OpenAI({
  apiKey: process.env.GITHUB_TOKEN,
  baseURL: "https://models.inference.ai.azure.com",
});

const parser = new Parser();

// Curated list of Tech RSS Feeds
const RSS_FEEDS = [
  "https://techcrunch.com/feed/",
  "https://www.wired.com/feed/rss",
  "https://www.engadget.com/rss.xml",
  "https://www.theverge.com/rss/index.xml",
  "https://mashable.com/feeds/rss/tech",
  "https://www.cnet.com/rss/news/",
  "https://gizmodo.com/rss",
  "https://www.digitaltrends.com/feed/",
  "https://feeds.arstechnica.com/arstechnica/index",
];

export async function fetchTrendingNews() {
  let allItems: any[] = [];

  // Fetch from all feeds
  for (const feed of RSS_FEEDS) {
    try {
      const feedData = await parser.parseURL(feed);
      // Get items from last 24 hours only
      const recentItems = feedData.items.filter((item) => {
        const date = new Date(item.pubDate || "");
        const yesterday = new Date();
        yesterday.setHours(yesterday.getHours() - 24);
        return date > yesterday;
      });
      allItems = [...allItems, ...recentItems.slice(0, 3)]; // Take top 3 from each
    } catch (e) {
      console.error(`Error fetching feed ${feed}:`, e);
    }
  }

  // Deduplicate by title similarity (simple check)
  const uniqueItems = [];
  const seenTitles = new Set();

  for (const item of allItems) {
    const simplifiedTitle = item.title?.toLowerCase().slice(0, 20);
    if (!seenTitles.has(simplifiedTitle)) {
      seenTitles.add(simplifiedTitle);
      uniqueItems.push(item);
    }
  }

  return uniqueItems.slice(0, 5); // Return top 5 potential candidates
}

export async function generateBlogPost(article: any) {
  await dbConnect();

  // Check if we already covered this source URL
  const exists = await BlogPost.exists({ sourceUrl: article.link });
  if (exists) {
    console.log("Article already processed:", article.title);
    return null; // Skip
  }

  const prompt = `
    You are an expert tech journalist for the 'Xaiden Labs' blog. 
    Write a comprehensive, engaging blog post based on this news update:
    
    Title: ${article.title}
    Snippet: ${article.contentSnippet || article.content}
    Link: ${article.link}
    
    Guidelines:
    1. Title: Catchy, modern, SEO-optimized.
    2. Summary: 2 sentences hooking the reader.
    3. Content: HTML format. Use <h2> for subsections. Keep it professional but exciting. Deep dive into the implications. Mention "Xaiden Labs" perspective if relevant (innovation focus).
    4. Tags: Comma separated list of 5 tags.
    5. Be original, do not just copy the snippet.
    
    Return JSON format:
    {
        "title": "...",
        "summary": "...",
        "content": "...",
        "tags": ["..."]
    }
    `;

  try {
    const completion = await openai.chat.completions.create({
      model: "gpt-4o",
      messages: [
        {
          role: "system",
          content: "You are a professional tech blogger returning strict JSON.",
        },
        { role: "user", content: prompt },
      ],
      response_format: { type: "json_object" },
    });

    const content = completion.choices[0].message.content;
    if (!content) throw new Error("No content generated");

    const data = JSON.parse(content);

    // Slug generation
    const slug = data.title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)+/g, "");

    // 1. Try AI Image Generation (User Request)
    let imageUrl = null;
    try {
      console.log("Attempting AI Image Generation...");
      const response = await openai.images.generate({
        model: "dall-e-3",
        prompt: `A futuristic, high-tech, cinematic cover image for a blog post titled "${data.title}". The style should be cyberpunk, neon, dark mode, highly detailed, 8k resolution. Abstract and conceptual.`,
        n: 1,
        size: "1024x1024",
      });

      if (!response.data || !response.data[0] || !response.data[0].url) {
        console.warn("DALL-E 3 returned no image data. Falling back.");
        // Fallback logic is below, so we just want to ensure we don't crash here.
        // If we throw here, it goes to catch block which might be too broad if we want to try other methods?
        // Actually, the next lines try to assign `imageUrl`.
        // If we don't assign it, we fall through to the next strategy?
        // Looking at the code (I'll need to see it to be sure, but I'll safe guard the access)
        throw new Error("No image data from DALL-E");
      }

      imageUrl = response.data[0].url;
    } catch (e) {
      console.log(
        "AI Image Generation failed (likely unavailable on this tier), falling back to scraper.",
        e,
      );
    }

    // 2. Fallback: RSS Metadata
    if (!imageUrl) {
      imageUrl =
        article.enclosure?.url ||
        article["media:content"]?.["$"]?.url ||
        article["media:content"]?.url ||
        article.image?.url;
    }

    // 3. Fallback: RSS Content Regex
    if (!imageUrl && (article.content || article["content:encoded"])) {
      const content = article["content:encoded"] || article.content;
      const imgMatch = content.match(/<img[^>]+src="([^">]+)"/);
      if (imgMatch) imageUrl = imgMatch[1];
    }

    // 4. Fallback: Scrape Source URL Use Fetch
    if (!imageUrl && article.link) {
      try {
        console.log("Fetching OG image from:", article.link);
        const res = await fetch(article.link, {
          headers: { "User-Agent": "Mozilla/5.0 (compatible; Bot/1.0)" },
        });
        if (res.ok) {
          const html = await res.text();
          const ogMatch = html.match(
            /<meta\s+property="og:image"\s+content="([^"]+)"/i,
          );
          if (ogMatch) imageUrl = ogMatch[1];
        }
      } catch (e) {
        console.error("Failed to fetch OG image:", e);
      }
    }

    const newPost = await BlogPost.create({
      title: data.title,
      slug: `${slug}-${Date.now()}`, // Ensure uniqueness
      content: data.content,
      summary: data.summary,
      coverImage: imageUrl,
      tags: data.tags,
      sourceUrl: article.link,
      isAutoGenerated: true,
      status: "published", // Auto-publish for now as requested "bot adds updates"
      author: "Alfred AI Bot",
      createdAt: new Date(),
    });

    return newPost;
  } catch (error) {
    console.error("AI Generation failed:", error);
    return null;
  }
}

export async function runBlogBot() {
  console.log("Starting Blog Bot...");
  const articles = await fetchTrendingNews();
  console.log(`Found ${articles.length} candidates.`);

  let createdCount = 0;

  // Process candidates until we have 2 new posts or run out
  for (const article of articles) {
    if (createdCount >= 2) break;

    const post = await generateBlogPost(article);
    if (post) createdCount++;
  }

  return { created: createdCount, candidates: articles.length };
}

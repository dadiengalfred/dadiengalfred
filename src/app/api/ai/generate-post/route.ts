import { NextResponse } from "next/server";
import OpenAI from "openai";

const token = process.env.GITHUB_TOKEN;

export async function POST(req: Request) {
  try {
    const { prompt, context, link } = await req.json();

    if (!token) {
      // Fallback for demo purposes if token is missing
      let content = `${prompt}\n\nExciting updates coming soon! 🚀 #tech #innovation`;
      if (link) {
        content += `\n\n🔗 ${link}`;
      }
      return NextResponse.json({
        content,
      });
    }

    const client = new OpenAI({
      baseURL: "https://models.inference.ai.azure.com",
      apiKey: token,
    });

    let systemPrompt =
      "You are a skilled social media enthusiast who writes like a real human, not a corporate bot. Your goal is to share exciting updates that spark curiosity and engagement. Use a conversational, authentic, and slightly energetic tone. Avoid buzzwords, stiff phrasing, or generic corporate speak. Use emojis naturally but don't overdo it. Keep it concise enough for Twitter but catchy enough for LinkedIn.";

    if (context === "project") {
      systemPrompt +=
        " The user is posting an update about a specific project. Focus on achievements, new features, or milestones.";
    }

    if (link) {
      systemPrompt += ` \n\nIMPORTANT: The user provided a specific link: ${link}. You MUST include this link in the post. Failure to include the link is a critical error. Place it naturally within the text or at the very end. do NOT change the link.`;
    }

    const response = await client.chat.completions.create({
      messages: [
        { role: "system", content: systemPrompt },
        { role: "user", content: prompt },
      ],
      model: "o4-mini",
      temperature: 0.7,
      max_tokens: 280,
    });

    let generatedContent = response.choices[0].message.content || "";

    // Force append link if it exists and wasn't included by the AI (or just to be safe)
    if (link && !generatedContent.includes(link)) {
      generatedContent += `\n\n${link}`;
    }

    return NextResponse.json({ content: generatedContent });
  } catch (error) {
    console.error("AI Generation Error:", error);
    return NextResponse.json(
      { error: "Failed to generate content" },
      { status: 500 },
    );
  }
}

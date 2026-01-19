import { NextResponse } from "next/server";
import dbConnect from "@/lib/db";
import Post from "@/models/Post";
import { auth } from "@/auth";

export async function GET() {
  try {
    const session = await auth();
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    await dbConnect();
    const posts = await Post.find({}).sort({ createdAt: -1 });

    return NextResponse.json({ success: true, posts });
  } catch (error) {
    console.error("Fetch Posts Error:", error);
    return NextResponse.json(
      { success: false, error: "Failed to fetch posts" },
      { status: 500 },
    );
  }
}

export async function POST(req: Request) {
  try {
    const session = await auth();
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    await dbConnect();
    const body = await req.json();

    const { default: Post } = await import("@/models/Post");
    const { SocialService } = await import("@/lib/services/social");

    // Create the post entry first as "Draft" or "Processing"
    const post = await Post.create({
      ...body,
      status: "processing",
    });

    // Determine platforms
    const platforms = body.platforms || [];

    // Trigger Posting (Async)
    // In a real app, this should be a background job (BullMQ, customized worker, etc.)
    // For now, we await it to return immediate feedback, or fire-and-forget?
    // User wants "bot" feel, so let's await to give success message.

    // Call Real Social Service
    const results = await SocialService.post(
      body.content,
      platforms,
      body.imageUrl,
    );

    // Check if any failed
    const hasFailures = results.some((r) => !r.success);
    const allFailed = results.every((r) => !r.success);

    // Update Post Status
    post.status = allFailed
      ? "failed"
      : hasFailures
        ? "partially_published"
        : "published";
    post.platforms = results.map((r) => r.platform); // Ensure platforms match exactly what was attempted? Or keep requested?
    // Actually we should store the results/ids optionally? For now just status.

    await post.save();

    if (hasFailures) {
      console.error("Social Posting Partial/Full Failure:", results);
    }

    return NextResponse.json({ success: true, post });
  } catch (error) {
    console.error("Create Post Error:", error);
    return NextResponse.json(
      { success: false, error: "Failed to create post" },
      { status: 500 },
    );
  }
}

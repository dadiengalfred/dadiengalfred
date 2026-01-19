import { NextResponse } from "next/server";
import { runBlogBot } from "@/lib/blog-bot";

export async function GET(req: Request) {
  // Simple protection: Check for a secret query param if needed
  // In Vercel Cron, you usually check headers.
  // For now, we'll allow it to be public or triggered by admin.

  try {
    const result = await runBlogBot();
    return NextResponse.json({ success: true, ...result });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message },
      { status: 500 },
    );
  }
}

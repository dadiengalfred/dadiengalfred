import { NextResponse } from "next/server";
import dbConnect from "@/lib/db";
import GlobalStats from "@/models/GlobalStats";
import ActivityLog from "@/models/ActivityLog";

export async function POST(request: Request) {
  try {
    await dbConnect();

    const body = await request.json().catch(() => ({}));
    const path = typeof body.path === "string" && body.path.startsWith("/")
      ? body.path.slice(0, 500)
      : "/";

    const stats = await GlobalStats.findOneAndUpdate(
      {},
      { $inc: { totalViews: 1 } },
      { new: true, upsert: true, setDefaultsOnInsert: true }
    );

    const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "Unknown";
    const country = request.headers.get("x-vercel-ip-country") || "Unknown";
    const city = request.headers.get("x-vercel-ip-city") || "Unknown";
    const location = city !== "Unknown" ? `${city}, ${country}` : country;

    try {
      await ActivityLog.create({
        action: "Page View",
        target: path,
        type: "traffic",
        severity: "info",
        ip,
        location,
        meta: { userAgent: request.headers.get("user-agent") || "Unknown" },
      });
    } catch (e) {
      console.error("Failed to log visitor", e);
    }

    return NextResponse.json({ success: true, views: stats.totalViews });
  } catch (error) {
    console.error("Failed to track view:", error);
    return NextResponse.json({ success: false }, { status: 500 });
  }
}

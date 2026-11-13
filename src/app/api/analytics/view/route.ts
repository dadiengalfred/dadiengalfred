import { NextResponse } from "next/server";
import dbConnect from "@/lib/db";
import GlobalStats from "@/models/GlobalStats";

export async function POST(request: Request) {
  try {
    await dbConnect();

    // Upsert the stats document (create if not exists)
    // We assume only one document for global stats
    const stats = await GlobalStats.findOneAndUpdate(
      {},
      { $inc: { totalViews: 1 } },
      { new: true, upsert: true, setDefaultsOnInsert: true }
    );

    // Track Visitor Details
    const ip = request.headers.get("x-forwarded-for") || "Unknown Icon";
    const country = request.headers.get("x-vercel-ip-country") || "Unknown";
    const city = request.headers.get("x-vercel-ip-city") || "Unknown";
    const location = city !== "Unknown" ? `${city}, ${country}` : country;

    // Log separate "Traffic" entry (maybe throttle this in prod, but fine for now)
    // We only log if it's not a generic localhost hit to keep DB clean, OR we log everything for "Real Data" request.
    // Let's log everything.
    try {
      // Dynamic import to avoid circular dep issues in some setups, though simple import is fine here.
      const ActivityLog = (await import("@/models/ActivityLog")).default;
      await ActivityLog.create({
        action: "Page View",
        target: "Portfolio",
        type: "traffic",
        severity: "info",
        ip,
        location,
        meta: { userAgent: request.headers.get("user-agent") },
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

import { NextResponse } from "next/server";
import dbConnect from "@/lib/db";
import GlobalStats from "@/models/GlobalStats";

export async function POST() {
  try {
    await dbConnect();

    // Upsert the stats document (create if not exists)
    // We assume only one document for global stats
    const stats = await GlobalStats.findOneAndUpdate(
      {},
      { $inc: { totalViews: 1 } },
      { new: true, upsert: true, setDefaultsOnInsert: true }
    );

    return NextResponse.json({ success: true, views: stats.totalViews });
  } catch (error) {
    console.error("Failed to track view:", error);
    return NextResponse.json({ success: false }, { status: 500 });
  }
}

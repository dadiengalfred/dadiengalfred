import { NextResponse } from "next/server";
import dbConnect from "@/lib/db";
import Project from "@/models/Project";
import GlobalStats from "@/models/GlobalStats";
import ActivityLog from "@/models/ActivityLog";
import mongoose from "mongoose";

export async function GET() {
  try {
    await dbConnect();

    // Parallel fetch for performance
    const [projectCount, stats, recentActivity] = await Promise.all([
      Project.countDocuments(),
      GlobalStats.findOne({}),
      ActivityLog.find().sort({ createdAt: -1 }).limit(5),
    ]);

    // Mock System Health check (DB connection state)
    // 0: disconnected, 1: connected, 2: connecting, 3: disconnecting
    const dbState = mongoose.connection.readyState;
    const systemHealth = dbState === 1 ? 98 + Math.random() : 0; // Mock 98-99% if connected

    return NextResponse.json({
      success: true,
      data: {
        projectCount,
        totalViews: stats?.totalViews || 0,
        systemHealth: systemHealth > 0 ? systemHealth.toFixed(1) : "Critical",
        recentActivity,
      },
    });
  } catch (error) {
    console.error("Failed to fetch admin stats:", error);
    return NextResponse.json(
      { success: false, error: "Failed to fetch stats" },
      { status: 500 }
    );
  }
}

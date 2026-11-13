import { NextResponse } from "next/server";
import dbConnect from "@/lib/db";
import ActivityLog from "@/models/ActivityLog";
import BlockedIp from "@/models/BlockedIp";
import { auth } from "@/auth";

export async function GET() {
  try {
    const session = await auth();
    if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    await dbConnect();

    // 1. Alert Counts by Severity
    // We'll count logs from the last 7 days
    const sevenDaysAgo = new Date();
    sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);

    const severityCounts = await ActivityLog.aggregate([
      {
        $match: {
          createdAt: { $gte: sevenDaysAgo },
          type: { $in: ["security", "threat"] },
          action: { $ne: "view_page" },
        },
      },
      { $group: { _id: "$severity", count: { $sum: 1 } } },
    ]);

    const alerts = {
      critical: severityCounts.find((x) => x._id === "critical")?.count || 0,
      high: severityCounts.find((x) => x._id === "high")?.count || 0,
      medium: severityCounts.find((x) => x._id === "medium")?.count || 0,
      low: severityCounts.find((x) => x._id === "low")?.count || 0,
    };

    // 2. Heatmap/Map Data (Recent Traffic)
    const recentTraffic = await ActivityLog.find({
      type: "traffic",
      location: { $ne: "Unknown" },
      createdAt: { $gte: sevenDaysAgo },
    })
      .select("ip location createdAt")
      .sort({ createdAt: -1 })
      .limit(50);

    // Group by IP count for heatmap-ish representation
    const ipCounts: Record<string, number> = {};
    recentTraffic.forEach((log) => {
      if (log.ip) ipCounts[log.ip] = (ipCounts[log.ip] || 0) + 1;
    });
    const distinctIPs = Object.keys(ipCounts).map((ip) => ({
      ip,
      count: ipCounts[ip],
    }));

    // 3. Blocked IPs
    const blockedIps = await BlockedIp.find().sort({ createdAt: -1 });

    // 4. Recent Security Events
    const recentSecurityEvents = await ActivityLog.find({
      type: { $in: ["security", "threat"] }, // Focus on actual security items for the table
      action: { $ne: "view_page" },
    })
      .sort({ createdAt: -1 })
      .limit(20);

    return NextResponse.json({
      success: true,
      data: {
        alerts,
        networkData: {
          ips: distinctIPs.slice(0, 10),
          recentTraffic,
        },
        recentEvents: recentSecurityEvents,
        blockedIps: blockedIps || [],
      },
    });
  } catch (error) {
    console.error("Failed to fetch security stats:", error);
    return NextResponse.json(
      { success: false, error: "Failed to fetch stats" },
      { status: 500 },
    );
  }
}

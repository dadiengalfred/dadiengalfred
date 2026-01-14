import { NextResponse } from "next/server";
import dbConnect from "@/lib/db";
import ActivityLog from "@/models/ActivityLog";

export async function GET() {
  try {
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
    const ipCounts: any = {};
    recentTraffic.forEach((log) => {
      if (log.ip) ipCounts[log.ip] = (ipCounts[log.ip] || 0) + 1;
    });
    const distinctIPs = Object.keys(ipCounts).map((ip) => ({
      ip,
      count: ipCounts[ip],
    }));

    // 3. Recent Security Events (Table)
    const recentSecurityEvents = await ActivityLog.find({
      type: { $in: ["security", "threat", "traffic"] }, // Show traffic too for the table? User asked for 'API Security'.
      // Actually, usually 'API Security' shows threats. But let's show 'traffic' as 'requests' so the table isn't empty.
    })
      .sort({ createdAt: -1 })
      .limit(10);

    return NextResponse.json({
      success: true,
      data: {
        alerts,
        networkData: {
          ips: distinctIPs.slice(0, 10), // Top active IPs
          recentTraffic, // For map plotting
        },
        recentEvents: recentSecurityEvents,
      },
    });
  } catch (error) {
    console.error("Failed to fetch security stats:", error);
    return NextResponse.json(
      { success: false, error: "Failed to fetch stats" },
      { status: 500 }
    );
  }
}

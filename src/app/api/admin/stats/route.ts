import { NextResponse } from "next/server";
import { auth } from "@/auth";
import dbConnect from "@/lib/db";
import ActivityLog from "@/models/ActivityLog";
import BlogPost from "@/models/BlogPost";
import Booking from "@/models/Booking";
import Contact from "@/models/Contact";
import GlobalStats from "@/models/GlobalStats";
import Project from "@/models/Project";
import mongoose from "mongoose";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const session = await auth();
    if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    await dbConnect();
    const now = new Date();
    const weekStart = new Date(now);
    weekStart.setHours(0, 0, 0, 0);
    weekStart.setDate(weekStart.getDate() - 6);

    const [
      projectCount,
      projectsThisWeek,
      clickSummary,
      topProjects,
      globalStats,
      viewsThisWeek,
      clicksThisWeek,
      contacts,
      unreadMessages,
      bookings,
      pendingBookings,
      confirmedBookings,
      blogPosts,
      publishedPosts,
      draftPosts,
      blogViewSummary,
      recentActivity,
      trendLogs,
      securityAlerts,
    ] = await Promise.all([
      Project.countDocuments(),
      Project.countDocuments({ createdAt: { $gte: weekStart } }),
      Project.aggregate<{ total: number }>([{ $group: { _id: null, total: { $sum: "$clicks" } } }]),
      Project.find().sort({ clicks: -1, order: 1 }).limit(5).select("title clicks link").lean(),
      GlobalStats.findOne().lean(),
      ActivityLog.countDocuments({
        createdAt: { $gte: weekStart },
        $or: [
          { action: "Page View" },
          { action: "view_page", target: { $not: /^\/(admin|login)(\/|$)/ } },
        ],
      }),
      ActivityLog.countDocuments({ action: "Project Clicked", createdAt: { $gte: weekStart } }),
      Contact.countDocuments(),
      Contact.countDocuments({ status: "unread" }),
      Booking.countDocuments(),
      Booking.countDocuments({ status: "pending" }),
      Booking.countDocuments({ status: "confirmed" }),
      BlogPost.countDocuments(),
      BlogPost.countDocuments({ status: "published" }),
      BlogPost.countDocuments({ status: "draft" }),
      BlogPost.aggregate<{ total: number }>([{ $group: { _id: null, total: { $sum: "$views" } } }]),
      ActivityLog.find().sort({ createdAt: -1 }).limit(10).select("action target type severity createdAt").lean(),
      ActivityLog.find({
        createdAt: { $gte: weekStart },
        $or: [
          { action: { $in: ["Page View", "Project Clicked"] } },
          { action: "view_page", target: { $not: /^\/(admin|login)(\/|$)/ } },
        ],
      }).select("action createdAt").lean(),
      ActivityLog.countDocuments({
        type: { $in: ["security", "threat"] },
        action: { $ne: "view_page" },
        createdAt: { $gte: weekStart },
      }),
    ]);

    const trend = Array.from({ length: 7 }, (_, index) => {
      const date = new Date(weekStart);
      date.setDate(weekStart.getDate() + index);
      return {
        date: date.toISOString().slice(0, 10),
        label: date.toLocaleDateString("en-US", { weekday: "short" }),
        views: 0,
        clicks: 0,
      };
    });
    const trendByDate = new Map(trend.map((day) => [day.date, day]));
    for (const log of trendLogs) {
      const day = trendByDate.get(new Date(log.createdAt).toISOString().slice(0, 10));
      if (!day) continue;
      if (log.action === "Project Clicked") day.clicks += 1;
      else day.views += 1;
    }

    const healthy = mongoose.connection.readyState === 1;
    return NextResponse.json({
      success: true,
      data: {
        projects: { total: projectCount, thisWeek: projectsThisWeek },
        analytics: {
          totalViews: globalStats?.totalViews || 0,
          viewsThisWeek,
          totalClicks: clickSummary[0]?.total || 0,
          clicksThisWeek,
          trend,
        },
        messages: { total: contacts, unread: unreadMessages },
        bookings: { total: bookings, pending: pendingBookings, confirmed: confirmedBookings },
        blog: {
          total: blogPosts,
          published: publishedPosts,
          drafts: draftPosts,
          totalViews: blogViewSummary[0]?.total || 0,
        },
        system: { healthy, status: healthy ? "Operational" : "Offline", securityAlerts },
        topProjects,
        recentActivity,
      },
    });
  } catch (error) {
    console.error("Failed to fetch admin stats:", error);
    return NextResponse.json({ success: false, error: "Failed to fetch stats" }, { status: 500 });
  }
}

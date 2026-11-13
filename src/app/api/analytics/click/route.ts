import { NextRequest, NextResponse } from "next/server";
import dbConnect from "@/lib/db";
import Project from "@/models/Project";
import ActivityLog from "@/models/ActivityLog";

export async function POST(request: NextRequest) {
  try {
    await dbConnect();
    const { projectId } = await request.json();

    if (!projectId) {
      return NextResponse.json(
        { success: false, error: "Missing projectId" },
        { status: 400 }
      );
    }

    const project = await Project.findByIdAndUpdate(
      projectId,
      { $inc: { clicks: 1 } },
      { new: true }
    );

    if (!project) {
      return NextResponse.json(
        { success: false, error: "Project not found" },
        { status: 404 }
      );
    }

    // Log Activity
    await ActivityLog.create({
      action: "Project Clicked",
      target: project.title,
      meta: { projectId: project._id },
    });

    return NextResponse.json({ success: true, clicks: project.clicks });
  } catch (error) {
    console.error("Failed to track click:", error);
    return NextResponse.json({ success: false }, { status: 500 });
  }
}

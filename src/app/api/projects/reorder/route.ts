import { NextRequest, NextResponse } from "next/server";
import dbConnect from "@/lib/db";
import Project from "@/models/Project";

export async function PUT(request: NextRequest) {
  await dbConnect();

  try {
    const { items } = await request.json();

    if (!items || !Array.isArray(items)) {
      return NextResponse.json(
        { success: false, error: "Invalid items format" },
        { status: 400 }
      );
    }

    // Update orders in parallel
    await Promise.all(
      items.map((item: { _id: string; order: number }) =>
        Project.findByIdAndUpdate(item._id, { order: item.order })
      )
    );

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Reorder error:", error);
    return NextResponse.json(
      { success: false, error: "Failed to reorder projects" },
      { status: 400 }
    );
  }
}

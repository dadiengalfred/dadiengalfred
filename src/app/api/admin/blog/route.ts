import { NextResponse } from "next/server";
import dbConnect from "@/lib/db";
import BlogPost from "@/models/BlogPost";

export async function GET() {
  try {
    await dbConnect();
    const posts = await BlogPost.find({}).sort({ createdAt: -1 });
    return NextResponse.json({ success: true, data: posts });
  } catch {
    return NextResponse.json({ success: false }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    await dbConnect();
    const post = await BlogPost.create(body);
    return NextResponse.json({ success: true, data: post });
  } catch {
    return NextResponse.json({ success: false }, { status: 500 });
  }
}

export async function PUT(req: Request) {
  try {
    const body = await req.json();
    const { _id, ...updateData } = body;

    if (!_id)
      return NextResponse.json(
        { success: false, error: "ID required" },
        { status: 400 },
      );

    await dbConnect();
    const post = await BlogPost.findByIdAndUpdate(_id, updateData, {
      new: true,
    });
    return NextResponse.json({ success: true, data: post });
  } catch {
    return NextResponse.json({ success: false }, { status: 500 });
  }
}

export async function DELETE(req: Request) {
  // Expect query params for ID
  const { searchParams } = new URL(req.url);
  const id = searchParams.get("id");
  const all = searchParams.get("all");

  try {
    await dbConnect();

    if (all === "true") {
      await BlogPost.deleteMany({});
      return NextResponse.json({ success: true });
    }

    if (!id) return NextResponse.json({ success: false }, { status: 400 });

    await BlogPost.findByIdAndDelete(id);
    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json(
      { success: false, error: "Delete failed" },
      { status: 500 },
    );
  }
}

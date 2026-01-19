import { NextResponse } from "next/server";
import { blockIp, logActivity } from "@/lib/security";
import BlockedIp from "@/models/BlockedIp";
import dbConnect from "@/lib/db";

export async function POST(req: Request) {
  try {
    const { ip, reason } = await req.json();

    if (!ip) {
      return NextResponse.json(
        { success: false, error: "IP required" },
        { status: 400 },
      );
    }

    const success = await blockIp(ip, reason || "Manual Block from Admin");

    if (success) {
      return NextResponse.json({ success: true });
    } else {
      return NextResponse.json(
        { success: false, error: "Failed to block" },
        { status: 500 },
      );
    }
  } catch (error) {
    return NextResponse.json({ success: false }, { status: 500 });
  }
}

export async function DELETE(req: Request) {
  try {
    const { ip } = await req.json();
    await dbConnect();
    await BlockedIp.deleteOne({ ip });
    await logActivity("IP Unblocked", ip, "security", "low");

    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json({ success: false }, { status: 500 });
  }
}

import { NextResponse, NextRequest } from "next/server";
import { blockIp } from "@/lib/security";
import BlockedIp from "@/models/BlockedIp";
import dbConnect from "@/lib/db";
import { auth } from "@/auth";

export async function POST(req: Request) {
  try {
    const session = await auth();
    if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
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
  } catch {
    return NextResponse.json(
      { success: false, error: "Failed to block IP" },
      { status: 500 },
    );
  }
}

export async function DELETE(req: NextRequest) {
  try {
    const session = await auth();
    if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    const { ip } = await req.json();
    await dbConnect();
    await BlockedIp.findOneAndDelete({ ip });
    return NextResponse.json({ success: true, message: "IP unblocked" });
  } catch {
    return NextResponse.json(
      { success: false, error: "Failed to unblock IP" },
      { status: 500 },
    );
  }
}

import { NextResponse } from "next/server";
import { logActivity } from "@/lib/security";

export async function POST(req: Request) {
  try {
    const { action, target, severity, ip, location } = await req.json();

    // 1. Simple Validation
    if (!action || !target) {
      return NextResponse.json(
        { success: false, error: "Missing fields" },
        { status: 400 },
      );
    }

    // 2. Log to Mongo
    await logActivity(action, target, "security", severity || "info", {
      ip,
      location,
    });

    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json({ success: false }, { status: 500 });
  }
}

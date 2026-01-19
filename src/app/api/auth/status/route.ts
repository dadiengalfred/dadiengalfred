/* eslint-disable @typescript-eslint/ban-ts-comment */
import { NextResponse } from "next/server";
import { auth } from "@/auth";
import dbConnect from "@/lib/db";
import Credential from "@/models/Credential";

export async function GET() {
  try {
    const session = await auth();
    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    await dbConnect();

    const credentials = await Credential.find({
      platform: { $in: ["linkedin", "twitter", "facebook", "threads"] },
    });

    const status = {
      linkedin: false,
      twitter: false,
      facebook: false,
      threads: false,
    };

    credentials.forEach((cred) => {
      if (cred.accessToken) {
        // @ts-ignore
        status[cred.platform] = true;
      }
    });

    return NextResponse.json({ success: true, status });
  } catch (error) {
    console.error("Auth Status Error:", error);
    return NextResponse.json(
      { error: "Failed to fetch status" },
      { status: 500 },
    );
  }
}

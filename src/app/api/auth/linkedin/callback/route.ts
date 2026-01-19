import { NextResponse } from "next/server";
import dbConnect from "@/lib/db";
import Credential from "@/models/Credential";

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const code = searchParams.get("code");
  const error = searchParams.get("error");

  if (error) {
    return NextResponse.json(
      { error: "LinkedIn Auth Failed", details: error },
      { status: 400 },
    );
  }

  if (!code) {
    return NextResponse.json({ error: "No code provided" }, { status: 400 });
  }

  try {
    const clientId = process.env.LINKEDIN_CLIENT_ID;
    const clientSecret = process.env.LINKEDIN_CLIENT_SECRET;
    const redirectUri = process.env.LINKEDIN_REDIRECT_URI!;

    const tokenUrl = "https://www.linkedin.com/oauth/v2/accessToken";

    const params = new URLSearchParams();
    params.append("grant_type", "authorization_code");
    params.append("code", code);
    params.append("redirect_uri", redirectUri);
    params.append("client_id", clientId!);
    params.append("client_secret", clientSecret!);

    const res = await fetch(tokenUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/x-www-form-urlencoded",
      },
      body: params,
    });

    const data = await res.json();

    if (data.error) {
      throw new Error(data.error_description || "Failed to exchange token");
    }

    const { access_token, expires_in } = data;

    await dbConnect();

    // Save or Update Credential
    await Credential.findOneAndUpdate(
      { platform: "linkedin" },
      {
        accessToken: access_token,
        expiresAt: new Date(Date.now() + expires_in * 1000),
      },
      { upsert: true, new: true },
    );

    // Redirect back to admin posts page
    return NextResponse.redirect(
      new URL("/admin/posts?linkedin=connected", req.url),
    );
  } catch (error: any) {
    console.error("LinkedIn Callback Error:", error);
    return NextResponse.json(
      { error: "Internal Server Error", message: error.message },
      { status: 500 },
    );
  }
}

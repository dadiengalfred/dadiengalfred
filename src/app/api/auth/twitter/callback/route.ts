import { NextResponse } from "next/server";
import dbConnect from "@/lib/db";
import Credential from "@/models/Credential";
import { TwitterApi } from "twitter-api-v2";
import { cookies } from "next/headers";

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const code = searchParams.get("code");
  const state = searchParams.get("state");

  const cookieStore = await cookies();
  const codeVerifier = cookieStore.get("twitter_code_verifier")?.value;
  const storedState = cookieStore.get("twitter_state")?.value;

  if (!code || !codeVerifier || !state || state !== storedState) {
    return NextResponse.json(
      { error: "Invalid Request or State Mismatch" },
      { status: 400 },
    );
  }

  try {
    const clientId = process.env.TWITTER_APP_KEY!;
    const clientSecret = process.env.TWITTER_APP_SECRET!;

    const client = new TwitterApi({ clientId, clientSecret });

    const { accessToken, refreshToken, expiresIn } =
      await client.loginWithOAuth2({
        code,
        codeVerifier,
        redirectUri: "http://localhost:3000/api/auth/twitter/callback",
      });

    await dbConnect();

    // Save Credentials
    await Credential.findOneAndUpdate(
      { platform: "twitter" },
      {
        accessToken: accessToken,
        refreshToken: refreshToken,
        expiresAt: new Date(Date.now() + expiresIn * 1000),
        updatedAt: new Date(),
      },
      { upsert: true, new: true },
    );

    return NextResponse.redirect(
      new URL("/admin/posts?twitter=connected", req.url),
    );
  } catch (error: any) {
    console.error("Twitter Callback Error:", error);
    return NextResponse.json(
      { error: "Twitter Auth Failed", message: error.message },
      { status: 500 },
    );
  }
}

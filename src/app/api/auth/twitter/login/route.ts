import { NextResponse } from "next/server";
import { auth } from "@/auth";
import { TwitterApi } from "twitter-api-v2";

export async function GET() {
  const session = await auth();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const clientId = process.env.TWITTER_APP_KEY!;
  const clientSecret = process.env.TWITTER_APP_SECRET!;

  // Initialize with Client ID (OAuth 2.0)
  const client = new TwitterApi({ clientId, clientSecret });

  // Generate OAuth 2.0 Auth Link
  const { url, codeVerifier, state } = client.generateOAuth2AuthLink(
    "http://localhost:3000/api/auth/twitter/callback",
    { scope: ["tweet.read", "tweet.write", "users.read", "offline.access"] },
  );

  const response = NextResponse.redirect(url);

  // Store codeVerifier in cookie for the callback to use
  response.cookies.set("twitter_code_verifier", codeVerifier, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 600, // 10 minutes
  });

  // Also store state if needed, but verifier is critical
  response.cookies.set("twitter_state", state, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 600,
  });

  return response;
}

export type SocialPlatform = "linkedin" | "twitter" | "facebook" | "threads";

export interface ISocialResult {
  platform: SocialPlatform;
  success: boolean;
  postId?: string;
  error?: string;
}

// Initialize Twitter Client Helper (Removed static initialization)
// We will initialize per-request using user tokens.

export const SocialService = {
  async post(
    content: string,
    platforms: SocialPlatform[],
    imageUrl?: string,
  ): Promise<ISocialResult[]> {
    console.log(`[SocialService] Posting to ${platforms.join(", ")}`);

    const results: ISocialResult[] = [];

    // Import inside for server-context
    const { TwitterApi } = await import("twitter-api-v2");
    const { default: dbConnect } = await import("@/lib/db");
    const { default: Credential } = await import("@/models/Credential");
    const axios = (await import("axios")).default;

    await dbConnect();

    // Fetch image utility
    let imageBuffer: Buffer | null = null;
    let mimeType: string = "image/jpeg"; // Default

    if (imageUrl) {
      try {
        console.log("Fetching image from:", imageUrl);
        const imageRes = await axios.get(imageUrl, {
          responseType: "arraybuffer",
        });
        imageBuffer = Buffer.from(imageRes.data);
        const contentType = imageRes.headers["content-type"];
        mimeType = typeof contentType === "string" ? contentType : "image/jpeg";
      } catch (err) {
        console.error("Failed to fetch image:", err);
        // Continue without image? Or fail? Let's log and continue without image for now, or maybe throw?
        // Let's decide to continue text-only if image fails, but warn.
      }
    }

    for (const platform of platforms) {
      try {
        if (platform === "twitter") {
          const cred = await Credential.findOne({ platform: "twitter" });

          if (!cred || !cred.accessToken) {
            throw new Error(
              "Twitter not connected. Please connect in settings.",
            );
          }

          // Initialize client with Bearer Token (OAuth 2.0)
          const client = new TwitterApi(cred.accessToken);
          const rwClient = client.readWrite;

          let mediaId: string | undefined;

          if (imageBuffer) {
            try {
              // Twitter Media Upload v1 (v2 Video/Image not fully unified for simple uploads yet)
              // We need a separate client for v1 uploads if the token supports it.
              // Note: OAuth 2.0 User Context often supports Media Uploads if scopes are right.
              // If not, we might need app-level auth. But let's try with user context.
              const mediaIdString = await rwClient.v1.uploadMedia(imageBuffer, {
                mimeType,
              });
              mediaId = mediaIdString;
            } catch (mediaError: any) {
              console.error("Twitter Media Upload Error:", mediaError);
              // Fallback to text only?
            }
          }

          const tweetPayload = mediaId
            ? { text: content, media: { media_ids: [mediaId] as [string] } }
            : { text: content };

          const response = await rwClient.v2.tweet(tweetPayload);
          results.push({
            platform,
            success: true,
            postId: response.data.id,
          });
        } else if (platform === "linkedin") {
          const cred = await Credential.findOne({ platform: "linkedin" });

          if (!cred || !cred.accessToken) {
            throw new Error(
              "LinkedIn not connected. Please connect in settings.",
            );
          }

          const axios = (await import("axios")).default;
          console.log("Using LinkedIn Version: 202306");

          // 1. Fetch User Info (OpenID Connect)
          const profileRes = await axios.get(
            "https://api.linkedin.com/v2/userinfo",
            {
              headers: { Authorization: `Bearer ${cred.accessToken}` },
            },
          );
          const userId = profileRes.data.sub;
          const authorUrn = `urn:li:person:${userId}`;

          let assetUrn: string | undefined;

          // 2. Handle Image Upload (3-step process)
          if (imageBuffer) {
            try {
              // Step 2.1: Register Upload
              const registerBody = {
                registerUploadRequest: {
                  recipes: ["urn:li:digitalmediaRecipe:feedshare-image"],
                  owner: authorUrn,
                  serviceRelationships: [
                    {
                      relationshipType: "OWNER",
                      identifier: "urn:li:userGeneratedContent",
                    },
                  ],
                },
              };

              const registerRes = await axios.post(
                "https://api.linkedin.com/v2/assets?action=registerUpload",
                registerBody,
                {
                  headers: {
                    Authorization: `Bearer ${cred.accessToken}`,
                    "Content-Type": "application/json",
                  },
                },
              );

              const uploadUrl =
                registerRes.data.value.uploadMechanism[
                  "com.linkedin.digitalmedia.uploading.MediaUploadHttpRequest"
                ].uploadUrl;
              assetUrn = registerRes.data.value.asset;

              console.log("LinkedIn Asset Registered:", assetUrn);

              // Step 2.2: Upload Bytes
              await axios.put(uploadUrl, imageBuffer, {
                headers: {
                  Authorization: `Bearer ${cred.accessToken}`,
                  "Content-Type": mimeType,
                },
              });

              console.log("LinkedIn Image Uploaded Successfully");
            } catch (uploadErr) {
              console.error("LinkedIn Image Upload Failed:", uploadErr);
              // Fallback to text only
            }
          }

          // 3. Create UGC Post
          const postBody: any = {
            author: authorUrn,
            lifecycleState: "PUBLISHED",
            visibility: {
              "com.linkedin.ugc.MemberNetworkVisibility": "PUBLIC",
            },
            specificContent: {
              "com.linkedin.ugc.ShareContent": {
                shareCommentary: {
                  text: content,
                },
                shareMediaCategory: assetUrn ? "IMAGE" : "NONE",
              },
            },
          };

          if (assetUrn) {
            postBody.specificContent["com.linkedin.ugc.ShareContent"].media = [
              {
                status: "READY",
                description: { text: "Image from project update" },
                media: assetUrn,
                title: { text: "Project Update" },
              },
            ];
          }

          console.log(
            "Posting to LinkedIn (v2/ugcPosts)...",
            JSON.stringify(postBody, null, 2),
          );

          const postRes = await axios.post(
            "https://api.linkedin.com/v2/ugcPosts",
            postBody,
            {
              headers: {
                Authorization: `Bearer ${cred.accessToken}`,
                "Content-Type": "application/json",
              },
            },
          );

          console.log("LinkedIn Response Headers:", postRes.headers);

          const newPostId = postRes.data.id || "published";
          const postUrl = `https://www.linkedin.com/feed/update/${newPostId}`;
          console.log("LinkedIn Post Success. ID:", newPostId);
          console.log("LinkedIn Post URL:", postUrl);

          results.push({
            platform,
            success: true,
            postId: newPostId,
          });
        } else {
          // Placeholder for others
          results.push({
            platform,
            success: false,
            error: `${platform} not implemented yet`,
          });
        }
      } catch (error: any) {
        console.error(`Error posting to ${platform}:`, error);
        if (error.response) {
          console.error(
            "Platform Error Response Data:",
            JSON.stringify(error.response.data, null, 2),
          );
        }
        results.push({
          platform,
          success: false,
          error: error.message || "Unknown error",
        });
      }
    }

    return results;
  },
};

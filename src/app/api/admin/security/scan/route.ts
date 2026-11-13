import { NextResponse } from "next/server";
import dbConnect from "@/lib/db";
import ActivityLog from "@/models/ActivityLog";
import mongoose from "mongoose";
import { auth } from "@/auth";

export async function POST() {
  try {
    const session = await auth();
    if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    await dbConnect();

    const results = [];
    let score = 100;

    // 1. Check Database Connection
    const dbState = mongoose.connection.readyState;
    if (dbState === 1) {
      results.push({
        check: "Database Connection",
        status: "PASS",
        message: "Connected to MongoDB securely.",
      });
    } else {
      results.push({
        check: "Database Connection",
        status: "FAIL",
        message: "Database not connected.",
      });
      score -= 30;
    }

    // 2. Check Environment
    const env = process.env.NODE_ENV;
    if (env === "production") {
      results.push({
        check: "Production Environment",
        status: "PASS",
        message: "Running in production mode.",
      });
    } else {
      results.push({
        check: "Production Environment",
        status: "WARN",
        message: "Running in development mode.",
      });
      score -= 10;
    }

    // 3. SSL/TLS Check (Configuration based)
    const appUrl =
      process.env.NEXT_PUBLIC_APP_URL ||
      process.env.VERCEL_URL ||
      "http://localhost:3000";
    if (appUrl.includes("https")) {
      results.push({
        check: "SSL/TLS",
        status: "PASS",
        message: "HTTPS is configured.",
      });
    } else {
      // If localhost, it's fine, but warn for prod
      if (appUrl.includes("localhost")) {
        results.push({
          check: "SSL/TLS",
          status: "INFO",
          message: "Running on localhost (HTTP).",
        });
      } else {
        results.push({
          check: "SSL/TLS",
          status: "FAIL",
          message: "HTTPS not detected in URL configuration.",
        });
        score -= 40;
      }
    }

    // 4. Critical Environment Variables
    const criticalVars = [
      "MONGODB_URI",
      "NEXTAUTH_SECRET",
      "NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME",
    ];
    const missingVars = criticalVars.filter((v) => !process.env[v]);

    if (missingVars.length === 0) {
      results.push({
        check: "Environment Variables",
        status: "PASS",
        message: "Critical variables are set.",
      });
    } else {
      results.push({
        check: "Environment Variables",
        status: "FAIL",
        message: `Missing: ${missingVars.join(", ")}`,
      });
      score -= 20;
    }

    // Log the scan
    await ActivityLog.create({
      action: "Security Scan Run",
      target: "System",
      meta: { score, resultsCount: results.length },
    });

    return NextResponse.json({
      success: true,
      data: {
        score,
        results,
        timestamp: new Date(),
      },
    });
  } catch (error) {
    console.error("Scan failed:", error);
    return NextResponse.json(
      { success: false, error: "Scan failed" },
      { status: 500 }
    );
  }
}

import dbConnect from "@/lib/db";
import ActivityLog from "@/models/ActivityLog";
import BlockedIp from "@/models/BlockedIp";
import { headers } from "next/headers";
import { NextRequest } from "next/server";

// Common attack patterns
const SQL_INJECTION_PATTERNS = [
  /(\%27)|(\')|(\-\-)|(\%23)|(#)/i,
  /((\%3D)|(=))[^\n]*((\%27)|(\')|(\-\-)|(\%3B)|(;))/i,
  /\w*((\%27)|(\'))((\%6F)|o|(\%4F))((\%72)|r|(\%52))/i,
  /((\%27)|(\'))union/i,
];

const XSS_PATTERNS = [
  /<script>/i,
  /javascript:/i,
  /onerror=/i,
  /onload=/i,
  /eval\(/i,
];

/**
 * Log activity to the database
 */
export async function logActivity(
  action: string,
  target: string,
  type: "security" | "threat" | "traffic" | "general" = "general",
  severity: "critical" | "high" | "medium" | "low" | "info" = "info",
  meta: any = {},
) {
  try {
    await dbConnect();

    // Attempt to get IP and details (works in Server Components/Actions)
    const headerList = await headers();
    const forwardedFor = headerList.get("x-forwarded-for");
    const ip = forwardedFor ? forwardedFor.split(",")[0] : "Unknown";
    const userAgent = headerList.get("user-agent") || "Unknown";
    const referer = headerList.get("referer") || "Direct";

    // Basic Geo-IP placeholder (In a real app, use a service like MaxMind or Vercel's geolocation headers)
    // Vercel exposes 'x-vercel-ip-country'
    const location = headerList.get("x-vercel-ip-city")
      ? `${headerList.get("x-vercel-ip-city")}, ${headerList.get("x-vercel-ip-country")}`
      : "Unknown Location";

    await ActivityLog.create({
      action,
      target,
      type,
      severity,
      ip,
      location,
      meta: {
        ...meta,
        userAgent,
        referer,
      },
    });
  } catch (error) {
    console.error("Failed to log activity:", error);
  }
}

/**
 * Check if the request contains common threats
 */
export async function detectThreats(req: NextRequest | Request) {
  const url = req.url;
  const method = req.method;

  // 1. Check URL params for injections
  for (const pattern of SQL_INJECTION_PATTERNS) {
    if (pattern.test(url)) {
      await logActivity("SQL Injection Attempt", url, "threat", "critical", {
        method,
        pattern: pattern.toString(),
      });
      return true;
    }
  }

  for (const pattern of XSS_PATTERNS) {
    if (pattern.test(url)) {
      await logActivity("XSS Attempt", url, "threat", "high", {
        method,
        pattern: pattern.toString(),
      });
      return true;
    }
  }

  return false;
}

/**
 * Check if IP is blocked
 */
export async function isIpBlocked(ip: string): Promise<boolean> {
  if (!ip || ip === "Unknown") return false;

  try {
    await dbConnect();
    const blocked = await BlockedIp.exists({ ip });
    return !!blocked;
  } catch (e) {
    console.error("Error checking blocked IP", e);
    return false;
  }
}

/**
 * Block an IP
 */
export async function blockIp(ip: string, reason: string = "Manual Block") {
  try {
    await dbConnect();
    await BlockedIp.create({ ip, reason });
    await logActivity("IP Blocked", ip, "security", "medium", { reason });
    return true;
  } catch (e) {
    console.error("Error blocking IP", e);
    return false;
  }
}

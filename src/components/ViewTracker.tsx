"use client";

import { useEffect, useRef } from "react";
import { usePathname, useSearchParams } from "next/navigation";

export default function ViewTracker() {
    const pathname = usePathname();
    const searchParams = useSearchParams();
    const lastTrackedPath = useRef<string | null>(null);
    const query = searchParams.toString();

    useEffect(() => {
        if (!pathname || pathname.startsWith("/admin") || pathname.startsWith("/api") || pathname === "/login") {
            return;
        }

        const path = pathname + (query ? `?${query}` : "");
        if (lastTrackedPath.current === path) return;
        lastTrackedPath.current = path;

        void fetch("/api/analytics/view", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ path }),
            keepalive: true,
        }).catch((error) => console.error("Failed to track page view", error));
    }, [pathname, query]);

    return null;
}

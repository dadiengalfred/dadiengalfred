"use client";

import { useEffect } from "react";
import { usePathname, useSearchParams } from "next/navigation";

export default function ViewTracker() {
    const pathname = usePathname();
    const searchParams = useSearchParams();

    useEffect(() => {
        // Track view on mount/change
        const logVisit = async () => {
            // In a real app, strict deduping might be needed, but for "Live Traffic" raw hits are fine.
            try {
                await fetch("/api/security/log", {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({
                        action: "view_page",
                        target: pathname + (searchParams.toString() ? `?${searchParams.toString()}` : ""),
                    }),
                });
            } catch (e) {
                console.error(e);
            }
        };

        logVisit();
    }, [pathname, searchParams]);

    return null;
}

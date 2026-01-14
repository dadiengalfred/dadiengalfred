"use client";

import { useEffect } from "react";

export default function ViewTracker() {
    useEffect(() => {
        // Track view on mount (SPA navigation)
        // In a real production app, we might want to debounce or check session storage 
        // to avoid counting every refresh as a unique view.
        if (process.env.NODE_ENV === 'production' || true) { // Enabled for now
            fetch("/api/analytics/view", { method: "POST" }).catch(err => console.error(err));
        }
    }, []);

    return null;
}

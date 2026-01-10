import type { Config } from "tailwindcss";

export default {
    darkMode: "class",
    content: [
        "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
        "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
        "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    ],
    theme: {
        extend: {
            fontFamily: {
                lavishly: ["var(--font-lavishly)", "cursive"],
                syne: ["var(--font-syne)", "monospace"],
                underdog: ["var(--font-underdog)", "cursive"],
            },
        },
    },
} satisfies Config;

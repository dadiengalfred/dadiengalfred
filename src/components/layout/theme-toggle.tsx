"use client";

import { Moon, Sun } from "lucide-react";
import { useState } from "react";
import { useTheme } from "@/contexts/ThemeContext";

export default function ThemeToggle() {
    const [mounted, setMounted] = useState(false);
    const themeContext = useTheme();

    // Mount check to prevent hydration mismatch
    useState(() => {
        setMounted(true);
    });

    if (!mounted || !themeContext) {
        return (
            <div className="w-9 h-9 rounded-xl bg-white/70 dark:bg-gray-800/70 backdrop-blur-sm border border-gray-200/50 dark:border-gray-700/50" />
        );
    }

    const { theme, toggleTheme } = themeContext;

    return (
        <button
            onClick={toggleTheme}
            className="relative w-9 h-9 flex items-center justify-center rounded-xl bg-white/70 dark:bg-gray-800/70 backdrop-blur-sm border border-gray-200/50 dark:border-gray-700/50 hover:scale-110 transition-all duration-300 hover:shadow-lg hover:shadow-indigo-500/25 dark:hover:shadow-purple-500/25 cursor-pointer"
            aria-label="Toggle theme"
        >
            <Sun
                size={18}
                className={`absolute text-indigo-600 transition-all duration-300 ${theme === "dark" ? "rotate-90 scale-0" : "rotate-0 scale-100"
                    }`}
            />
            <Moon
                size={20}
                className={`absolute text-purple-400 transition-all duration-300 ${theme === "dark" ? "rotate-0 scale-100" : "rotate-90 scale-0"
                    }`}
            />
        </button>
    );
}

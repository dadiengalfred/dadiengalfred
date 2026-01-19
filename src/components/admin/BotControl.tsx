"use client";

import { useState } from "react";
import { Bot, Play, CheckCircle, AlertCircle, Loader2 } from "lucide-react";

export default function BotControl({ onRunComplete }: { onRunComplete?: () => void }) {
    const [isLoading, setIsLoading] = useState(false);
    const [result, setResult] = useState<any>(null);

    const runBot = async () => {
        setIsLoading(true);
        setResult(null);
        try {
            const res = await fetch("/api/cron/blog-bot");
            const data = await res.json();
            setResult(data);
            if (data.success && onRunComplete) {
                onRunComplete();
            }
        } catch (e) {
            setResult({ success: false, error: "Network Error" });
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="bg-[#16181D] border border-white/5 rounded-2xl p-6">
            <div className="flex items-center justify-between">
                <div>
                    <h3 className="text-lg font-bold flex items-center gap-2">
                        <Bot className="text-indigo-400" />
                        AI Blog Bot
                    </h3>
                    <p className="text-xs text-gray-500 mt-1">
                        Auto-fetches news & posts updates (Target: Every 12h)
                    </p>
                </div>
                <button
                    onClick={runBot}
                    disabled={isLoading}
                    className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
                >
                    {isLoading ? <Loader2 className="animate-spin" size={16} /> : <Play size={16} />}
                    Run Now
                </button>
            </div>

            {result && (
                <div className={`mt-4 p-3 rounded-lg border ${result.success ? 'bg-green-500/10 border-green-500/20' : 'bg-red-500/10 border-red-500/20'}`}>
                    <div className="flex items-center gap-2">
                        {result.success ? <CheckCircle size={16} className="text-green-400" /> : <AlertCircle size={16} className="text-red-400" />}
                        <span className={`text-sm ${result.success ? 'text-green-400' : 'text-red-400'}`}>
                            {result.success
                                ? `Success! Processed ${result.candidates} articles, Created ${result.created} new posts.`
                                : `Error: ${result.error}`
                            }
                        </span>
                    </div>
                </div>
            )}
        </div>
    );
}

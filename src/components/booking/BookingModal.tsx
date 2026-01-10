import { useEffect } from "react";
import Cal, { getCalApi } from "@calcom/embed-react";
import { X } from "lucide-react";

interface BookingModalProps {
    isOpen: boolean;
    onClose: () => void;
    calLink: string; // e.g., "alfred/15min"
}

export default function BookingModal({ isOpen, onClose, calLink }: BookingModalProps) {
    useEffect(() => {
        (async function () {
            const cal = await getCalApi({});
            cal("ui", {
                theme: "dark",
                styles: { branding: { brandColor: "#6366f1" } },
                hideEventTypeDetails: false,
                layout: "month_view"
            });
        })();
    }, []);

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 animate-fade-in">
            <div className="bg-white dark:bg-[#111111] w-full max-w-4xl h-[85vh] rounded-3xl border border-gray-200 dark:border-white/10 shadow-2xl overflow-hidden relative flex flex-col animate-scale-up">

                {/* Header */}
                <div className="px-6 py-4 border-b border-gray-200 dark:border-white/5 flex items-center justify-between bg-gray-50/50 dark:bg-white/5">
                    <h2 className="text-lg font-semibold text-gray-900 dark:text-white flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
                        Schedule a Call
                    </h2>
                    <button
                        onClick={onClose}
                        className="p-2 hover:bg-gray-200 dark:hover:bg-white/10 rounded-full transition-colors text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white"
                    >
                        <X size={20} />
                    </button>
                </div>

                {/* Cal Embed */}
                <div className="flex-1 overflow-hidden">
                    <Cal
                        calLink={calLink}
                        style={{ width: "100%", height: "100%", overflow: "scroll" }}
                        config={{ layout: 'month_view', theme: 'dark' }}
                    />
                </div>
            </div>
        </div>
    );
}

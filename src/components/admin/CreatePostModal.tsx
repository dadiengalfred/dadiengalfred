"use client";

import { useState, useEffect } from "react";
import { Sparkles, Send, Loader2, X, AlertCircle } from "lucide-react";

interface CreatePostModalProps {
    isOpen: boolean;
    onClose: () => void;
    initialPrompt?: string;
    initialImage?: string | null;
    initialLink?: string | null;
    connectionStatus: Record<string, boolean>;
    onPostSuccess: () => void;
}

export default function CreatePostModal({
    isOpen,
    onClose,
    initialPrompt = "",
    initialImage = null,
    initialLink = null,
    connectionStatus,
    onPostSuccess
}: CreatePostModalProps) {
    const [prompt, setPrompt] = useState(initialPrompt);
    const [generatedContent, setGeneratedContent] = useState("");
    const [isGenerating, setIsGenerating] = useState(false);
    const [isPosting, setIsPosting] = useState(false);
    const [selectedPlatforms, setSelectedPlatforms] = useState<string[]>([]);
    const [imageUrl, setImageUrl] = useState<string | null>(initialImage);
    const [projectLink, setProjectLink] = useState<string | null>(initialLink);

    // Update state when props change (e.g. opening with new context)
    useEffect(() => {
        if (isOpen) {
            setPrompt(initialPrompt);
            setImageUrl(initialImage);
            setProjectLink(initialLink);
        }
    }, [isOpen, initialPrompt, initialImage, initialLink]);

    const generateContent = async () => {
        if (!prompt) return;
        setIsGenerating(true);
        try {
            const res = await fetch("/api/ai/generate-post", {
                method: "POST",
                body: JSON.stringify({
                    prompt,
                    context: imageUrl ? "project" : "general",
                    link: projectLink
                }),
            });
            const data = await res.json();
            if (data.content) {
                setGeneratedContent(data.content);
            }
        } catch (err) {
            console.error(err);
        } finally {
            setIsGenerating(false);
        }
    };

    const handlePost = async () => {
        if (!generatedContent || selectedPlatforms.length === 0) return;
        setIsPosting(true);
        try {
            const res = await fetch("/api/posts", {
                method: "POST",
                body: JSON.stringify({
                    content: generatedContent,
                    platforms: selectedPlatforms,
                    generatedByAi: true,
                    imageUrl: imageUrl
                })
            });
            const data = await res.json();
            if (data.success) {
                setGeneratedContent("");
                setPrompt("");
                setImageUrl(null);
                setSelectedPlatforms([]);
                onPostSuccess();
                onClose();
            }
        } catch (e) {
            console.error(e);
            alert("Failed to publish post");
        } finally {
            setIsPosting(false);
        }
    };

    const togglePlatform = (p: string) => {
        if (!connectionStatus[p] && (p === "linkedin" || p === "twitter")) {
            return;
        }
        setSelectedPlatforms(prev =>
            prev.includes(p) ? prev.filter(i => i !== p) : [...prev, p]
        );
    };

    const connectPlatform = (platform: string) => {
        if (platform === "linkedin") window.location.href = "/api/auth/linkedin/login";
        if (platform === "twitter") window.location.href = "/api/auth/twitter/login";
    };

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
            <div className="bg-[#1A1D24] border border-white/10 rounded-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto shadow-2xl">
                <div className="p-6 border-b border-white/5 flex justify-between items-center sticky top-0 bg-[#1A1D24] z-10">
                    <h2 className="text-xl font-semibold flex items-center gap-2">
                        <Sparkles className="text-indigo-400" size={20} />
                        Create New Post
                    </h2>
                    <button onClick={onClose} className="text-gray-400 hover:text-white transition-colors">
                        <X size={24} />
                    </button>
                </div>

                <div className="p-6 space-y-6">
                    {/* Connections */}
                    <div className="p-4 bg-black/20 rounded-xl border border-white/5">
                        <h3 className="text-sm font-medium text-gray-400 mb-3">Connections</h3>
                        <div className="flex flex-wrap gap-3">
                            {["linkedin", "twitter", "facebook", "threads"].map(p => {
                                const isConnected = connectionStatus[p];
                                const isSupported = p === "linkedin" || p === "twitter";

                                return (
                                    <div key={p} className="flex items-center gap-2 bg-white/5 px-3 py-1.5 rounded-lg border border-white/5">
                                        <span className={`w-2 h-2 rounded-full ${isConnected ? 'bg-green-500' : 'bg-red-500'}`}></span>
                                        <span className="capitalize text-sm text-gray-300">{p}</span>
                                        {isSupported && !isConnected && (
                                            <button
                                                onClick={() => connectPlatform(p)}
                                                className="text-[10px] bg-indigo-500/20 text-indigo-300 px-2 py-0.5 rounded ml-1 hover:bg-indigo-500/30 transition-colors"
                                            >
                                                Connect
                                            </button>
                                        )}
                                    </div>
                                );
                            })}
                        </div>
                    </div>

                    {/* Input */}
                    <div>
                        <label className="block text-sm text-gray-400 mb-2">What&apos;s this update about?</label>
                        <textarea
                            className="w-full bg-[#0F1115] border border-white/10 rounded-xl p-4 min-h-[100px] focus:outline-none focus:border-indigo-500 transition-colors"
                            placeholder="e.g. Just launched a new feature for project X..."
                            value={prompt}
                            onChange={(e) => setPrompt(e.target.value)}
                        />
                    </div>

                    <button
                        onClick={generateContent}
                        disabled={isGenerating || !prompt}
                        className="w-full flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white py-3 rounded-xl transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        {isGenerating ? <Loader2 className="animate-spin" /> : <Sparkles size={18} />}
                        <span className="font-medium">Generate with AI</span>
                    </button>

                    {/* Preview */}
                    {generatedContent && (
                        <div className="animate-in fade-in slide-in-from-top-4 duration-500 border-t border-white/5 pt-6">
                            <label className="block text-sm text-gray-400 mb-2">Preview & Edit</label>
                            <textarea
                                className="w-full bg-[#0F1115] border border-indigo-500/30 rounded-xl p-4 min-h-[150px] focus:outline-none focus:border-indigo-500 transition-colors"
                                value={generatedContent}
                                onChange={(e) => setGeneratedContent(e.target.value)}
                            />

                            {imageUrl && (
                                <div className="mt-4 relative h-48 w-full rounded-xl overflow-hidden border border-white/10">
                                    {/* eslint-disable-next-line @next/next/no-img-element */}
                                    <img src={imageUrl} alt="Post Attachment" className="w-full h-full object-cover" />
                                    <button
                                        onClick={() => setImageUrl(null)}
                                        className="absolute top-2 right-2 bg-black/60 text-white p-1 rounded-full hover:bg-black/80"
                                        title="Remove Image"
                                    >
                                        <AlertCircle size={16} />
                                    </button>
                                </div>
                            )}

                            {/* Platform Select */}
                            <div className="mt-4">
                                <label className="block text-sm text-gray-400 mb-3">Select Platforms</label>
                                <div className="flex flex-wrap gap-3">
                                    {["linkedin", "twitter", "facebook", "threads"].map(platform => {
                                        const isConnected = connectionStatus[platform];
                                        const isSelected = selectedPlatforms.includes(platform);

                                        return (
                                            <button
                                                key={platform}
                                                onClick={() => togglePlatform(platform)}
                                                disabled={!isConnected && (platform === "linkedin" || platform === "twitter")}
                                                className={`px-4 py-2 rounded-full text-sm font-medium capitalize transition-all ${isSelected
                                                    ? "bg-white text-black"
                                                    : "bg-white/5 text-gray-400 hover:bg-white/10"
                                                    } ${(!isConnected && (platform === "linkedin" || platform === "twitter")) ? "opacity-50 cursor-not-allowed" : ""}`}
                                            >
                                                {platform} {!isConnected && (platform === "linkedin" || platform === "twitter") && "(Off)"}
                                            </button>
                                        );
                                    })}
                                </div>
                            </div>

                            <button
                                onClick={handlePost}
                                disabled={isPosting || selectedPlatforms.length === 0}
                                className="w-full mt-6 flex items-center justify-center gap-2 bg-green-600 hover:bg-green-700 text-white py-3 rounded-xl transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                                {isPosting ? <Loader2 className="animate-spin" /> : <Send size={18} />}
                                <span className="font-medium">Post Now</span>
                            </button>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}

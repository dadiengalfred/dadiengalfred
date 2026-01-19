"use client";

import { useState, useEffect } from "react";
import { Plus, CheckCircle2, AlertCircle } from "lucide-react";
import CreatePostModal from "@/components/admin/CreatePostModal";

export default function PostsPage() {
    const [posts, setPosts] = useState<any[]>([]);
    const [connectionStatus, setConnectionStatus] = useState<Record<string, boolean>>({});
    const [isModalOpen, setIsModalOpen] = useState(false);

    // Modal Init State
    const [initPrompt, setInitPrompt] = useState("");
    const [initImage, setInitImage] = useState<string | null>(null);
    const [initLink, setInitLink] = useState<string | null>(null);

    // Initial Load & URL Parsing
    useEffect(() => {
        const fetchAll = async () => {
            await fetchStatus();
            await fetchPosts();
        };
        fetchAll();

        const params = new URLSearchParams(window.location.search);
        const context = params.get("context");
        const image = params.get("image");
        const link = params.get("link");

        if (context) {
            setInitPrompt(context);
            setInitImage(image);
            setInitLink(link);
            setIsModalOpen(true);

            // Clean URL
            window.history.replaceState({}, "", "/admin/posts");
        }

        // Handle OAuth Callbacks
        if (params.get("linkedin") === "connected") {
            alert("LinkedIn Connected Successfully!");
            window.history.replaceState({}, "", "/admin/posts");
        }
        if (params.get("twitter") === "connected") {
            alert("Twitter Connected Successfully!");
            window.history.replaceState({}, "", "/admin/posts");
        }
    }, []);

    const fetchStatus = async () => {
        try {
            const res = await fetch("/api/auth/status");
            const data = await res.json();
            if (data.success) setConnectionStatus(data.status);
        } catch (error) {
            console.error("Failed to fetch connection status", error);
        }
    };

    const fetchPosts = async () => {
        try {
            const res = await fetch("/api/posts");
            const data = await res.json();
            if (data.success) setPosts(data.posts);
        } catch (e) {
            console.error(e);
        }
    };

    const handleCreateClick = () => {
        setInitPrompt("");
        setInitImage(null);
        setInitLink(null);
        setIsModalOpen(true);
    };

    return (
        <div className="space-y-8 max-w-6xl mx-auto">
            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold mb-2">Social Hub</h1>
                    <p className="text-gray-400">View history and manage new posts</p>
                </div>
                <button
                    onClick={handleCreateClick}
                    className="flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-3 rounded-xl transition-all font-medium"
                >
                    <Plus size={20} />
                    Create Post
                </button>
            </div>

            {/* Posts Grid */}
            {posts.length === 0 ? (
                <div className="text-center py-20 text-gray-500 bg-[#1A1D24] rounded-2xl border border-white/5">
                    No posts yet. Start by creating one!
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {posts.map((post: any) => (
                        <div key={post._id} className="bg-[#1A1D24] p-5 rounded-2xl border border-white/5 hover:border-white/10 transition-colors flex flex-col">
                            <div className="flex items-start justify-between mb-3">
                                <div className="flex gap-2">
                                    {post.platforms.map((p: string) => (
                                        <span key={p} className="text-[10px] uppercase tracking-wider bg-white/5 text-gray-400 px-2 py-1 rounded-md">
                                            {p}
                                        </span>
                                    ))}
                                </div>
                                <span className={`text-xs px-2 py-1 rounded-full flex items-center gap-1 ${post.status === 'published' ? 'bg-green-500/10 text-green-400' : 'bg-yellow-500/10 text-yellow-400'
                                    }`}>
                                    {post.status === 'published' ? <CheckCircle2 size={12} /> : <AlertCircle size={12} />}
                                    <span className="capitalize">{post.status}</span>
                                </span>
                            </div>

                            {post.imageUrl && (
                                <div className="mb-4 rounded-xl overflow-hidden h-48 w-full bg-black/20">
                                    {/* eslint-disable-next-line @next/next/no-img-element */}
                                    <img src={post.imageUrl} alt="Post content" className="w-full h-full object-cover" />
                                </div>
                            )}

                            <p className="text-gray-300 text-sm mb-4 whitespace-pre-wrap flex-grow">{post.content}</p>

                            <div className="pt-4 border-t border-white/5 text-xs text-gray-500 flex justify-between items-center">
                                <span>{new Date(post.createdAt).toLocaleDateString()} at {new Date(post.createdAt).toLocaleTimeString()}</span>
                                {post.generatedByAi && <span className="text-indigo-400 flex items-center gap-1">✨ AI Generated</span>}
                            </div>
                        </div>
                    ))}
                </div>
            )}

            <CreatePostModal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
                initialPrompt={initPrompt}
                initialImage={initImage}
                initialLink={initLink}
                connectionStatus={connectionStatus}
                onPostSuccess={() => {
                    fetchPosts();
                    alert("Post published!");
                }}
            />
        </div>
    );
}

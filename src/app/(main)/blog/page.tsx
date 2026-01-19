import Link from "next/link";
import dbConnect from "@/lib/db";
import BlogPost from "@/models/BlogPost";
import { CalendarDays, ArrowRight } from "lucide-react";

export const dynamic = "force-dynamic";

async function getPosts() {
    await dbConnect();
    return BlogPost.find({ status: "published" }).sort({ createdAt: -1 });
}

export default async function BlogPage() {
    const posts = await getPosts();

    return (
        <div className="min-h-screen pt-24 pb-20 px-6 max-w-7xl mx-auto">
            <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
                <h1 className="text-4xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-500">
                    Latest Tech Updates
                </h1>
                <p className="text-gray-400 text-lg">
                    Curated AI-generated insights on the latest trends in technology, web development, and artificial intelligence.
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {posts.length === 0 ? (
                    <div className="col-span-full text-center py-20 bg-white/5 rounded-3xl border border-white/5">
                        <p className="text-gray-500">No updates yet. The bots are sleeping. 🤖💤</p>
                    </div>
                ) : (
                    posts.map((post) => (
                        <Link
                            key={post._id.toString()}
                            href={`/blog/${post.slug}`}
                            className="group bg-[#0F1115] border border-white/5 rounded-2xl overflow-hidden hover:border-indigo-500/30 transition-all hover:-translate-y-1"
                        >
                            {/* Cover Image Placeholder - could rely on OG image from news later */}
                            <div className="h-48 bg-gradient-to-br from-indigo-900/20 to-purple-900/20 relative flex items-center justify-center overflow-hidden">
                                {post.coverImage ? (
                                    <img
                                        src={post.coverImage}
                                        alt={post.title}
                                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                                    />
                                ) : (
                                    <>
                                        <div className="absolute inset-0 bg-indigo-500/10 group-hover:bg-indigo-500/20 transition-colors"></div>
                                        <span className="text-indigo-500/30 font-bold text-6xl select-none group-hover:scale-110 transition-transform duration-500">
                                            BLOG
                                        </span>
                                    </>
                                )}
                            </div>

                            <div className="p-6 space-y-4">
                                <div className="flex items-center gap-3 text-xs text-gray-500">
                                    <span className="flex items-center gap-1">
                                        <CalendarDays size={12} />
                                        {new Date(post.createdAt).toLocaleDateString()}
                                    </span>
                                    {post.tags[0] && (
                                        <span className="bg-indigo-500/10 text-indigo-400 px-2 py-0.5 rounded-full">
                                            {post.tags[0]}
                                        </span>
                                    )}
                                </div>

                                <h2 className="text-xl font-bold text-white group-hover:text-indigo-400 transition-colors line-clamp-2">
                                    {post.title}
                                </h2>

                                <p className="text-gray-400 text-sm line-clamp-3 leading-relaxed">
                                    {post.summary}
                                </p>

                                <div className="pt-4 flex items-center text-indigo-400 text-sm font-medium group-hover:gap-2 transition-all">
                                    Read Article <ArrowRight size={16} className="ml-1" />
                                </div>
                            </div>
                        </Link>
                    ))
                )}
            </div>
        </div>
    );
}

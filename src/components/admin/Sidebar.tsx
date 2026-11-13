"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { LayoutDashboard, FolderKanban, LogOut, ShieldCheck, CalendarDays, Mail, Share2 } from "lucide-react";
import { handleSignOut } from "@/app/actions/auth";

export default function AdminSidebar() {
    const pathname = usePathname();
    const [unreadCount, setUnreadCount] = useState(0);

    useEffect(() => {
        const fetchUnread = async () => {
            try {
                const res = await fetch("/api/admin/notifications/unread");
                const data = await res.json();
                if (data.success) setUnreadCount(data.count);
            } catch (error) {
                console.error("Failed to fetch notifications", error);
            }
        };

        fetchUnread();
        // Poll every minute
        const interval = setInterval(fetchUnread, 60000);
        return () => clearInterval(interval);
    }, []);

    const isActive = (path: string) => pathname === path;

    return (
        <aside className="w-64 border-r border-white/5 bg-[#0F1115] p-6 flex flex-col hidden md:flex h-screen sticky top-0">
            <div className="flex items-center gap-2 mb-10">
                <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-indigo-500 to-purple-500"></div>
                <span className="text-xl font-bold tracking-tight">Xaiden<span className="text-indigo-400">Labs</span></span>
            </div>

            <nav className="space-y-2 flex-1">
                <Link
                    href="/admin/dashboard"
                    className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 ${isActive("/admin/dashboard") ? "bg-white/10 text-white" : "text-gray-400 hover:text-white hover:bg-white/5"
                        }`}
                >
                    <LayoutDashboard size={20} />
                    <span className="font-medium">Dashboard</span>
                </Link>
                <Link
                    href="/admin/api-security"
                    className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 ${isActive("/admin/api-security") ? "bg-white/10 text-white" : "text-gray-400 hover:text-white hover:bg-white/5"
                        }`}
                >
                    <ShieldCheck size={20} />
                    <span className="font-medium">API Security</span>
                </Link>
                <Link
                    href="/admin/posts"
                    className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 ${isActive("/admin/posts") ? "bg-white/10 text-white" : "text-gray-400 hover:text-white hover:bg-white/5"
                        }`}
                >
                    <Share2 size={20} />
                    <span className="font-medium">Social Posts</span>
                </Link>
                <Link
                    href="/admin/blog"
                    className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 ${isActive("/admin/blog") ? "bg-white/10 text-white" : "text-gray-400 hover:text-white hover:bg-white/5"
                        }`}
                >
                    <FolderKanban size={20} />
                    <span className="font-medium">Blog & Bot</span>
                </Link>
                <Link
                    href="/admin/projects"
                    className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 ${isActive("/admin/projects") ? "bg-white/10 text-white" : "text-gray-400 hover:text-white hover:bg-white/5"
                        }`}
                >
                    <FolderKanban size={20} />
                    <span className="font-medium">Projects</span>
                    <span className="ml-auto bg-indigo-500/20 text-indigo-300 text-xs px-2 py-0.5 rounded-full">Admin</span>
                </Link>
                <Link
                    href="/admin/bookings"
                    className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 ${isActive("/admin/bookings") ? "bg-white/10 text-white" : "text-gray-400 hover:text-white hover:bg-white/5"
                        }`}
                >
                    <CalendarDays size={20} />
                    <span className="font-medium">Bookings</span>
                </Link>
                <Link
                    href="/admin/messages"
                    className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 ${isActive("/admin/messages") ? "bg-white/10 text-white" : "text-gray-400 hover:text-white hover:bg-white/5"
                        }`}
                >
                    <div className="relative">
                        <Mail size={20} />
                        {unreadCount > 0 && (
                            <span className="absolute -top-2 -right-2 w-4 h-4 bg-red-500 rounded-full flex items-center justify-center text-[10px] text-white font-bold animate-pulse">
                                {unreadCount}
                            </span>
                        )}
                    </div>
                    <span className="font-medium">Messages</span>
                    {unreadCount > 0 && (
                        <span className="ml-auto bg-red-500/10 text-red-400 text-xs px-2 py-0.5 rounded-full font-bold">
                            {unreadCount} New
                        </span>
                    )}
                </Link>
            </nav>

            <form
                action={handleSignOut}
                className="mt-auto"
            >
                <button type="submit" className="w-full flex items-center gap-3 px-4 py-3 text-gray-400 hover:text-red-400 transition-colors">
                    <LogOut size={20} />
                    <span className="font-medium">Logout</span>
                </button>
            </form>
        </aside>
    );
}

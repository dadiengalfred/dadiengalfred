"use client";

import { FolderKanban, Eye, Server, Pencil, Plus, Zap, Globe } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";
import { timeAgo } from "@/utils/time.utils";

export default function DashboardPage() {
    const [stats, setStats] = useState({
        projectCount: 0,
        totalViews: 0,
        systemHealth: "Calculating...",
        recentActivity: []
    });

    useEffect(() => {
        fetch("/api/admin/stats")
            .then(res => res.json())
            .then(data => {
                if (data.success) {
                    setStats(data.data);
                }
            })
            .catch(err => console.error(err));
    }, []);

    return (
        <div className="space-y-8 animate-fade-in">
            <header className="flex items-center justify-between mb-8">
                <div>
                    <h1 className="text-2xl font-bold">Dashboard</h1>
                    <p className="text-gray-400 mt-1">Overview of your portfolio performance</p>
                </div>
            </header>

            {/* Welcome Section */}
            <div className="bg-gradient-to-r from-indigo-900/20 to-[#16181D] border border-white/5 rounded-3xl p-8 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 pointer-events-none"></div>
                <div className="relative z-10">
                    <h2 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-400">Welcome back, Alfred.</h2>
                    <p className="text-gray-400 mt-2 max-w-xl">Your system is running smoothly. Here&apos;s what&apos;s happening across your platform today.</p>
                </div>
            </div>

            {/* Quick Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="bg-[#16181D] border border-white/5 rounded-2xl p-6 hover:border-indigo-500/30 transition-all cursor-default group">
                    <div className="flex items-center justify-between mb-4">
                        <div className="p-3 bg-indigo-500/10 rounded-xl text-indigo-400 group-hover:bg-indigo-500 group-hover:text-white transition-all">
                            <FolderKanban size={24} />
                        </div>
                        <span className="text-xs font-medium text-green-400 bg-green-500/10 px-2 py-1 rounded-full">+2 this week</span>
                    </div>
                    <div>
                        <p className="text-gray-500 text-sm font-medium">Total Projects</p>
                        <h3 className="text-3xl font-bold text-white mt-1">{stats.projectCount}</h3>
                    </div>
                </div>

                <div className="bg-[#16181D] border border-white/5 rounded-2xl p-6 hover:border-purple-500/30 transition-all cursor-default group">
                    <div className="flex items-center justify-between mb-4">
                        <div className="p-3 bg-purple-500/10 rounded-xl text-purple-400 group-hover:bg-purple-500 group-hover:text-white transition-all">
                            <Eye size={24} />
                        </div>
                        <span className="text-xs font-medium text-green-400 bg-green-500/10 px-2 py-1 rounded-full">+12.5%</span>
                    </div>
                    <div>
                        <p className="text-gray-500 text-sm font-medium">Total Views</p>
                        <h3 className="text-3xl font-bold text-white mt-1">{stats.totalViews.toLocaleString()}</h3>
                    </div>
                </div>

                <div className="bg-[#16181D] border border-white/5 rounded-2xl p-6 hover:border-emerald-500/30 transition-all cursor-default group">
                    <div className="flex items-center justify-between mb-4">
                        <div className="p-3 bg-emerald-500/10 rounded-xl text-emerald-400 group-hover:bg-emerald-500 group-hover:text-white transition-all">
                            <Server size={24} />
                        </div>
                        <span className="text-xs font-medium text-emerald-400 bg-emerald-500/10 px-2 py-1 rounded-full">Optimal</span>
                    </div>
                    <div>
                        <p className="text-gray-500 text-sm font-medium">System Health</p>
                        <h3 className="text-3xl font-bold text-white mt-1">{stats.systemHealth}%</h3>
                    </div>
                </div>
            </div>

            {/* Recent Activity & Quick Actions */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2 bg-[#16181D] border border-white/5 rounded-2xl p-6">
                    <h3 className="font-semibold text-lg mb-6">Recent Activity</h3>
                    <div className="space-y-6">
                        {stats.recentActivity.length > 0 ? stats.recentActivity.map((item: any, i: number) => (
                            <div key={i} className="flex items-center gap-4">
                                <div className={`w-10 h-10 rounded-full flex items-center justify-center bg-indigo-500/10 text-indigo-400`}>
                                    <Pencil size={18} />
                                </div>
                                <div className="flex-1">
                                    <h4 className="text-sm font-medium text-white">{item.action}</h4>
                                    <p className="text-xs text-gray-500">{item.target}</p>
                                </div>
                                <span className="text-xs text-gray-500 whitespace-nowrap">{timeAgo(item.createdAt)}</span>
                            </div>
                        )) : (
                            <p className="text-gray-500 text-sm">No recent activity.</p>
                        )}
                    </div>
                </div>

                <div className="bg-[#16181D] border border-white/5 rounded-2xl p-6">
                    <h3 className="font-semibold text-lg mb-6">Quick Actions</h3>
                    <div className="space-y-3">
                        <Link href="/admin/projects" className="w-full flex items-center gap-3 p-3 rounded-xl bg-white/5 hover:bg-white/10 transition-colors text-left group">
                            <div className="p-2 bg-indigo-500/10 text-indigo-400 rounded-lg group-hover:bg-indigo-500 group-hover:text-white transition-colors">
                                <Plus size={18} />
                            </div>
                            <span className="text-sm font-medium text-gray-300 group-hover:text-white">Add New Project</span>
                        </Link>
                        <button className="w-full flex items-center gap-3 p-3 rounded-xl bg-white/5 hover:bg-white/10 transition-colors text-left group">
                            <div className="p-2 bg-purple-500/10 text-purple-400 rounded-lg group-hover:bg-purple-500 group-hover:text-white transition-colors">
                                <Zap size={18} />
                            </div>
                            <span className="text-sm font-medium text-gray-300 group-hover:text-white">Run Security Scan</span>
                        </button>
                        <button className="w-full flex items-center gap-3 p-3 rounded-xl bg-white/5 hover:bg-white/10 transition-colors text-left group">
                            <div className="p-2 bg-emerald-500/10 text-emerald-400 rounded-lg group-hover:bg-emerald-500 group-hover:text-white transition-colors">
                                <Globe size={18} />
                            </div>
                            <span className="text-sm font-medium text-gray-300 group-hover:text-white">View Live Site</span>
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}

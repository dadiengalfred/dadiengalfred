"use client";

import { FolderKanban, Eye, Server, Pencil, Plus, Zap, Globe, X, ShieldCheck, CheckCircle, AlertTriangle, Info } from "lucide-react";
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
    const [scanning, setScanning] = useState(false);
    const [scanResults, setScanResults] = useState<any>(null);
    const [viewAllModal, setViewAllModal] = useState<'activity' | null>(null);

    const handleScan = async () => {
        setScanning(true);
        try {
            const res = await fetch("/api/admin/security/scan", { method: "POST" });
            const data = await res.json();
            if (data.success) {
                setScanResults(data.data);
            } else {
                alert("Scan failed");
            }
        } catch (error) {
            console.error(error);
            alert("Error running scan");
        } finally {
            setScanning(false);
        }
    };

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
                <div className="lg:col-span-2 bg-[#16181D] border border-white/5 rounded-2xl p-6 relative">
                    <div className="flex items-center justify-between mb-6">
                        <h3 className="font-semibold text-lg">Recent Activity</h3>
                        {stats.recentActivity.length > 4 && (
                            <button
                                onClick={() => setViewAllModal('activity')}
                                className="text-xs text-indigo-400 hover:text-indigo-300 transition-colors"
                            >
                                View All
                            </button>
                        )}
                    </div>
                    <div className="space-y-6">
                        {stats.recentActivity.length > 0 ? stats.recentActivity.slice(0, 4).map((item: any, i: number) => (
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
                        <button
                            onClick={handleScan}
                            disabled={scanning}
                            className="w-full flex items-center gap-3 p-3 rounded-xl bg-white/5 hover:bg-white/10 transition-colors text-left group disabled:opacity-50"
                        >
                            <div className={`p-2 bg-purple-500/10 text-purple-400 rounded-lg group-hover:bg-purple-500 group-hover:text-white transition-colors ${scanning ? 'animate-pulse' : ''}`}>
                                <Zap size={18} />
                            </div>
                            <span className="text-sm font-medium text-gray-300 group-hover:text-white">
                                {scanning ? "Scanning System..." : "Run Security Scan"}
                            </span>
                        </button>
                        <Link href="/" target="_blank" className="w-full flex items-center gap-3 p-3 rounded-xl bg-white/5 hover:bg-white/10 transition-colors text-left group">
                            <div className="p-2 bg-emerald-500/10 text-emerald-400 rounded-lg group-hover:bg-emerald-500 group-hover:text-white transition-colors">
                                <Globe size={18} />
                            </div>
                            <span className="text-sm font-medium text-gray-300 group-hover:text-white">View Live Site</span>
                        </Link>
                    </div>
                </div>
            </div>

            {/* Security Scan Modal */}
            {scanResults && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 animate-fade-in">
                    <div className="bg-[#16181D] w-full max-w-lg rounded-3xl border border-white/10 shadow-2xl overflow-hidden animate-fade-in-up">
                        <div className="px-8 py-6 border-b border-white/5 flex items-center justify-between">
                            <div className="flex items-center gap-3">
                                <ShieldCheck className="text-emerald-500" size={24} />
                                <div>
                                    <h2 className="text-xl font-bold text-white">Security Report</h2>
                                    <p className="text-xs text-gray-400">Score: <span className={scanResults.score > 80 ? "text-emerald-400" : "text-amber-400"}>{scanResults.score}/100</span></p>
                                </div>
                            </div>
                            <button onClick={() => setScanResults(null)} className="text-gray-400 hover:text-white transition-colors">
                                <X size={24} />
                            </button>
                        </div>
                        <div className="p-6 space-y-4 max-h-[60vh] overflow-y-auto custom-scrollbar">
                            {scanResults.results.map((result: any, i: number) => (
                                <div key={i} className="flex items-start gap-3 p-3 rounded-xl bg-white/5 border border-white/5">
                                    <div className="mt-1">
                                        {result.status === "PASS" && <CheckCircle size={18} className="text-emerald-400" />}
                                        {result.status === "FAIL" && <X size={18} className="text-red-400" />}
                                        {result.status === "WARN" && <AlertTriangle size={18} className="text-amber-400" />}
                                        {result.status === "INFO" && <Info size={18} className="text-blue-400" />}
                                    </div>
                                    <div>
                                        <h4 className="text-sm font-semibold text-white">{result.check}</h4>
                                        <p className="text-xs text-gray-400">{result.message}</p>
                                    </div>
                                    <span className={`ml-auto text-xs font-bold px-2 py-1 rounded bg-black/20 ${result.status === "PASS" ? "text-emerald-400" :
                                        result.status === "FAIL" ? "text-red-400" :
                                            result.status === "WARN" ? "text-amber-400" : "text-blue-400"
                                        }`}>
                                        {result.status}
                                    </span>
                                </div>
                            ))}
                        </div>
                        <div className="p-6 border-t border-white/5 bg-white/5">
                            <button
                                onClick={() => setScanResults(null)}
                                className="w-full py-3 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl font-medium transition-all"
                            >
                                Close Report
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* General View More Modal */}
            {viewAllModal === 'activity' && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 animate-fade-in">
                    <div className="bg-[#16181D] w-full max-w-2xl rounded-3xl border border-white/10 shadow-2xl overflow-hidden animate-fade-in-up">
                        <div className="px-8 py-6 border-b border-white/5 flex items-center justify-between">
                            <h2 className="text-xl font-bold text-white">All Recent Activity</h2>
                            <button onClick={() => setViewAllModal(null)} className="text-gray-400 hover:text-white transition-colors">
                                <X size={24} />
                            </button>
                        </div>
                        <div className="p-6 space-y-4 max-h-[60vh] overflow-y-auto custom-scrollbar">
                            {stats.recentActivity.map((item: any, i: number) => (
                                <div key={i} className="flex items-center gap-4 p-3 hover:bg-white/5 rounded-xl transition-colors">
                                    <div className={`w-10 h-10 rounded-full flex items-center justify-center bg-indigo-500/10 text-indigo-400`}>
                                        <Pencil size={18} />
                                    </div>
                                    <div className="flex-1">
                                        <h4 className="text-sm font-medium text-white">{item.action}</h4>
                                        <p className="text-xs text-gray-500">{item.target}</p>
                                    </div>
                                    <span className="text-xs text-gray-500 whitespace-nowrap">{timeAgo(item.createdAt)}</span>
                                </div>
                            ))}
                        </div>
                        <div className="p-6 border-t border-white/5 bg-white/5">
                            <button
                                onClick={() => setViewAllModal(null)}
                                className="w-full py-3 bg-white/10 hover:bg-white/20 text-white rounded-xl font-medium transition-all"
                            >
                                Close
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}

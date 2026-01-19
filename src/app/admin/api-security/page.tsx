"use client";

import { ShieldAlert, Shield, Activity, ShieldCheck, MoreVertical, Globe, PlusCircle, AlertOctagon, X, Ban, Trash2 } from "lucide-react";
import { useEffect, useState } from "react";
import { timeAgo } from "@/utils/time.utils";

export default function ApiSecurityPage() {
    const [stats, setStats] = useState<any>({
        alerts: { critical: 0, high: 0, medium: 0, low: 0 },
        networkData: { ips: [], recentTraffic: [] },
        recentEvents: [],
        blockedIps: []
    });

    const [activeModal, setActiveModal] = useState<'ips' | 'traffic' | 'events' | null>(null);

    useEffect(() => {
        fetch("/api/admin/security/stats")
            .then(res => res.json())
            .then(data => {
                if (data.success) {
                    setStats(data.data);
                }
            })
            .catch(err => console.error(err));
    }, []);

    const handleBlockIp = async (ip: string) => {
        if (!confirm(`Are you sure you want to block ${ip}?`)) return;
        try {
            const res = await fetch("/api/admin/security/block", {
                method: "POST",
                body: JSON.stringify({ ip, reason: "Manual Block" })
            });
            if (res.ok) {
                alert("IP Blocked");
                window.location.reload();
            }
        } catch (e) { console.error(e); }
    };

    const handleUnblockIp = async (ip: string) => {
        if (!confirm(`Unblock ${ip}?`)) return;
        try {
            const res = await fetch("/api/admin/security/block", {
                method: "DELETE",
                body: JSON.stringify({ ip })
            });
            if (res.ok) {
                alert("IP Unblocked");
                window.location.reload();
            }
        } catch (e) { console.error(e); }
    };

    return (
        <div className="space-y-6 animate-fade-in">
            <header className="mb-8">
                <h1 className="text-2xl font-bold">API Security</h1>
                <p className="text-gray-400 mt-1">Real-time security monitoring and threat detection</p>
            </header>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {/* Critical */}
                <div className="bg-[#16181D] border border-white/5 rounded-2xl p-6 relative overflow-hidden group hover:border-indigo-500/30 transition-all">
                    <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
                        <ShieldAlert size={80} />
                    </div>
                    <div className="flex items-center gap-3 mb-4">
                        <div className="p-2 bg-red-500/10 rounded-lg text-red-500">
                            <ShieldAlert size={20} />
                        </div>
                        <span className="text-gray-400 font-medium">Critical</span>
                    </div>
                    <div className="flex items-end justify-between">
                        <div>
                            <h3 className="text-3xl font-bold text-white">{stats.alerts.critical}</h3>
                            <p className="text-gray-500 text-xs mt-1">Total Critical Events</p>
                        </div>
                    </div>
                </div>

                {/* High */}
                <div className="bg-[#16181D] border border-white/5 rounded-2xl p-6 relative overflow-hidden group hover:border-indigo-500/30 transition-all">
                    <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
                        <Shield size={80} />
                    </div>
                    <div className="flex items-center gap-3 mb-4">
                        <div className="p-2 bg-orange-500/10 rounded-lg text-orange-500">
                            <Shield size={20} />
                        </div>
                        <span className="text-gray-400 font-medium">High</span>
                    </div>
                    <div className="flex items-end justify-between">
                        <div>
                            <h3 className="text-3xl font-bold text-white">{stats.alerts.high}</h3>
                            <p className="text-gray-500 text-xs mt-1">Total High Severity</p>
                        </div>
                    </div>
                </div>

                {/* Medium */}
                <div className="bg-[#16181D] border border-white/5 rounded-2xl p-6 relative overflow-hidden group hover:border-indigo-500/30 transition-all">
                    <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
                        <Activity size={80} />
                    </div>
                    <div className="flex items-center gap-3 mb-4">
                        <div className="p-2 bg-indigo-500/10 rounded-lg text-indigo-400">
                            <Activity size={20} />
                        </div>
                        <span className="text-gray-400 font-medium">Medium</span>
                    </div>
                    <div className="flex items-end justify-between">
                        <div>
                            <h3 className="text-3xl font-bold text-white">{stats.alerts.medium}</h3>
                            <p className="text-gray-500 text-xs mt-1">Total Medium Severity</p>
                        </div>
                    </div>
                </div>

                {/* Low */}
                <div className="bg-[#16181D] border border-white/5 rounded-2xl p-6 relative overflow-hidden group hover:border-indigo-500/30 transition-all">
                    <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
                        <ShieldCheck size={80} />
                    </div>
                    <div className="flex items-center gap-3 mb-4">
                        <div className="p-2 bg-blue-500/10 rounded-lg text-blue-400">
                            <ShieldCheck size={20} />
                        </div>
                        <span className="text-gray-400 font-medium">Low</span>
                    </div>
                    <div className="flex items-end justify-between">
                        <div>
                            <h3 className="text-3xl font-bold text-white">{stats.alerts.low}</h3>
                            <p className="text-gray-500 text-xs mt-1">Total Low Severity</p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Middle Section: Heatmap & Map */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Heatmap Mockup (Top Active IPs) */}
                <div className="bg-[#16181D] border border-white/5 rounded-2xl p-6 relative">
                    <div className="flex items-center justify-between mb-6">
                        <h3 className="font-semibold text-lg">Top Active IPs</h3>
                        {stats.networkData.ips.length > 4 && (
                            <button
                                onClick={() => setActiveModal('ips')}
                                className="text-xs text-indigo-400 hover:text-indigo-300 transition-colors"
                            >
                                View All
                            </button>
                        )}
                    </div>
                    <div className="space-y-2">
                        {stats.networkData.ips.length === 0 ? <p className="text-gray-500 text-sm">No specific IP data available yet.</p> :
                            stats.networkData.ips.slice(0, 4).map((item: any, i: number) => (
                                <div key={i} className="flex gap-2">
                                    <div className="w-32 text-xs text-gray-500 text-right truncate pr-2">
                                        {item.ip}
                                    </div>
                                    <div className="flex-1 h-6 bg-indigo-500/20 rounded-md overflow-hidden relative">
                                        <div className="absolute top-0 left-0 h-full bg-indigo-500" style={{ width: `${Math.min(item.count * 10, 100)}%` }}></div>
                                        <span className="absolute right-2 top-1/2 -translate-y-1/2 text-[10px] text-white font-bold">{item.count}</span>
                                    </div>
                                </div>
                            ))}
                    </div>
                </div>

                {/* World Map / IP Addresses */}
                <div className="bg-[#16181D] border border-white/5 rounded-2xl p-6 relative overflow-hidden flex flex-col">
                    <div className="flex items-center justify-between mb-4 z-10">
                        <h3 className="font-semibold text-lg">IP Addresses</h3>
                    </div>

                    <div className="flex-1 relative flex items-center justify-center min-h-[300px]">
                        {/* World Map SVG */}
                        <div className="absolute inset-0 opacity-40">
                            <svg className="w-full h-full" viewBox="0 0 1000 500" xmlns="http://www.w3.org/2000/svg">
                                <path d="M848.3,161.4c-2.4-0.9-4.8,0.7-6.2,2.8c-1.4,2.1-1.4,4.9,0,7c1.4,2.1,3.8,2.7,6.2,2.8 c2.4,0.1,4.9-0.8,6.2-2.9c1.3-2.1,1.3-4.9,0-7C853.1,162.2,850.7,161.5,848.3,161.4z M221.7,358.4c-1.8-1.5-4.4-1.3-6.2,0.4 c-1.8,1.7-2.1,4.5-0.7,6.6c1.4,2.1,4,2.9,6.2,1.9c2.3-1,3.6-3.5,3.2-6C223.9,359.7,222.9,358.8,221.7,358.4z M707.3,103.9 c-2.4-0.7-5,0.7-6.3,2.9c-1.3,2.2-1.2,5,0.3,7.1c1.5,2.1,4.1,2.7,6.5,2c2.4-0.7,4.2-2.8,4.5-5.3C712.5,107.5,710.4,104.9,707.3,103.9 z M318.5,152.1c-2.4-0.2-4.7,0.9-5.8,2.8c-1.1,1.9-0.9,4.4,0.5,6.2c1.4,1.8,3.7,2.5,5.9,1.9c2.2-0.6,3.8-2.5,4-4.8 C323.3,155.6,321.4,152.9,318.5,152.1z M851.6,373.2c-2.1,1.1-3,3.7-2.1,5.9c0.9,2.2,3.3,3.5,5.6,2.9c2.3-0.5,4-2.5,4.1-4.9 c0-2.4-1.8-4.5-4.1-4.9C853.9,371.9,852.5,372.4,851.6,373.2z M272,327.9c-2.3-0.8-4.9,0.3-6.1,2.5c-1.2,2.2-0.9,5,0.7,6.9 c1.7,1.9,4.4,2.3,6.6,1c2.2-1.3,3.5-3.8,3.1-6.4C276,329.8,274.3,328.2,272,327.9z M764.5,183.8c-2.5,0-4.8,1.6-5.5,4 c-0.7,2.4,0.3,5,2.4,6.3c2.1,1.3,4.8,0.9,6.5-0.9c1.7-1.8,2-4.6,0.6-6.7C767.5,185,766.1,183.9,764.5,183.8z M616.4,324.4 c-2.3-0.5-4.8,0.7-6,2.8c-1.2,2.1-1,4.8,0.6,6.7c1.6,1.9,4.2,2.4,6.4,1.2c2.2-1.2,3.5-3.7,3-6.2C619.9,326.5,618.3,324.9,616.4,324.4 z M249.2,165c-2.2-1-4.8-0.5-6.5,1.2c-1.7,1.7-2.1,4.4-0.9,6.5c1.2,2.2,3.8,3.2,6.1,2.4c2.3-0.8,3.9-2.9,3.9-5.4 C251.8,167.5,250.7,165.7,249.2,165z M671.5,134.8c-2.4-0.5-4.9,0.9-6,3c-1.1,2.1-0.9,4.7,0.7,6.6c1.6,1.9,4.2,2.4,6.4,1.1 c2.2-1.3,3.4-3.8,2.9-6.3C675,137,673.5,135.3,671.5,134.8z M176,146.1c-2,1.3-2.9,3.8-2.1,6.1c0.8,2.3,3.1,3.7,5.5,3.3 c2.4-0.4,4.2-2.3,4.4-4.8c0.2-2.5-1.5-4.7-3.8-5.3C178.7,145.1,177.2,145.4,176,146.1z M727.8,367.6c-1.9,1.4-2.7,4-1.8,6.2 c0.9,2.2,3.1,3.6,5.5,3.1c2.4-0.4,4.1-2.4,4.3-4.8c0.2-2.4-1.5-4.6-3.8-5.2C730.7,366.5,729.1,366.8,727.8,367.6z M579.5,83.1 c-2.4-0.6-4.9,0.8-6.1,2.9c-1.2,2.1-1.1,4.8,0.5,6.7c1.5,2,4,2.5,6.3,1.4c2.3-1.1,3.6-3.6,3.3-6.1C583.1,85.5,581.5,83.6,579.5,83.1 z M358,359.6c-1.8,1.6-2.5,4.2-1.5,6.4c1,2.2,3.3,3.4,5.7,2.8c2.4-0.6,4-2.6,4.1-5c0.1-2.4-1.6-4.6-3.9-5.1 C360.9,358.3,359.2,358.6,358,359.6z M776.6,128.8c-2.5-0.1-4.8,1.4-5.6,3.7c-0.8,2.4,0.1,5,2.1,6.4c2.1,1.4,4.8,1.1,6.5-0.7 c1.7-1.8,2.1-4.5,0.8-6.7C779.6,130,778.2,128.9,776.6,128.8z M486.3,124.6c-2.4,0.8-4.1,3-4.3,5.5c-0.1,2.5,1.5,4.8,3.9,5.5 c2.4,0.7,4.9-0.7,6.1-2.9c1.1-2.2,0.8-4.8-0.8-6.7C489.8,124.7,488.1,124,486.3,124.6z M172.9,267.8c-2.4-0.3-4.8,1.1-5.7,3.3 c-1,2.2-0.5,4.8,1.2,6.5c1.7,1.7,4.3,2,6.4,0.8c2.1-1.2,3.3-3.6,3-6C177.5,270.2,175.5,268.1,172.9,267.8z" fill="#312e81" />
                            </svg>
                        </div>

                        <div className="absolute inset-0 p-4">
                            <div className="text-gray-500 text-sm text-center mt-20">Live Request Map (Last 50 requests)</div>
                            {/* Dots visualization can remain as is for "visual" effect */}
                            {stats.networkData.recentTraffic.map((log: any, i: number) => (
                                <div key={i} className="absolute group" style={{
                                    top: `${20 + (i * 5) % 60}%`,
                                    left: `${20 + (i * 7) % 60}%`
                                }}>
                                </div>
                            ))}
                            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                                <div className="bg-black/80 backdrop-blur-md p-4 rounded-xl border border-white/10 max-w-xs max-h-[250px] overflow-y-auto w-full pointer-events-auto">
                                    <div className="flex items-center justify-between mb-2">
                                        <h4 className="text-xs font-bold text-gray-400 uppercase">Recent Traffic Locations</h4>
                                        {stats.networkData.recentTraffic.length > 4 && (
                                            <button
                                                onClick={() => setActiveModal('traffic')}
                                                className="text-[10px] text-indigo-400 hover:text-white"
                                            >
                                                View All
                                            </button>
                                        )}
                                    </div>

                                    {stats.networkData.recentTraffic.length === 0 ? <p className="text-xs text-gray-600">No traffic logs yet.</p> :
                                        stats.networkData.recentTraffic.slice(0, 4).map((log: any, idx: number) => (
                                            <div key={idx} className="flex justify-between gap-4 text-xs py-1 border-b border-white/5 last:border-0">
                                                <span className="text-indigo-400 truncate">{log.location}</span>
                                                <span className="text-gray-500 text-[10px]">{timeAgo(log.createdAt)}</span>
                                            </div>
                                        ))
                                    }
                                </div>
                            </div>
                        </div>

                        {/* Floating Interaction Buttons */}
                        <div className="absolute bottom-4 left-4 flex flex-col gap-2">
                            <button className="w-8 h-8 rounded-lg bg-white/5 hover:bg-white/10 flex items-center justify-center text-white text-xl font-light">+</button>
                            <button className="w-8 h-8 rounded-lg bg-white/5 hover:bg-white/10 flex items-center justify-center text-white text-xl font-light">-</button>
                        </div>
                    </div>
                </div>
            </div>

            {/* Bottom Lists */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Blocked IPs Management */}
                <div className="bg-[#16181D] border border-white/5 rounded-2xl p-6 lg:col-span-1 flex flex-col">
                    <div className="flex justify-between items-center mb-6">
                        <h3 className="font-semibold text-lg flex items-center gap-2">
                            <Ban size={18} className="text-red-400" />
                            Blocked IPs
                        </h3>
                        {/* Could add a manual "Add" button here */}
                    </div>

                    <div className="space-y-3 flex-1 overflow-y-auto max-h-[300px] custom-scrollbar">
                        {stats.blockedIps?.length === 0 ? (
                            <p className="text-gray-500 text-sm italic">No IPs currently blocked.</p>
                        ) : (
                            stats.blockedIps?.map((b: any) => (
                                <div key={b._id} className="bg-white/5 p-3 rounded-lg border border-white/5 flex justify-between items-center group">
                                    <div>
                                        <div className="text-sm font-mono text-gray-300">{b.ip}</div>
                                        <div className="text-[10px] text-gray-500">{new Date(b.createdAt).toLocaleDateString()}</div>
                                    </div>
                                    <button
                                        onClick={() => handleUnblockIp(b.ip)}
                                        className="p-1.5 text-gray-500 hover:text-red-400 hover:bg-white/10 rounded-md transition-colors"
                                        title="Unblock IP"
                                    >
                                        <Trash2 size={14} />
                                    </button>
                                </div>
                            ))
                        )}
                    </div>
                </div>

                {/* View Results By (Table) */}
                <div className="bg-[#16181D] border border-white/5 rounded-2xl p-6 lg:col-span-2 overflow-x-auto">
                    <div className="flex items-center justify-between mb-6">
                        <h3 className="font-semibold text-lg">Recent Security Events</h3>
                        {stats.recentEvents.length > 4 && (
                            <button
                                onClick={() => setActiveModal('events')}
                                className="text-xs text-indigo-400 hover:text-indigo-300 transition-colors"
                            >
                                View All
                            </button>
                        )}
                    </div>

                    <table className="w-full text-left text-sm text-gray-400">
                        <thead>
                            <tr className="border-b border-white/5 text-xs uppercase tracking-wider text-gray-500">
                                <th className="pb-3 pl-2">Event</th>
                                <th className="pb-3">Target</th>
                                <th className="pb-3 text-center">Severity</th>
                                <th className="pb-3">Source IP</th>
                                <th className="pb-3 text-right pr-2">Action</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-white/5">
                            {stats.recentEvents.length === 0 ? (
                                <tr>
                                    <td colSpan={5} className="py-8 text-center text-gray-600">No security events recorded recently.</td>
                                </tr>
                            ) : stats.recentEvents.slice(0, 5).map((row: any, i: number) => (
                                <tr key={i} className="group hover:bg-white/5 transition-colors">
                                    <td className="py-4 pl-2">
                                        <div className="flex items-center gap-3">
                                            <div className="p-2 rounded bg-white/5 text-indigo-400">
                                                <AlertOctagon size={14} />
                                            </div>
                                            <div>
                                                <div className="text-white font-medium">{row.action}</div>
                                                <div className="text-xs">{timeAgo(row.createdAt)}</div>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="py-4">
                                        <div className="flex items-center gap-2">
                                            <span className="text-orange-400 text-xs">LOG</span>
                                            <span>{row.target}</span>
                                        </div>
                                    </td>
                                    <td className="py-4 text-center">
                                        <span className={`inline-block px-2 py-1 rounded text-xs font-bold uppercase ${row.severity === 'critical' || row.severity === 'high' ? 'text-red-400 bg-red-500/10' :
                                            row.severity === 'medium' ? 'text-orange-400 bg-orange-500/10' :
                                                'text-blue-400 bg-blue-500/10'
                                            }`}>
                                            {row.severity}
                                        </span>
                                    </td>
                                    <td className="py-4">
                                        <div className="flex items-center gap-2">
                                            <Globe size={14} />
                                            <span>{row.ip || 'Internal'}</span>
                                        </div>
                                    </td>
                                    <td className="py-4 text-right pr-2">
                                        {row.ip && row.ip !== "Unknown" && row.ip !== "Internal" && (
                                            <button
                                                onClick={() => handleBlockIp(row.ip)}
                                                className="p-1 hover:text-red-400 transition-colors" title="Block IP">
                                                <Ban size={16} />
                                            </button>
                                        )}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* GENERIC MODAL */}
            {activeModal && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 animate-fade-in">
                    <div className="bg-[#16181D] w-full max-w-3xl rounded-3xl border border-white/10 shadow-2xl overflow-hidden animate-fade-in-up flex flex-col max-h-[85vh]">
                        <div className="px-8 py-6 border-b border-white/5 flex items-center justify-between">
                            <h2 className="text-xl font-bold text-white">
                                {activeModal === 'ips' && "Top Active IPs"}
                                {activeModal === 'traffic' && "All Traffic Locations"}
                                {activeModal === 'events' && "All Security Events"}
                            </h2>
                            <button onClick={() => setActiveModal(null)} className="text-gray-400 hover:text-white transition-colors">
                                <X size={24} />
                            </button>
                        </div>

                        <div className="p-6 overflow-y-auto custom-scrollbar flex-1">
                            {/* CONTENT FOR IPS */}
                            {activeModal === 'ips' && (
                                <div className="space-y-2">
                                    {stats.networkData.ips.map((item: any, i: number) => (
                                        <div key={i} className="flex gap-4 items-center p-2 border-b border-white/5 last:border-0 hover:bg-white/5 rounded-lg justify-between group">
                                            <div className="flex gap-4 items-center">
                                                <div className="w-32 text-sm text-gray-400 font-mono">
                                                    {item.ip}
                                                </div>
                                                <div className="w-48 h-8 bg-indigo-500/20 rounded-md overflow-hidden relative">
                                                    <div className="absolute top-0 left-0 h-full bg-indigo-500" style={{ width: `${Math.min(item.count * 10, 100)}%` }}></div>
                                                    <span className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-white font-bold">{item.count} Req</span>
                                                </div>
                                            </div>
                                            <button
                                                onClick={() => handleBlockIp(item.ip)}
                                                className="opacity-0 group-hover:opacity-100 p-2 text-gray-500 hover:text-red-400 flex items-center gap-1 text-xs transition-all"
                                            >
                                                <Ban size={14} /> Block
                                            </button>
                                        </div>
                                    ))}
                                </div>
                            )}

                            {/* CONTENT FOR TRAFFIC */}
                            {activeModal === 'traffic' && (
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    {stats.networkData.recentTraffic.map((log: any, idx: number) => (
                                        <div key={idx} className="flex justify-between gap-4 p-3 bg-white/5 rounded-xl border border-white/5 hover:border-indigo-500/30 transition-colors">
                                            <div className="flex items-center gap-3">
                                                <Globe size={16} className="text-indigo-400" />
                                                <span className="text-gray-200 text-sm font-medium">{log.location}</span>
                                            </div>
                                            <span className="text-gray-500 text-xs">{timeAgo(log.createdAt)}</span>
                                        </div>
                                    ))}
                                </div>
                            )}

                            {/* CONTENT FOR EVENTS */}
                            {activeModal === 'events' && (
                                <table className="w-full text-left text-sm text-gray-400">
                                    <thead>
                                        <tr className="border-b border-white/5 text-xs uppercase tracking-wider text-gray-500">
                                            <th className="pb-3 pl-2">Event</th>
                                            <th className="pb-3">Target</th>
                                            <th className="pb-3 text-center">Severity</th>
                                            <th className="pb-3">Source IP</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-white/5">
                                        {stats.recentEvents.map((row: any, i: number) => (
                                            <tr key={i} className="group hover:bg-white/5 transition-colors">
                                                <td className="py-4 pl-2">
                                                    <div className="flex items-center gap-3">
                                                        <div className="p-2 rounded bg-white/5 text-indigo-400">
                                                            <AlertOctagon size={14} />
                                                        </div>
                                                        <div>
                                                            <div className="text-white font-medium">{row.action}</div>
                                                            <div className="text-xs">{timeAgo(row.createdAt)}</div>
                                                        </div>
                                                    </div>
                                                </td>
                                                <td className="py-4">
                                                    <div className="flex items-center gap-2">
                                                        <span className="text-orange-400 text-xs">LOG</span>
                                                        <span>{row.target}</span>
                                                    </div>
                                                </td>
                                                <td className="py-4 text-center">
                                                    <span className={`inline-block px-2 py-1 rounded text-xs font-bold uppercase ${row.severity === 'critical' || row.severity === 'high' ? 'text-red-400 bg-red-500/10' :
                                                        row.severity === 'medium' ? 'text-orange-400 bg-orange-500/10' :
                                                            'text-blue-400 bg-blue-500/10'
                                                        }`}>
                                                        {row.severity}
                                                    </span>
                                                </td>
                                                <td className="py-4">
                                                    <div className="flex items-center gap-2">
                                                        <Globe size={14} />
                                                        <span>{row.ip || 'Internal'}</span>
                                                    </div>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            )}
                        </div>
                        <div className="p-6 border-t border-white/5 bg-white/5">
                            <button
                                onClick={() => setActiveModal(null)}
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
};

"use client";

import { useState, useRef, FormEvent, useEffect } from "react";
import {
    Plus, LayoutDashboard, FolderKanban, LogOut, Upload, Loader2, X, Pencil, Trash2, GripVertical,
    ShieldAlert, ShieldCheck, Shield, Activity, Globe, MoreVertical, PlusCircle, Search
} from "lucide-react";
import Image from "next/image";
import { handleSignOut } from "@/app/actions/auth";
import { DragDropContext, Droppable, Draggable, DropResult } from "@hello-pangea/dnd";

const DashboardHome = () => {
    return (
        <div className="space-y-6 animate-fade-in">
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
                            <h3 className="text-3xl font-bold text-white">223</h3>
                            <p className="text-gray-500 text-xs mt-1">This week&apos;s alerts</p>
                        </div>
                        <span className="text-xs bg-green-500/20 text-green-400 px-2 py-1 rounded-full">+0.30%</span>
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
                            <h3 className="text-3xl font-bold text-white">269</h3>
                            <p className="text-gray-500 text-xs mt-1">This week&apos;s alerts</p>
                        </div>
                        <span className="text-xs bg-red-500/20 text-red-400 px-2 py-1 rounded-full">+0.30%</span>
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
                            <h3 className="text-3xl font-bold text-white">458</h3>
                            <p className="text-gray-500 text-xs mt-1">This week&apos;s alerts</p>
                        </div>
                        <span className="text-xs bg-green-500/20 text-green-400 px-2 py-1 rounded-full">+0.30%</span>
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
                            <h3 className="text-3xl font-bold text-white">789</h3>
                            <p className="text-gray-500 text-xs mt-1">This week&apos;s alerts</p>
                        </div>
                        <span className="text-xs bg-red-500/20 text-red-400 px-2 py-1 rounded-full">+0.30%</span>
                    </div>
                </div>
            </div>

            {/* Middle Section: Heatmap & Map */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Heatmap Mockup */}
                <div className="bg-[#16181D] border border-white/5 rounded-2xl p-6">
                    <div className="flex items-center justify-between mb-6">
                        <h3 className="font-semibold text-lg">Top Address</h3>
                        <button className="text-xs bg-white/5 hover:bg-white/10 px-3 py-1.5 rounded-lg text-gray-400 transition-colors">
                            Any type of Address ▼
                        </button>
                    </div>
                    <div className="space-y-2">
                        {[1, 2, 3, 4, 5].map((row) => (
                            <div key={row} className="flex gap-2">
                                <div className="w-24 text-xs text-gray-500 text-right truncate pr-2">
                                    {`192.168.1.${row * 12}`}
                                </div>
                                <div className="flex-1 flex gap-1">
                                    {Array.from({ length: 12 }).map((_, col) => {
                                        const intensity = Math.random();
                                        return (
                                            <div
                                                key={col}
                                                className="flex-1 h-8 rounded-sm transition-all hover:scale-105 cursor-pointer"
                                                style={{
                                                    backgroundColor: intensity > 0.7 ? '#6366f1' : // Indigo-500
                                                        intensity > 0.4 ? '#4f46e5' : // Indigo-600
                                                            intensity > 0.2 ? '#3730a3' : // Indigo-800
                                                                '#1e1b4b' // Indigo-950
                                                }}
                                            />
                                        );
                                    })}
                                </div>
                            </div>
                        ))}
                    </div>
                    <div className="flex justify-end gap-8 mt-4 text-xs text-gray-500 px-2">
                        <span>9</span><span>18</span><span>36</span><span>42</span><span>46</span><span>48</span>
                    </div>
                </div>

                {/* World Map */}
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

                        {/* Interactive IP Dots */}
                        <div className="absolute inset-0">
                            {[
                                { top: '30%', left: '25%', city: 'New York', ip: '192.168.1.1' }, // USA East
                                { top: '35%', left: '22%', city: 'Chicago', ip: '10.0.0.42' }, // USA Mid
                                { top: '55%', left: '32%', city: 'Brazil', ip: '172.16.0.5' }, // Brazil
                                { top: '25%', left: '48%', city: 'London', ip: '8.8.8.8' }, // UK
                                { top: '28%', left: '52%', city: 'Berlin', ip: '1.1.1.1' }, // Germany
                                { top: '35%', left: '68%', city: 'Bangalore', ip: '192.168.0.100' }, // India
                                { top: '45%', left: '85%', city: 'Indonesia', ip: '10.20.30.40' }, // SE Asia
                                { top: '75%', left: '88%', city: 'Sydney', ip: '172.31.255.255' }, // Australia
                                { top: '65%', left: '55%', city: 'South Africa', ip: '10.10.10.10' }, // SA
                            ].map((loc, i) => (
                                <div key={i} className="absolute group" style={{ top: loc.top, left: loc.left }}>
                                    <div className="relative">
                                        <div className="w-2 h-2 bg-indigo-500 rounded-full shadow-[0_0_10px_rgba(99,102,241,1)] animate-pulse"></div>
                                        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 bg-indigo-500/20 rounded-full animate-ping"></div>

                                        {/* Tooltip */}
                                        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-black/90 text-white text-[10px] px-2 py-1 rounded w-max opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-20 border border-white/10">
                                            <div className="font-bold">{loc.city}</div>
                                            <div className="text-gray-400">{loc.ip}</div>
                                        </div>
                                    </div>
                                </div>
                            ))}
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
                {/* External Exposure */}
                <div className="bg-[#16181D] border border-white/5 rounded-2xl p-6 lg:col-span-1">
                    <h3 className="font-semibold text-lg mb-6">External Exposure</h3>
                    <div className="space-y-4">
                        {[
                            { id: 1, title: 'A07:2021 - Identification', sub: 'External Exposure' },
                            { id: 2, title: 'A03:2021 - Injection', sub: 'SQL Injection' },
                            { id: 3, title: 'A02:2021 - Cryptographic', sub: 'Failures' },
                            { id: 4, title: 'A01:2021 - Broken Access', sub: 'Control' },
                        ].map((item) => (
                            <div key={item.id} className="flex items-center gap-4 group cursor-pointer">
                                <span className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center text-sm font-bold text-gray-400 group-hover:bg-indigo-500 group-hover:text-white transition-colors">{item.id}</span>
                                <div className="flex-1">
                                    <h4 className="text-sm font-medium text-gray-200 group-hover:text-indigo-300 transition-colors">{item.title}</h4>
                                    <p className="text-xs text-gray-500">{item.sub}</p>
                                </div>
                                <button className="w-8 h-8 rounded-full border border-white/10 flex items-center justify-center text-gray-400 hover:text-white hover:bg-white/5">
                                    <PlusCircle size={16} />
                                </button>
                            </div>
                        ))}
                    </div>
                </div>

                {/* View Results By (Table) */}
                <div className="bg-[#16181D] border border-white/5 rounded-2xl p-6 lg:col-span-2 overflow-x-auto">
                    <div className="flex items-center justify-between mb-6">
                        <h3 className="font-semibold text-lg">View Results By</h3>
                        <MoreVertical size={20} className="text-gray-500 cursor-pointer" />
                    </div>

                    <table className="w-full text-left text-sm text-gray-400">
                        <thead>
                            <tr className="border-b border-white/5 text-xs uppercase tracking-wider text-gray-500">
                                <th className="pb-3 pl-2">Asset</th>
                                <th className="pb-3">Account</th>
                                <th className="pb-3 text-center">Risk Score</th>
                                <th className="pb-3">Entity Sources</th>
                                <th className="pb-3 text-right pr-2">Action</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-white/5">
                            {[
                                { name: 'Public-bucket-X', type: 'Domain', account: 'aws acme-production', score: 7.3, source: 'orca-acme' },
                                { name: '54.197.69.243', type: 'IP', account: 'aws API Security', score: 6.5, source: 'grafana-dev' },
                                { name: 'grafana.notre', type: 'Domain', account: 'gcp project-r-3127', score: 8.5, source: '2 EntitySou...' },
                                { name: 'hello-internal', type: 'Domain', account: 'aws API Security', score: 5.5, source: 'hello-int' },
                                { name: 'adbb0co11c3', type: 'Domain', account: 'aws 529867727680', score: 4.5, source: '2 EntitySou...' },
                            ].map((row, i) => ( // Use simplified mock data
                                <tr key={i} className="group hover:bg-white/5 transition-colors">
                                    <td className="py-4 pl-2">
                                        <div className="flex items-center gap-3">
                                            <div className="p-2 rounded bg-white/5 text-indigo-400">
                                                <Search size={14} />
                                            </div>
                                            <div>
                                                <div className="text-white font-medium">{row.name}</div>
                                                <div className="text-xs">{row.type}</div>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="py-4">
                                        <div className="flex items-center gap-2">
                                            <span className="text-orange-400 text-xs">aws</span>
                                            <span>{row.account}</span>
                                        </div>
                                    </td>
                                    <td className="py-4 text-center">
                                        <span className={`inline-block px-2 py-1 rounded text-xs font-bold ${row.score > 8 ? 'text-red-400 bg-red-500/10' :
                                            row.score > 6 ? 'text-orange-400 bg-orange-500/10' :
                                                'text-yellow-400 bg-yellow-500/10'
                                            }`}>
                                            {row.score}
                                        </span>
                                    </td>
                                    <td className="py-4">
                                        <div className="flex items-center gap-2">
                                            <Globe size={14} />
                                            <span>{row.source}</span>
                                        </div>
                                    </td>
                                    <td className="py-4 text-right pr-2">
                                        <button className="p-1 hover:text-white transition-colors">
                                            <MoreVertical size={16} />
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default function AdminPage() {

    const [activeTab, setActiveTab] = useState("dashboard");
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [loading, setLoading] = useState(false);
    const [projects, setProjects] = useState<any[]>([]); // Use any for simplicity or define Project type locally
    const [loadingProjects, setLoadingProjects] = useState(true);
    const [errorProjects, setErrorProjects] = useState<string | null>(null);
    const formRef = useRef<HTMLFormElement>(null);

    const [isEditing, setIsEditing] = useState(false);
    const [editingId, setEditingId] = useState<string | null>(null);

    const [formData, setFormData] = useState({
        title: "",
        description: "",
        link: "",
        tags: "",
    });
    const [selectedImage, setSelectedImage] = useState<File | null>(null);
    const [previewUrl, setPreviewUrl] = useState<string | null>(null);

    const fetchProjects = async () => {
        try {
            setLoadingProjects(true);
            setErrorProjects(null);
            const res = await fetch("/api/projects");
            const data = await res.json();
            if (data.success) {
                setProjects(data.data);
            } else {
                setErrorProjects(data.error || "Failed to load projects");
            }
        } catch (error) {
            console.error("Failed to fetch projects", error);
            setErrorProjects("Failed to fetch projects");
        } finally {
            setLoadingProjects(false);
        }
    };

    // Fetch on mount
    useEffect(() => {
        fetchProjects();
    }, []);

    const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            const file = e.target.files[0];
            setSelectedImage(file);
            setPreviewUrl(URL.createObjectURL(file));
        }
    };

    const handleEdit = (project: any) => {
        setIsEditing(true);
        setEditingId(project._id);
        setFormData({
            title: project.title,
            description: project.description,
            link: project.link,
            tags: project.tags.join(", "),
        });
        setPreviewUrl(project.imageUrl);
        setIsModalOpen(true);
    };

    const handleDelete = async (id: string) => {
        if (!confirm("Are you sure you want to delete this project?")) return;

        try {
            const res = await fetch(`/api/projects/${id}`, {
                method: "DELETE",
            });
            if (res.ok) {
                setProjects(projects.filter(p => p._id !== id));
            } else {
                alert("Failed to delete project");
            }
        } catch (error) {
            console.error(error);
            alert("Error deleting project");
        }
    };

    const handleDragEnd = async (result: DropResult) => {
        if (!result.destination) return;

        const items = Array.from(projects);
        const [reorderedItem] = items.splice(result.source.index, 1);
        items.splice(result.destination.index, 0, reorderedItem);

        // Optimistic update
        setProjects(items);

        // Preserve original order if API fails?
        // For simplicity, we just send the new order
        try {
            await fetch("/api/projects/reorder", {
                method: "PUT",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    items: items.map((item, index) => ({ _id: item._id, order: index })),
                }),
            });
        } catch (error) {
            console.error("Failed to save order", error);
            alert("Failed to save new order. Please refresh.");
        }
    };

    const resetForm = () => {
        setIsModalOpen(false);
        setIsEditing(false);
        setEditingId(null);
        setFormData({ title: "", description: "", link: "", tags: "" });
        setSelectedImage(null);
        setPreviewUrl(null);
    };

    const handleSubmit = async (e: FormEvent) => {
        e.preventDefault();

        // For create: image is required. For edit: optionally update image if selected.
        if (!isEditing && !selectedImage) {
            alert("Please select an image");
            return;
        }

        setLoading(true);

        try {
            const data = new FormData();
            data.append("title", formData.title);
            data.append("description", formData.description);
            data.append("link", formData.link);
            data.append("tags", formData.tags);
            if (selectedImage) {
                data.append("image", selectedImage);
            }

            const url = isEditing ? `/api/projects/${editingId}` : "/api/projects";
            const method = isEditing ? "PUT" : "POST";

            const res = await fetch(url, {
                method: method,
                body: data,
            });

            if (res.ok) {
                alert(isEditing ? "Project updated!" : "Project added!");
                resetForm();
                fetchProjects(); // Refresh list
            } else {
                const errorData = await res.json();
                alert(`Failed to saving project: ${errorData.error}`);
            }
        } catch (error) {
            console.error(error);
            alert("An error occurred");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-[#0F1115] text-white font-sans flex overflow-hidden">
            {/* Sidebar */}
            <aside className="w-64 border-r border-white/5 bg-[#0F1115] p-6 flex flex-col hidden md:flex">
                <div className="flex items-center gap-2 mb-10">
                    <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-indigo-500 to-purple-500"></div>
                    <span className="text-xl font-bold tracking-tight">Xaiden<span className="text-indigo-400">Labs</span></span>
                </div>

                <nav className="space-y-2 flex-1">
                    <button
                        onClick={() => setActiveTab("dashboard")}
                        className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 ${activeTab === "dashboard" ? "bg-white/10 text-white" : "text-gray-400 hover:text-white hover:bg-white/5"
                            }`}
                    >
                        <LayoutDashboard size={20} />
                        <span className="font-medium">Dashboard</span>
                    </button>
                    <button
                        onClick={() => setActiveTab("projects")}
                        className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 ${activeTab === "projects" ? "bg-white/10 text-white" : "text-gray-400 hover:text-white hover:bg-white/5"
                            }`}
                    >
                        <FolderKanban size={20} />
                        <span className="font-medium">Projects</span>
                        <span className="ml-auto bg-indigo-500/20 text-indigo-300 text-xs px-2 py-0.5 rounded-full">Admin</span>
                    </button>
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

            {/* Main Content */}
            <main className="flex-1 p-8 overflow-y-auto">
                <header className="flex items-center justify-between mb-8">
                    <div>
                        <h1 className="text-2xl font-bold">{activeTab === 'dashboard' ? 'API Security' : 'Portfolio Projects'}</h1>
                        <p className="text-gray-400 mt-1">{activeTab === 'dashboard' ? 'Real-time security monitoring and threat detection' : 'Manage and reorder your projects (Drag & Drop)'}</p>
                    </div>
                    {activeTab === 'projects' && (
                        <button
                            onClick={() => { resetForm(); setIsModalOpen(true); }}
                            className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-500 text-white px-5 py-2.5 rounded-xl font-medium transition-all hover:scale-105 active:scale-95 shadow-lg shadow-indigo-900/20"
                        >
                            <Plus size={18} />
                            Add Project
                        </button>
                    )}
                </header>

                {/* Dashboard View */}
                {activeTab === 'dashboard' && <DashboardHome />}

                {/* Projects Grid List */}
                {activeTab === 'projects' && (loadingProjects ? (
                    <div className="flex justify-center py-20">
                        <Loader2 className="w-8 h-8 text-indigo-500 animate-spin" />
                    </div>
                ) : errorProjects ? (
                    <div className="text-center text-red-400 py-20">
                        <p>Error loading projects: {errorProjects}</p>
                        <button onClick={fetchProjects} className="mt-4 px-4 py-2 bg-red-600 rounded-md hover:bg-red-700">Retry</button>
                    </div>
                ) : projects.length === 0 ? (
                    <div className="border-2 border-dashed border-white/5 rounded-xl p-8 flex flex-col items-center justify-center text-gray-500 text-center h-[300px]">
                        <p>No projects found.</p>
                        <p className="text-sm mt-2">Click &quot;Add Project&quot; to upload your first one.</p>
                    </div>
                ) : (
                    <DragDropContext onDragEnd={handleDragEnd}>
                        <Droppable droppableId="projects-list" direction="vertical">
                            {(provided) => (
                                <div
                                    {...provided.droppableProps}
                                    ref={provided.innerRef}
                                    className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
                                >
                                    {projects.map((project: any, index: number) => (
                                        <Draggable key={project._id} draggableId={project._id} index={index}>
                                            {(provided) => (
                                                <div
                                                    ref={provided.innerRef}
                                                    {...provided.draggableProps}
                                                    className="bg-[#16181D] group rounded-2xl border border-white/5 overflow-hidden hover:border-indigo-500/30 transition-all duration-300 relative"
                                                >
                                                    <div className="aspect-video w-full relative overflow-hidden bg-gray-800">
                                                        <Image
                                                            src={project.imageUrl || project.image}
                                                            alt={project.title}
                                                            fill
                                                            className="object-cover"
                                                        />
                                                        <div className="absolute inset-0 bg-gradient-to-t from-[#16181D] to-transparent opacity-60"></div>

                                                        {/* Drag Handle */}
                                                        <div
                                                            {...provided.dragHandleProps}
                                                            className="absolute top-2 left-2 p-2 bg-black/50 backdrop-blur-sm rounded-lg text-white/50 hover:text-white cursor-grab active:cursor-grabbing"
                                                        >
                                                            <GripVertical size={16} />
                                                        </div>

                                                        {/* Actions */}
                                                        <div className="absolute top-2 right-2 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                                            <button
                                                                onClick={() => handleEdit(project)}
                                                                className="p-2 bg-indigo-600/80 hover:bg-indigo-600 backdrop-blur-sm rounded-lg text-white"
                                                            >
                                                                <Pencil size={16} />∆
                                                            </button>
                                                            <button
                                                                onClick={() => handleDelete(project._id)}
                                                                className="p-2 bg-red-600/80 hover:bg-red-600 backdrop-blur-sm rounded-lg text-white"
                                                            >
                                                                <Trash2 size={16} />
                                                            </button>
                                                        </div>
                                                    </div>
                                                    <div className="p-5">
                                                        <div className="flex justify-between items-start mb-2">
                                                            <h3 className="font-bold text-lg text-white line-clamp-1">{project.title}</h3>
                                                        </div>
                                                        <p className="text-gray-400 text-sm mb-4 line-clamp-2">{project.description}</p>
                                                        <div className="flex flex-wrap gap-2">
                                                            {(project.tags || []).map((tag: string, i: number) => (
                                                                <span key={i} className="text-xs px-2 py-1 rounded-md bg-white/5 text-gray-400 border border-white/5">{tag}</span>
                                                            ))}
                                                        </div>
                                                    </div>
                                                </div>
                                            )}
                                        </Draggable>
                                    ))}
                                    {provided.placeholder}
                                </div>
                            )}
                        </Droppable>
                    </DragDropContext>
                ))}
            </main>

            {/* Add/Edit Project Modal */}
            {
                isModalOpen && (
                    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
                        <div className="bg-[#16181D] w-full max-w-2xl rounded-3xl border border-white/10 shadow-2xl overflow-hidden animate-fade-in-up max-h-[90vh] overflow-y-auto">
                            <div className="px-8 py-6 border-b border-white/5 flex items-center justify-between">
                                <h2 className="text-xl font-bold text-white">{isEditing ? 'Edit Project' : 'Add New Project'}</h2>
                                <button onClick={resetForm} className="text-gray-400 hover:text-white transition-colors">
                                    <X size={24} />
                                </button>
                            </div>

                            <form ref={formRef} onSubmit={handleSubmit} className="p-8 space-y-6">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                    {/* Left: Inputs */}
                                    <div className="space-y-5">
                                        <div className="space-y-2">
                                            <label className="text-sm font-medium text-gray-400">Project Title</label>
                                            <input
                                                type="text"
                                                required
                                                placeholder="e.g. E-Commerce Dashboard"
                                                value={formData.title}
                                                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                                                className="w-full bg-[#0F1115] border border-white/10 rounded-xl px-4 py-3 text-white placeholder-gray-600 focus:outline-none focus:border-indigo-500/50 focus:ring-1 focus:ring-indigo-500/50 transition-all"
                                            />
                                        </div>

                                        <div className="space-y-2">
                                            <label className="text-sm font-medium text-gray-400">Project Link</label>
                                            <input
                                                type="url"
                                                required
                                                placeholder="https://"
                                                value={formData.link}
                                                onChange={(e) => setFormData({ ...formData, link: e.target.value })}
                                                className="w-full bg-[#0F1115] border border-white/10 rounded-xl px-4 py-3 text-white placeholder-gray-600 focus:outline-none focus:border-indigo-500/50 focus:ring-1 focus:ring-indigo-500/50 transition-all"
                                            />
                                        </div>

                                        <div className="space-y-2">
                                            <label className="text-sm font-medium text-gray-400">Technologies (comma separated)</label>
                                            <input
                                                type="text"
                                                placeholder="React, Node.js, ..."
                                                value={formData.tags}
                                                onChange={(e) => setFormData({ ...formData, tags: e.target.value })}
                                                className="w-full bg-[#0F1115] border border-white/10 rounded-xl px-4 py-3 text-white placeholder-gray-600 focus:outline-none focus:border-indigo-500/50 focus:ring-1 focus:ring-indigo-500/50 transition-all"
                                            />
                                        </div>
                                    </div>

                                    {/* Right: Description & Image */}
                                    <div className="space-y-5">
                                        <div className="space-y-2">
                                            <label className="text-sm font-medium text-gray-400">Description</label>
                                            <textarea
                                                required
                                                rows={3}
                                                placeholder="Brief overview..."
                                                value={formData.description}
                                                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                                                className="w-full bg-[#0F1115] border border-white/10 rounded-xl px-4 py-3 text-white placeholder-gray-600 focus:outline-none focus:border-indigo-500/50 focus:ring-1 focus:ring-indigo-500/50 transition-all resize-none"
                                            />
                                        </div>

                                        <div className="space-y-2">
                                            <label className="text-sm font-medium text-gray-400">Project Image</label>
                                            <div
                                                className={`relative w-full aspect-video rounded-xl border-2 border-dashed transition-all flex flex-col items-center justify-center cursor-pointer overflow-hidden
                        ${previewUrl ? 'border-indigo-500/50 bg-[#0F1115]' : 'border-white/10 hover:border-indigo-500/30 hover:bg-white/5 bg-[#0F1115]'}
                        `}
                                            >
                                                <input
                                                    type="file"
                                                    accept="image/*"
                                                    onChange={handleImageChange}
                                                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
                                                />

                                                {previewUrl ? (
                                                    <div className="relative w-full h-full">
                                                        <Image
                                                            src={previewUrl}
                                                            alt="Preview"
                                                            fill
                                                            className="object-cover"
                                                        />
                                                    </div>
                                                ) : (
                                                    <>
                                                        <Upload size={24} className="text-gray-500 mb-2" />
                                                        <span className="text-xs text-gray-500 font-medium">Click to upload image</span>
                                                    </>
                                                )}
                                            </div>
                                        </div>
                                    </div>
                                </div>

                                <div className="pt-4 flex justify-end gap-3">
                                    <button
                                        type="button"
                                        onClick={resetForm}
                                        className="px-6 py-3 rounded-xl text-gray-400 hover:text-white hover:bg-white/5 transition-colors font-medium text-sm"
                                    >
                                        Cancel
                                    </button>
                                    <button
                                        type="submit"
                                        disabled={loading}
                                        className="px-8 py-3 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 hover:shadow-lg hover:shadow-indigo-500/25 text-white font-medium text-sm transition-all hover:scale-105 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
                                    >
                                        {loading && <Loader2 size={16} className="animate-spin" />}
                                        {loading ? (isEditing ? 'Updating...' : 'Creating...') : (isEditing ? 'Update Project' : 'Create Project')}
                                    </button>
                                </div>
                            </form>
                        </div>
                    </div>
                )
            }
        </div >
    );
}

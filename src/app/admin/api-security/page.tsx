"use client";

import { ShieldAlert, Shield, Activity, ShieldCheck, MoreVertical, Search, Globe, PlusCircle } from "lucide-react";

export default function ApiSecurityPage() {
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
                            ].map((row, i) => (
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

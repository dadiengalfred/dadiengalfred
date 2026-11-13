"use client";

import Link from "next/link";
import { useCallback, useEffect, useMemo, useState } from "react";
import {
  ArrowUpRight, BarChart3, BookOpenText, CalendarClock, CheckCircle2, ChevronRight,
  Eye, FolderKanban, LoaderCircle, Mail, MousePointerClick, RefreshCw,
  ShieldCheck, Sparkles, TriangleAlert, X,
} from "lucide-react";
import { timeAgo } from "@/utils/time.utils";

interface Activity { _id: string; action: string; target: string; type?: string; severity?: string; createdAt: string }
interface TrendDay { date: string; label: string; views: number; clicks: number }
interface DashboardStats {
  projects: { total: number; thisWeek: number };
  analytics: { totalViews: number; viewsThisWeek: number; totalClicks: number; clicksThisWeek: number; trend: TrendDay[] };
  messages: { total: number; unread: number };
  bookings: { total: number; pending: number; confirmed: number };
  blog: { total: number; published: number; drafts: number; totalViews: number };
  system: { healthy: boolean; status: string; securityAlerts: number };
  topProjects: Array<{ _id: string; title: string; clicks: number; link: string }>;
  recentActivity: Activity[];
}
interface ScanResult { check: string; status: "PASS" | "FAIL" | "WARN" | "INFO"; message: string }
interface ScanReport { score: number; results: ScanResult[]; timestamp: string }

const number = new Intl.NumberFormat("en-US");

function MetricCard({ label, value, detail, icon: Icon }: { label: string; value: number; detail: string; icon: typeof Eye }) {
  return (
    <div className="group rounded-2xl border border-white/[0.07] bg-[#111014] p-5 transition-colors hover:border-[#c99abd]/25">
      <div className="flex items-start justify-between">
        <div><p className="text-xs font-medium text-white/40">{label}</p><p className="mt-3 text-3xl font-semibold tracking-tight text-white">{number.format(value)}</p></div>
        <span className="grid h-10 w-10 place-items-center rounded-xl border border-[#c99abd]/15 bg-[#c99abd]/10 text-[#ddb1d1]"><Icon size={19} /></span>
      </div>
      <p className="mt-4 text-xs text-white/35">{detail}</p>
    </div>
  );
}

function ActivityChart({ trend }: { trend: TrendDay[] }) {
  const points = useMemo(() => {
    const max = Math.max(...trend.map((day) => day.views), 1);
    return trend.map((day, index) => `${index * (600 / Math.max(trend.length - 1, 1))},${130 - (day.views / max) * 105}`).join(" ");
  }, [trend]);
  const area = `0,140 ${points} 600,140`;
  return (
    <div className="mt-5">
      <div className="h-[190px] w-full">
        <svg viewBox="0 0 600 155" preserveAspectRatio="none" className="h-full w-full" role="img" aria-label="Seven day portfolio views chart">
          <defs><linearGradient id="view-fill" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#dba9ce" stopOpacity=".32"/><stop offset="1" stopColor="#dba9ce" stopOpacity="0"/></linearGradient></defs>
          {[25, 60, 95, 130].map((y) => <line key={y} x1="0" x2="600" y1={y} y2={y} stroke="rgba(255,255,255,.06)" strokeWidth="1" />)}
          <polygon points={area} fill="url(#view-fill)" />
          <polyline points={points} fill="none" stroke="#d8a7cc" strokeWidth="3" vectorEffect="non-scaling-stroke" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </div>
      <div className="grid grid-cols-7 gap-1 border-t border-white/[0.06] pt-3">{trend.map((day) => <div key={day.date} className="text-center"><p className="text-[10px] text-white/30">{day.label}</p><p className="mt-1 text-xs font-medium text-white/65">{day.views}</p></div>)}</div>
    </div>
  );
}

export default function DashboardPage() {
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [scanning, setScanning] = useState(false);
  const [scanReport, setScanReport] = useState<ScanReport | null>(null);

  const loadStats = useCallback(async () => {
    setError("");
    try {
      const response = await fetch("/api/admin/stats", { cache: "no-store" });
      const payload = await response.json();
      if (!response.ok || !payload.success) throw new Error(payload.error || "Unable to load dashboard data");
      setStats(payload.data);
    } catch (loadError) {
      setError(loadError instanceof Error ? loadError.message : "Unable to load dashboard data");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { void loadStats(); }, [loadStats]);

  const runScan = async () => {
    setScanning(true);
    try {
      const response = await fetch("/api/admin/security/scan", { method: "POST" });
      const payload = await response.json();
      if (!response.ok || !payload.success) throw new Error(payload.error || "Security scan failed");
      setScanReport(payload.data);
      void loadStats();
    } catch (scanError) {
      setError(scanError instanceof Error ? scanError.message : "Security scan failed");
    } finally { setScanning(false); }
  };

  if (loading) return <div className="grid min-h-[65vh] place-items-center"><LoaderCircle className="animate-spin text-[#d6a4ca]" size={32} /></div>;
  if (!stats) return <div className="mx-auto mt-24 max-w-md rounded-2xl border border-red-400/15 bg-red-400/5 p-8 text-center"><TriangleAlert className="mx-auto text-red-300" /><h1 className="mt-4 text-lg font-semibold">Dashboard unavailable</h1><p className="mt-2 text-sm text-white/45">{error}</p><button onClick={() => { setLoading(true); void loadStats(); }} className="mt-5 rounded-xl bg-white/10 px-4 py-2 text-sm hover:bg-white/15">Try again</button></div>;

  const maxClicks = Math.max(...stats.topProjects.map((project) => project.clicks), 1);
  const today = new Intl.DateTimeFormat("en-US", { weekday: "long", month: "long", day: "numeric" }).format(new Date());

  return (
    <div className="space-y-6 pb-10">
      <header className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
        <div><p className="text-xs font-medium uppercase tracking-[0.18em] text-[#d5a4c8]">Portfolio command center</p><h1 className="mt-2 text-3xl font-semibold tracking-tight">Welcome back, Alfred</h1><p className="mt-1 text-sm text-white/35">{today} · Live overview of your portfolio</p></div>
        <div className="flex items-center gap-2"><button onClick={() => void loadStats()} className="grid h-10 w-10 place-items-center rounded-xl border border-white/10 bg-white/[0.03] text-white/55 hover:bg-white/[0.07] hover:text-white" aria-label="Refresh dashboard"><RefreshCw size={17} /></button><Link href="/" target="_blank" className="flex h-10 items-center gap-2 rounded-xl border border-[#d4a3c7]/20 bg-[#c18cb4]/10 px-4 text-sm text-[#e8c7df] hover:bg-[#c18cb4]/15">View portfolio <ArrowUpRight size={16} /></Link></div>
      </header>

      {error && <div className="flex items-center justify-between rounded-xl border border-amber-300/15 bg-amber-300/5 px-4 py-3 text-sm text-amber-100/80"><span>{error}</span><button onClick={() => setError("")}><X size={16} /></button></div>}

      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <MetricCard label="Portfolio views" value={stats.analytics.totalViews} detail={`${number.format(stats.analytics.viewsThisWeek)} viewed in the last 7 days`} icon={Eye} />
        <MetricCard label="Project interactions" value={stats.analytics.totalClicks} detail={`${number.format(stats.analytics.clicksThisWeek)} clicks in the last 7 days`} icon={MousePointerClick} />
        <MetricCard label="Unread messages" value={stats.messages.unread} detail={`${number.format(stats.messages.total)} messages received overall`} icon={Mail} />
        <MetricCard label="Pending bookings" value={stats.bookings.pending} detail={`${number.format(stats.bookings.confirmed)} confirmed · ${number.format(stats.bookings.total)} total`} icon={CalendarClock} />
      </section>

      <section className="grid gap-4 xl:grid-cols-[1.55fr_.8fr]">
        <div className="rounded-2xl border border-white/[0.07] bg-[#111014] p-5 sm:p-6">
          <div className="flex items-start justify-between"><div><h2 className="font-semibold">Portfolio activity</h2><p className="mt-1 text-xs text-white/35">Page views across the last seven days</p></div><div className="flex items-center gap-2 text-xs text-white/40"><span className="h-2 w-2 rounded-full bg-[#d8a7cc]" /> Views</div></div>
          <ActivityChart trend={stats.analytics.trend} />
        </div>
        <div className="rounded-2xl border border-white/[0.07] bg-[#111014] p-5 sm:p-6">
          <div className="flex items-center justify-between"><div><h2 className="font-semibold">Top projects</h2><p className="mt-1 text-xs text-white/35">Ranked by interactions</p></div><Link href="/admin/projects" className="text-xs text-[#d7a6ca] hover:text-[#efd5e8]">Manage</Link></div>
          <div className="mt-6 space-y-5">{stats.topProjects.map((project, index) => <div key={project._id}><div className="mb-2 flex items-center gap-3"><span className="text-[10px] text-white/25">0{index + 1}</span><p className="min-w-0 flex-1 truncate text-sm text-white/75">{project.title}</p><span className="text-xs font-medium text-white/50">{project.clicks}</span></div><div className="ml-7 h-1 overflow-hidden rounded-full bg-white/[0.06]"><div className="h-full rounded-full bg-gradient-to-r from-[#805a78] to-[#d6a4ca]" style={{ width: `${Math.max((project.clicks / maxClicks) * 100, 3)}%` }} /></div></div>)}</div>
        </div>
      </section>

      <section className="grid gap-4 lg:grid-cols-3">
        <div className="rounded-2xl border border-white/[0.07] bg-[#111014] p-5 sm:p-6 lg:col-span-2">
          <div className="flex items-center justify-between"><div><h2 className="font-semibold">Recent activity</h2><p className="mt-1 text-xs text-white/35">Latest changes, visits and actions</p></div><BarChart3 size={18} className="text-white/25" /></div>
          <div className="mt-4 divide-y divide-white/[0.06]">{stats.recentActivity.length ? stats.recentActivity.slice(0, 7).map((activity) => <div key={activity._id} className="flex items-center gap-3 py-3.5"><span className={`h-2 w-2 shrink-0 rounded-full ${activity.type === "threat" ? "bg-red-400" : activity.type === "traffic" ? "bg-[#d5a4c8]" : "bg-emerald-400"}`} /><div className="min-w-0 flex-1"><p className="truncate text-sm text-white/75">{activity.action}</p><p className="truncate text-xs text-white/30">{activity.target}</p></div><span className="text-[11px] text-white/25">{timeAgo(activity.createdAt)}</span></div>) : <p className="py-8 text-center text-sm text-white/35">No recent activity</p>}</div>
        </div>

        <div className="space-y-4">
          <div className="rounded-2xl border border-white/[0.07] bg-[#111014] p-5">
            <div className="flex items-center justify-between"><div><p className="text-xs text-white/35">System status</p><p className="mt-2 flex items-center gap-2 font-medium"><span className={`h-2 w-2 rounded-full ${stats.system.healthy ? "bg-emerald-400" : "bg-red-400"}`} />{stats.system.status}</p></div><ShieldCheck className="text-emerald-300/70" /></div>
            <p className="mt-4 text-xs text-white/35">{stats.system.securityAlerts} security event{stats.system.securityAlerts === 1 ? "" : "s"} in the last 7 days</p>
            <button onClick={() => void runScan()} disabled={scanning} className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl border border-[#d5a4c8]/20 bg-[#b77ca8]/10 py-2.5 text-sm text-[#e7c5dd] hover:bg-[#b77ca8]/15 disabled:opacity-50">{scanning ? <LoaderCircle className="animate-spin" size={16} /> : <Sparkles size={16} />}{scanning ? "Scanning…" : "Run security scan"}</button>
          </div>
          <div className="rounded-2xl border border-white/[0.07] bg-[#111014] p-5"><h3 className="text-sm font-medium">Content snapshot</h3><div className="mt-4 grid grid-cols-2 gap-3"><div className="rounded-xl bg-white/[0.035] p-3"><FolderKanban size={16} className="text-[#d5a4c8]"/><p className="mt-3 text-xl font-semibold">{stats.projects.total}</p><p className="text-[11px] text-white/35">projects · +{stats.projects.thisWeek} this week</p></div><div className="rounded-xl bg-white/[0.035] p-3"><BookOpenText size={16} className="text-[#d5a4c8]"/><p className="mt-3 text-xl font-semibold">{stats.blog.published}</p><p className="text-[11px] text-white/35">published · {stats.blog.drafts} drafts</p></div></div><div className="mt-3 space-y-1"><Link href="/admin/projects" className="flex items-center justify-between rounded-lg px-2 py-2 text-xs text-white/45 hover:bg-white/[0.04] hover:text-white">Add or edit a project <ChevronRight size={14}/></Link><Link href="/admin/blog" className="flex items-center justify-between rounded-lg px-2 py-2 text-xs text-white/45 hover:bg-white/[0.04] hover:text-white">Manage blog content <ChevronRight size={14}/></Link></div></div>
        </div>
      </section>

      {scanReport && <div className="fixed inset-0 z-[70] grid place-items-center bg-black/75 p-4 backdrop-blur-sm"><div className="max-h-[85vh] w-full max-w-xl overflow-hidden rounded-2xl border border-white/10 bg-[#111014] shadow-2xl"><div className="flex items-center justify-between border-b border-white/[0.07] p-5"><div><h2 className="font-semibold">Security report</h2><p className="mt-1 text-xs text-white/40">Overall score {scanReport.score}/100</p></div><button onClick={() => setScanReport(null)} className="rounded-lg p-2 text-white/40 hover:bg-white/5 hover:text-white"><X size={19}/></button></div><div className="max-h-[60vh] space-y-2 overflow-y-auto p-5">{scanReport.results.map((result) => <div key={result.check} className="flex items-start gap-3 rounded-xl border border-white/[0.06] bg-white/[0.025] p-3">{result.status === "PASS" ? <CheckCircle2 size={17} className="mt-0.5 shrink-0 text-emerald-400"/> : <TriangleAlert size={17} className="mt-0.5 shrink-0 text-amber-400"/>}<div><p className="text-sm text-white/80">{result.check}</p><p className="mt-1 text-xs text-white/35">{result.message}</p></div><span className="ml-auto text-[10px] font-semibold text-white/35">{result.status}</span></div>)}</div><div className="border-t border-white/[0.07] p-4"><button onClick={() => setScanReport(null)} className="w-full rounded-xl bg-[#a76f99] py-2.5 text-sm font-medium hover:bg-[#b97daa]">Done</button></div></div></div>}
    </div>
  );
}

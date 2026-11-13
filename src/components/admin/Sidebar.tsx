"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useState } from "react";
import {
  BarChart3, BookOpenText, CalendarDays, FolderKanban, LayoutDashboard,
  LogOut, Mail, Share2, ShieldCheck, X,
} from "lucide-react";
import { handleSignOut } from "@/app/actions/auth";

const navigation = [
  { href: "/admin/dashboard", label: "Overview", icon: LayoutDashboard },
  { href: "/admin/projects", label: "Projects", icon: FolderKanban },
  { href: "/admin/blog", label: "Blog & Bot", icon: BookOpenText },
  { href: "/admin/posts", label: "Social Posts", icon: Share2 },
  { href: "/admin/bookings", label: "Bookings", icon: CalendarDays },
  { href: "/admin/messages", label: "Messages", icon: Mail },
  { href: "/admin/api-security", label: "API Security", icon: ShieldCheck },
];

interface AdminSidebarProps {
  open: boolean;
  onClose: () => void;
  user: { name?: string | null; email?: string | null };
}

export default function AdminSidebar({ open, onClose, user }: AdminSidebarProps) {
  const pathname = usePathname();
  const [unreadCount, setUnreadCount] = useState(0);

  const fetchUnread = useCallback(async () => {
    try {
      const response = await fetch("/api/admin/notifications/unread", { cache: "no-store" });
      if (!response.ok) return;
      const data: { success?: boolean; count?: number } = await response.json();
      if (data.success) setUnreadCount(data.count || 0);
    } catch (error) {
      console.error("Failed to fetch notifications", error);
    }
  }, []);

  useEffect(() => {
    void fetchUnread();
    const interval = window.setInterval(fetchUnread, 60_000);
    window.addEventListener("admin:notifications-changed", fetchUnread);
    return () => {
      window.clearInterval(interval);
      window.removeEventListener("admin:notifications-changed", fetchUnread);
    };
  }, [fetchUnread]);

  const initials = (user.name || "Admin").split(" ").map((part) => part[0]).join("").slice(0, 2).toUpperCase();

  return (
    <>
      {open && <button aria-label="Close navigation" onClick={onClose} className="fixed inset-0 z-40 bg-black/70 backdrop-blur-sm lg:hidden" />}
      <aside className={`fixed inset-y-0 left-0 z-50 flex w-[284px] flex-col border-r border-white/[0.07] bg-[#0b090d] px-4 py-5 transition-transform duration-300 lg:sticky lg:top-0 lg:h-screen lg:translate-x-0 ${open ? "translate-x-0" : "-translate-x-full"}`}>
        <div className="mb-7 flex items-center justify-between px-2">
          <Link href="/admin/dashboard" onClick={onClose} className="flex items-center gap-3">
            <span className="grid h-10 w-10 place-items-center rounded-xl border border-[#c89abe]/25 bg-[#c89abe]/10 text-[#e8c8df]">
              <BarChart3 size={20} />
            </span>
            <span><span className="block text-sm font-semibold tracking-wide text-white">XaidenLabs</span><span className="text-xs text-white/35">Portfolio control</span></span>
          </Link>
          <button onClick={onClose} className="rounded-lg p-2 text-white/50 hover:bg-white/5 hover:text-white lg:hidden" aria-label="Close menu"><X size={20} /></button>
        </div>

        <p className="mb-2 px-3 text-[10px] font-semibold uppercase tracking-[0.22em] text-white/25">Workspace</p>
        <nav className="flex-1 space-y-1">
          {navigation.map(({ href, label, icon: Icon }) => {
            const active = pathname === href;
            const badge = label === "Messages" ? unreadCount : 0;
            return (
              <Link key={href} href={href} onClick={onClose} className={`flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm transition-colors ${active ? "border border-[#d8a7cc]/20 bg-gradient-to-r from-[#a36896]/35 to-[#5f4059]/15 text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.04)]" : "border border-transparent text-white/50 hover:bg-white/[0.04] hover:text-white/85"}`}>
                <Icon size={18} strokeWidth={1.8} />
                <span className="font-medium">{label}</span>
                {badge > 0 && <span className="ml-auto min-w-5 rounded-full bg-[#d697c6] px-1.5 py-0.5 text-center text-[10px] font-bold text-[#1a1118]">{badge > 99 ? "99+" : badge}</span>}
              </Link>
            );
          })}
        </nav>

        <div className="rounded-2xl border border-white/[0.07] bg-white/[0.025] p-3">
          <div className="flex items-center gap-3">
            <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-gradient-to-br from-[#d2a2c7] to-[#76516f] text-xs font-bold text-[#160f15]">{initials}</span>
            <span className="min-w-0 flex-1"><span className="block truncate text-sm font-medium text-white/90">{user.name || "Administrator"}</span><span className="block truncate text-[11px] text-white/35">{user.email}</span></span>
          </div>
          <form action={handleSignOut} className="mt-3 border-t border-white/[0.06] pt-2">
            <button type="submit" className="flex w-full items-center gap-2 rounded-lg px-2 py-2 text-xs text-white/45 transition-colors hover:bg-red-500/10 hover:text-red-300"><LogOut size={15} /> Sign out</button>
          </form>
        </div>
      </aside>
    </>
  );
}

"use client";

import { Menu } from "lucide-react";
import { useState } from "react";
import AdminSidebar from "./Sidebar";

interface AdminShellProps {
  children: React.ReactNode;
  user: { name?: string | null; email?: string | null };
}

export default function AdminShell({ children, user }: AdminShellProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  return (
    <div className="min-h-screen bg-[#09080a] text-white lg:flex">
      <AdminSidebar open={menuOpen} onClose={() => setMenuOpen(false)} user={user} />
      <div className="min-w-0 flex-1">
        <div className="sticky top-0 z-30 flex h-16 items-center border-b border-white/[0.06] bg-[#09080a]/90 px-4 backdrop-blur-xl lg:hidden">
          <button onClick={() => setMenuOpen(true)} className="rounded-xl border border-white/10 bg-white/[0.04] p-2.5 text-white/70" aria-label="Open navigation"><Menu size={20} /></button>
          <span className="ml-3 text-sm font-semibold">XaidenLabs Admin</span>
        </div>
        <main className="mx-auto min-h-screen w-full max-w-[1600px] p-4 sm:p-6 xl:p-8">{children}</main>
      </div>
    </div>
  );
}

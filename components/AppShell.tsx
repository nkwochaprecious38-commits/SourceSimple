"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { LayoutDashboard, Inbox, Search, Building2, FileText, ShieldAlert, Receipt, BarChart3, CreditCard, Settings, Bell, Menu, X, LogOut, Shield } from "lucide-react";
import Logo from "./Logo";

const LINKS = [
  ["/app", "Dashboard", LayoutDashboard], ["/app/requests", "Intake", Inbox], ["/app/sourcing", "Sourcing", Search], ["/app/suppliers", "Suppliers", Building2],
  ["/app/contracts", "Contracts", FileText], ["/app/risk", "Risk", ShieldAlert], ["/app/invoices", "Invoices", Receipt], ["/app/reports", "Reports", BarChart3],
] as const;
const LINKS2 = [["/app/billing", "Billing", CreditCard], ["/app/settings", "Settings", Settings]] as const;

export default function AppShell({ children, email, name, planName, used, limit, unread, isAdmin }: { children: React.ReactNode; email: string; name: string; planName: string; used: number; limit: number; unread: number; isAdmin: boolean }) {
  const path = usePathname(); const [open, setOpen] = useState(false);
  const item = ([h, t, I]: readonly [string, string, any]) => {
    const active = h === "/app" ? path === "/app" : path.startsWith(h);
    return <Link key={h} href={h} onClick={() => setOpen(false)} className={`flex items-center gap-3 rounded px-3 py-2.5 text-[15px] transition ${active ? "bg-white/15 text-white" : "text-white/70 hover:bg-white/10 hover:text-white"}`}><I size={18} strokeWidth={1.6} />{t}</Link>;
  };
  const pct = Math.min(100, Math.round((used / Math.max(1, limit)) * 100));
  const side = (
    <div className="flex h-full flex-col bg-brand-deep p-4 text-white">
      <div className="px-2 pb-6 pt-2"><Logo light size={34} /></div>
      <nav className="flex-1 space-y-1 overflow-y-auto">{LINKS.map(item)}<div className="my-3 border-t border-white/10" />{LINKS2.map(item)}
        {isAdmin && item(["/app/admin", "Admin", Shield])}</nav>
      <Link href="/app/billing" className="mt-4 block rounded bg-white/10 p-3 text-[13px]"><div className="flex justify-between"><span>{planName}</span><span>{used}/{limit > 99999 ? "∞" : limit} AI</span></div><div className="mt-2 h-1.5 overflow-hidden rounded bg-white/15"><div className="h-full bg-accent" style={{ width: `${pct}%` }} /></div></Link>
    </div>
  );
  return (
    <div className="min-h-screen bg-[#f6f5f2] lg:grid lg:grid-cols-[250px_1fr]">
      <aside className="sticky top-0 hidden h-screen lg:block">{side}</aside>
      {open && <div className="fixed inset-0 z-50 lg:hidden"><div className="absolute inset-0 bg-black/50" onClick={() => setOpen(false)} /><div className="relative h-full w-[270px]">{side}</div></div>}
      <div className="min-w-0">
        <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-black/10 bg-white/90 px-4 backdrop-blur md:px-8">
          <button className="lg:hidden" aria-label="Open menu" onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
          <div className="hidden text-sm text-gray-500 lg:block">{name ? `Hello, ${name.split(" ")[0]}` : email}</div>
          <div className="flex items-center gap-3">
            <Link href="/app/notifications" aria-label="Notifications" className="relative grid h-10 w-10 place-items-center rounded-full hover:bg-black/5"><Bell size={19} />{unread > 0 && <span className="absolute right-1.5 top-1.5 grid h-4 min-w-4 place-items-center rounded-full bg-accent px-1 text-[10px] font-semibold text-white">{unread > 9 ? "9+" : unread}</span>}</Link>
            <span className="hidden text-sm text-gray-500 md:block">{email}</span>
            <form action="/auth/signout" method="post"><button className="btn-outline !px-3 !py-2 text-sm" title="Sign out"><LogOut size={15} /><span className="hidden sm:inline">Sign out</span></button></form>
          </div>
        </header>
        <div className="mx-auto max-w-[1200px] p-4 md:p-8">{children}</div>
      </div>
    </div>
  );
}

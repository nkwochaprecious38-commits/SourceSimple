"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { ChevronDown, Menu, X, ArrowRight } from "lucide-react";
import Logo from "./Logo";
import { NAV } from "@/lib/nav";

export default function Header({ signedIn }: { signedIn: boolean }) {
  const path = usePathname();
  const overlay = path === "/";
  const [open, setOpen] = useState(false);
  const [sub, setSub] = useState<string | null>(null);
  return (
    <div className="relative z-40">
      <Link href="/blog/five-procurement-workflows-agents-can-run" className="block truncate bg-brand px-4 py-2 text-center text-[13px] text-white hover:bg-brand-mid md:text-[14px]">
        Meet Scout: see what autonomous procurement looks like in practice →
      </Link>
      <header className={overlay ? "absolute inset-x-0 top-full z-40" : "relative z-40 bg-brand-deep"}>
        <div className="wrap flex h-[72px] items-center justify-between">
          <Logo light />
          <nav className="hidden items-center lg:flex" onMouseLeave={() => setSub(null)}>
            {NAV.map((n) => "items" in n ? (
              <div key={n.label} className="relative" onMouseEnter={() => setSub(n.label)}>
                <button className="nav-link" aria-expanded={sub === n.label}>{n.label}<ChevronDown size={15} className={`transition ${sub === n.label ? "rotate-180" : ""}`} /></button>
                {sub === n.label && (
                  <div className="absolute left-1/2 top-full z-50 w-[640px] -translate-x-1/2 pt-3">
                    <div className="rise grid grid-cols-[1fr_220px] gap-2 rounded-md bg-white p-3 text-ink shadow-2xl ring-1 ring-black/5">
                      <ul className="grid gap-0.5">
                        {n.items.map((i) => (
                          <li key={i.href}><Link href={i.href} onClick={() => setSub(null)} className="block rounded px-3 py-2.5 hover:bg-cream">
                            <span className="block text-[15px] font-medium">{i.t}</span><span className="block text-[13px] text-gray-500">{i.d}</span></Link></li>
                        ))}
                      </ul>
                      <div className="flex flex-col justify-between rounded bg-brand p-4 text-white">
                        <div><p className="serif text-[19px] leading-snug">{n.promo.t}</p><p className="mt-2 text-[13px] text-white/75">{n.promo.d}</p></div>
                        <Link href={n.promo.href} className="mt-4 inline-flex items-center gap-1 text-[14px] underline-offset-4 hover:underline">{n.promo.cta}<ArrowRight size={14} /></Link>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            ) : <Link key={n.label} href={n.href} className="nav-link">{n.label}</Link>)}
          </nav>
          <div className="hidden items-center gap-5 lg:flex">
            {signedIn ? <Link href="/app" className="btn-white">Open workspace</Link> : <>
              <Link href="/sign-in" className="text-[15px] text-white/85 hover:text-white">Sign in</Link>
              <Link href="/get-started" className="btn-white">Get started</Link></>}
          </div>
          <button className="text-white lg:hidden" aria-label="Menu" onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
        </div>
        {open && (
          <div className="absolute inset-x-0 top-full max-h-[80vh] overflow-auto bg-brand-deep pb-6 text-white lg:hidden">
            <div className="wrap divide-y divide-white/10">
              {NAV.map((n) => "items" in n ? (
                <div key={n.label}>
                  <button className="flex w-full items-center justify-between py-4 text-lg" onClick={() => setSub(sub === n.label ? null : n.label)}>{n.label}<ChevronDown size={18} className={sub === n.label ? "rotate-180" : ""} /></button>
                  {sub === n.label && <ul className="pb-3">{n.items.map((i) => <li key={i.href}><Link onClick={() => setOpen(false)} href={i.href} className="block py-2.5 pl-3 text-white/80">{i.t}</Link></li>)}</ul>}
                </div>
              ) : <Link key={n.label} href={n.href} onClick={() => setOpen(false)} className="block py-4 text-lg">{n.label}</Link>)}
              <div className="flex gap-3 pt-5">
                {signedIn ? <Link href="/app" onClick={() => setOpen(false)} className="btn-white flex-1">Open workspace</Link> : <>
                  <Link href="/sign-in" onClick={() => setOpen(false)} className="btn flex-1 border border-white/30">Sign in</Link>
                  <Link href="/get-started" onClick={() => setOpen(false)} className="btn-white flex-1">Get started</Link></>}
              </div>
            </div>
          </div>
        )}
      </header>
    </div>
  );
}

"use client";
import { useEffect, useState } from "react";
import { Check } from "lucide-react";
import { PLANS, PAID, planLink, type PlanId } from "@/lib/plans";
export default function PlanCards({ userId, email, current, highlight }: { userId: string; email: string; current: PlanId; highlight?: string }) {
  const [clicked, setClicked] = useState<string | null>(null);
  useEffect(() => { if (clicked) { const t = setTimeout(() => setClicked(null), 60000); return () => clearTimeout(t); } }, [clicked]);
  return (<>
    <div className="grid gap-5 lg:grid-cols-3">{PAID.map((id) => { const p = PLANS[id]; const cur = current === id;
      return <div key={id} className={`flex flex-col rounded-md bg-white p-6 ring-1 ${highlight === id ? "ring-2 ring-accent" : p.featured ? "ring-2 ring-brand" : "ring-black/5"}`}>
        <div className="flex items-center justify-between"><h3 className="serif text-2xl">{p.name}</h3>{cur && <span className="chip">Current plan</span>}</div><p className="mt-1 text-sm text-gray-500">{p.tagline}</p><p className="mt-5"><span className="serif text-5xl">${p.price}</span><span className="text-gray-500">/mo</span></p>
        <ul className="my-6 space-y-2 text-sm">{p.features.slice(0, 4).map((f) => <li key={f} className="flex gap-2"><Check size={16} className="mt-0.5 shrink-0 text-brand" />{f}</li>)}</ul>
        <a href={planLink(id, userId, email)} target="_blank" rel="noopener" onClick={() => setClicked(id)} className={`${cur ? "btn-outline" : "btn-brand"} mt-auto`}>{cur ? "Renew / pay again" : `Upgrade to ${p.name}`}</a></div>; })}</div>
    {clicked && <p role="status" className="mt-5 rounded bg-amber-50 p-4 text-sm text-amber-900">After you pay, your plan activates once Stripe confirms the payment (usually within a minute). Returning from the checkout page does not unlock it by itself. Refresh this page to see the change.</p>}
  </>);
}

"use client";
import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";
import { supabaseBrowser } from "@/lib/supabase/client";

export function NewEventForm() {
  const router = useRouter(); const sp = useSearchParams(); const [busy, setBusy] = useState(false); const [err, setErr] = useState("");
  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault(); setBusy(true); setErr(""); const f = Object.fromEntries(new FormData(e.currentTarget)) as Record<string, string>;
    const { data, error } = await supabaseBrowser().from("ss_sourcing_events").insert({ title: f.title, category: f.category || null, description: f.description, budget: Number(f.budget) || 0, due_date: f.due_date || null }).select("id").single();
    if (error) { setErr(error.message); setBusy(false); } else router.push(`/app/sourcing/${data.id}`);
  }
  return <form onSubmit={submit} className="grid max-w-3xl gap-4 rounded-md bg-white p-6 ring-1 ring-black/5 md:grid-cols-2">
    <div className="md:col-span-2"><label className="label">What are you buying? *</label><input required name="title" defaultValue={sp.get("title") || ""} className="input" /></div>
    <div><label className="label">Category</label><input name="category" defaultValue={sp.get("category") || ""} className="input" /></div><div><label className="label">Budget (USD)</label><input type="number" min="0" name="budget" defaultValue={sp.get("budget") || ""} className="input" /></div>
    <div className="md:col-span-2"><label className="label">Requirements and context</label><textarea name="description" rows={5} defaultValue={sp.get("description") || ""} className="input" placeholder="Scope, volumes, locations, must-haves, timeline. The more detail, the better the AI questionnaire." /></div>
    <div><label className="label">Submissions due</label><input type="date" name="due_date" className="input" /></div>
    <div className="flex items-end gap-4">{err && <p role="alert" className="text-sm text-red-700">{err}</p>}<button disabled={busy} className="btn-brand disabled:opacity-60">{busy ? "Creating…" : "Create event"}</button></div></form>;
}
export function BidForm({ eventId, suppliers }: { eventId: string; suppliers: { id: string; name: string }[] }) {
  const router = useRouter(); const [busy, setBusy] = useState(false); const [err, setErr] = useState("");
  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault(); setBusy(true); setErr(""); const form = e.currentTarget; const f = Object.fromEntries(new FormData(form)) as Record<string, string>;
    const sup = suppliers.find((s) => s.id === f.supplier_id);
    const { error } = await supabaseBrowser().from("ss_bids").insert({ event_id: eventId, supplier_id: sup?.id ?? null, supplier_name: sup?.name || f.supplier_name, price: Number(f.price) || 0, response_text: f.response_text });
    if (error) setErr(error.message); else { form.reset(); router.refresh(); } setBusy(false);
  }
  return <form onSubmit={submit} className="grid gap-4 md:grid-cols-3">
    <div><label className="label">Supplier</label><select name="supplier_id" className="input"><option value="">Other (type name)</option>{suppliers.map((s) => <option key={s.id} value={s.id}>{s.name}</option>)}</select></div>
    <div><label className="label">Name (if not listed)</label><input name="supplier_name" className="input" /></div><div><label className="label">Total price (USD) *</label><input required type="number" min="0" step="0.01" name="price" className="input" /></div>
    <div className="md:col-span-3"><label className="label">Supplier response (paste their proposal text)</label><textarea name="response_text" rows={5} className="input" /></div>
    <div className="md:col-span-3 flex items-center gap-4"><button disabled={busy} className="btn-brand disabled:opacity-60">{busy ? "Saving…" : "Add bid"}</button>{err && <span role="alert" className="text-sm text-red-700">{err}</span>}</div></form>;
}
export function AwardButton({ eventId, bidId, name }: { eventId: string; bidId: string; name: string }) {
  const router = useRouter();
  return <button className="btn-outline !py-1.5 text-[13px]" onClick={async () => { if (!confirm(`Award this event to ${name}?`)) return; const sb = supabaseBrowser(); await sb.from("ss_sourcing_events").update({ status: "awarded" }).eq("id", eventId); await sb.from("ss_notifications").insert({ title: `Awarded: ${name}`, body: "Sourcing event marked as awarded.", href: `/app/sourcing/${eventId}` }); router.refresh(); }}>Award</button>;
}

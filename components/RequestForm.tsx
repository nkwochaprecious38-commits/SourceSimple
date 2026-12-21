"use client";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { supabaseBrowser } from "@/lib/supabase/client";
export default function RequestForm() {
  const router = useRouter(); const [busy, setBusy] = useState(false); const [err, setErr] = useState("");
  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault(); setBusy(true); setErr(""); const form = e.currentTarget; const f = Object.fromEntries(new FormData(form)) as Record<string, string>;
    const { error } = await supabaseBrowser().from("ss_requests").insert({ title: f.title, description: f.description, category: f.category || null, estimated_spend: Number(f.estimated_spend) || 0, requester: f.requester });
    if (error) setErr(error.message); else { form.reset(); router.refresh(); } setBusy(false);
  }
  return <form onSubmit={submit} className="mb-8 grid gap-4 rounded-md bg-white p-5 ring-1 ring-black/5 md:grid-cols-2 md:p-6">
    <div className="md:col-span-2"><label className="label">What do you need? *</label><input required name="title" className="input" placeholder="e.g. 50 office chairs for the Denver office" /></div>
    <div className="md:col-span-2"><label className="label">Details</label><textarea name="description" rows={3} className="input" placeholder="Why is it needed, by when, any requirements or preferred suppliers?" /></div>
    <div><label className="label">Estimated spend (USD)</label><input type="number" min="0" name="estimated_spend" className="input" /></div><div><label className="label">Requested by</label><input name="requester" className="input" /></div>
    <div><label className="label">Category (optional)</label><input name="category" className="input" /></div>
    <div className="flex items-end">{err && <p role="alert" className="mr-4 text-sm text-red-700">{err}</p>}<button disabled={busy} className="btn-brand disabled:opacity-60">{busy ? "Submitting…" : "Submit request"}</button></div></form>;
}

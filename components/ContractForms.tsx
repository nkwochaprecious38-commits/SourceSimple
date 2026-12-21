"use client";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { supabaseBrowser } from "@/lib/supabase/client";

export function UploadContract({ suppliers, userId }: { suppliers: { id: string; name: string }[]; userId: string }) {
  const router = useRouter(); const [busy, setBusy] = useState(false); const [err, setErr] = useState("");
  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault(); setErr(""); const form = e.currentTarget; const fd = new FormData(form); const file = fd.get("file") as File | null; const text = String(fd.get("contract_text") || "").trim();
    if (!(file && file.size) && !text) { setErr("Attach a PDF or text file, or paste the contract text."); return; }
    if (file && file.size > 10 * 1024 * 1024) { setErr("File must be under 10 MB."); return; }
    if (file && file.size && !/\.(pdf|txt|md)$/i.test(file.name)) { setErr("Supported files: PDF, TXT, MD."); return; }
    setBusy(true); const sb = supabaseBrowser(); let file_path: string | null = null, file_mime: string | null = null;
    if (file && file.size) {
      file_path = `${userId}/${crypto.randomUUID()}-${file.name.replace(/[^\w.\-]+/g, "_")}`; file_mime = file.type || (file.name.endsWith(".pdf") ? "application/pdf" : "text/plain");
      const { error } = await sb.storage.from("ss-contracts").upload(file_path, file, { contentType: file_mime });
      if (error) { setErr(error.message.includes("not found") ? "Storage bucket missing. Run supabase/schema.sql." : error.message); setBusy(false); return; }
    }
    const { data, error } = await sb.from("ss_contracts").insert({ title: fd.get("title"), supplier_id: fd.get("supplier_id") || null, value: Number(fd.get("value")) || 0, start_date: fd.get("start_date") || null, end_date: fd.get("end_date") || null, auto_renew: fd.get("auto_renew") === "on", file_path, file_mime, contract_text: file_path ? null : text }).select("id").single();
    if (error) { setErr(error.message); setBusy(false); return; }
    const end = fd.get("end_date") as string; if (end) { const days = (new Date(end).getTime() - Date.now()) / 864e5; if (days >= 0 && days <= 60) await sb.from("ss_notifications").insert({ title: `"${fd.get("title")}" ends in ${Math.ceil(days)} days`, body: "Review renewal options.", href: `/app/contracts/${data.id}` }); }
    router.push(`/app/contracts/${data.id}`);
  }
  return <form onSubmit={submit} className="mb-8 grid gap-4 rounded-md bg-white p-5 ring-1 ring-black/5 md:grid-cols-3 md:p-6">
    <div className="md:col-span-2"><label className="label">Contract title *</label><input required name="title" className="input" placeholder="e.g. Acme MSA 2026" /></div>
    <div><label className="label">Supplier</label><select name="supplier_id" className="input"><option value="">None</option>{suppliers.map((s) => <option key={s.id} value={s.id}>{s.name}</option>)}</select></div>
    <div><label className="label">Value (USD)</label><input type="number" min="0" name="value" className="input" /></div><div><label className="label">Start date</label><input type="date" name="start_date" className="input" /></div><div><label className="label">End date</label><input type="date" name="end_date" className="input" /></div>
    <div><label className="label">File (PDF, TXT)</label><input type="file" name="file" accept=".pdf,.txt,.md,application/pdf,text/plain" className="input !p-2" /></div>
    <div className="md:col-span-2"><label className="label">…or paste contract text</label><textarea name="contract_text" rows={3} className="input" /></div>
    <div className="flex items-center gap-2 md:col-span-3"><input type="checkbox" name="auto_renew" id="ar" /><label htmlFor="ar" className="text-sm">Auto-renews</label></div>
    <div className="flex items-center gap-4 md:col-span-3"><button disabled={busy} className="btn-brand disabled:opacity-60">{busy ? "Uploading…" : "Save contract"}</button>{err && <span role="alert" className="text-sm text-red-700">{err}</span>}</div></form>;
}
export function AskForm({ contractId }: { contractId: string }) {
  const router = useRouter(); const [busy, setBusy] = useState(false); const [err, setErr] = useState("");
  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault(); setBusy(true); setErr(""); const form = e.currentTarget; const q = String(new FormData(form).get("q"));
    const r = await fetch("/api/ai/contract_ask", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ contractId, question: q }) }); const j = await r.json();
    if (!r.ok) setErr(j.error); else { form.reset(); router.refresh(); } setBusy(false);
  }
  return <form onSubmit={submit} className="flex flex-col gap-3 sm:flex-row"><input required name="q" minLength={3} className="input" placeholder="e.g. What are the payment terms? Can we terminate for convenience?" /><button disabled={busy} className="btn-brand whitespace-nowrap disabled:opacity-60">{busy ? "Reading…" : "Ask"}</button>{err && <span role="alert" className="self-center text-sm text-red-700">{err}</span>}</form>;
}

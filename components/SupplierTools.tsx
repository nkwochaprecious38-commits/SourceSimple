"use client";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Upload, Plus } from "lucide-react";

function parseCsv(text: string) {
  const rows: string[][] = []; let cur: string[] = [], f = "", q = false;
  for (let i = 0; i < text.length; i++) { const ch = text[i];
    if (q) { if (ch === '"' && text[i + 1] === '"') { f += '"'; i++; } else if (ch === '"') q = false; else f += ch; }
    else if (ch === '"') q = true; else if (ch === ",") { cur.push(f); f = ""; } else if (ch === "\n" || ch === "\r") { if (ch === "\r" && text[i + 1] === "\n") i++; cur.push(f); f = ""; if (cur.some((x) => x.trim())) rows.push(cur); cur = []; } else f += ch; }
  cur.push(f); if (cur.some((x) => x.trim())) rows.push(cur); return rows;
}
export default function SupplierTools() {
  const router = useRouter(); const [open, setOpen] = useState(false); const [msg, setMsg] = useState(""); const [err, setErr] = useState(""); const [busy, setBusy] = useState(false);
  async function post(rows: any[]) {
    setBusy(true); setErr(""); setMsg("");
    const r = await fetch("/api/suppliers", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ rows }) }); const j = await r.json();
    if (!r.ok) setErr(j.error); else { setMsg(`Added ${j.added} supplier${j.added === 1 ? "" : "s"}${j.skipped ? `; ${j.skipped} skipped because of your plan limit` : ""}.`); setOpen(false); router.refresh(); }
    setBusy(false);
  }
  async function add(e: React.FormEvent<HTMLFormElement>) { e.preventDefault(); const f = Object.fromEntries(new FormData(e.currentTarget)); await post([f]); }
  async function csv(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0]; if (!file) return; const rows = parseCsv(await file.text()); const head = rows[0].map((h) => h.trim().toLowerCase().replace(/\s+/g, "_"));
    if (!head.includes("name")) { setErr('CSV needs a header row with at least a "name" column.'); return; }
    const allowed = ["name", "category", "contact_email", "website", "country", "annual_spend", "status", "notes"];
    const out = rows.slice(1).map((r) => Object.fromEntries(head.map((h, i) => [h, r[i]?.trim()]).filter(([h, v]) => allowed.includes(h as string) && v !== "" && v != null)));
    if (!out.length) { setErr("No data rows found."); return; } await post(out); e.target.value = "";
  }
  return (<div className="mb-6">
    <div className="flex flex-wrap gap-3"><button className="btn-brand" onClick={() => setOpen(!open)}><Plus size={16} />Add supplier</button>
      <label className="btn-outline cursor-pointer"><Upload size={16} />Import CSV<input type="file" accept=".csv,text/csv" className="hidden" onChange={csv} /></label>
      <a href="/app/suppliers/export" className="btn-outline">Export CSV</a></div>
    {msg && <p role="status" className="mt-3 text-sm text-brand">{msg}</p>}{err && <p role="alert" className="mt-3 text-sm text-red-700">{err}</p>}
    {open && <form onSubmit={add} className="mt-4 grid gap-4 rounded-md bg-white p-5 ring-1 ring-black/5 sm:grid-cols-2 lg:grid-cols-3">
      <div><label className="label">Name *</label><input required name="name" className="input" /></div><div><label className="label">Category</label><input name="category" className="input" placeholder="e.g. IT services" /></div>
      <div><label className="label">Contact email</label><input type="email" name="contact_email" className="input" /></div><div><label className="label">Website</label><input name="website" className="input" /></div>
      <div><label className="label">Country</label><input name="country" className="input" /></div><div><label className="label">Annual spend (USD)</label><input type="number" min="0" name="annual_spend" className="input" /></div>
      <div><label className="label">Status</label><select name="status" className="input"><option value="active">Active</option><option value="onboarding">Onboarding</option><option value="on_hold">On hold</option><option value="offboarded">Offboarded</option></select></div>
      <div className="sm:col-span-2"><label className="label">Notes (used by risk assessment)</label><input name="notes" className="input" /></div>
      <div className="sm:col-span-2 lg:col-span-3"><button disabled={busy} className="btn-brand disabled:opacity-60">{busy ? "Saving…" : "Save supplier"}</button></div></form>}
    <p className="mt-3 text-[12px] text-gray-500">CSV columns: name, category, contact_email, website, country, annual_spend, status, notes.</p>
  </div>);
}

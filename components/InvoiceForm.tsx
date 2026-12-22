"use client";
import { useRouter } from "next/navigation";
import { useState } from "react";
export default function InvoiceForm({ suppliers }: { suppliers: { id: string; name: string }[] }) {
  const router = useRouter(); const [busy, setBusy] = useState(false); const [err, setErr] = useState(""); const [res, setRes] = useState<any>(null);
  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault(); setBusy(true); setErr(""); setRes(null); const form = e.currentTarget; const f = Object.fromEntries(new FormData(form)) as Record<string, any>;
    const sup = suppliers.find((s) => s.id === f.supplier_id);
    const body = { supplier_id: sup?.id ?? null, supplier_name: sup?.name || String(f.supplier_name || "").trim(), invoice_number: f.invoice_number, po_number: f.po_number || null, invoice_amount: f.invoice_amount, po_amount: f.po_amount === "" ? null : f.po_amount, received_amount: f.received_amount === "" ? null : f.received_amount, invoice_date: f.invoice_date || null, due_date: f.due_date || null };
    const r = await fetch("/api/invoices", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) }); const j = await r.json();
    if (!r.ok) setErr(j.error); else { setRes(j.match); form.reset(); router.refresh(); } setBusy(false);
  }
  return <form onSubmit={submit} className="mb-8 grid gap-4 rounded-md bg-white p-5 ring-1 ring-black/5 sm:grid-cols-2 lg:grid-cols-4 md:p-6">
    <div><label className="label">Supplier</label><select name="supplier_id" className="input"><option value="">Other (type below)</option>{suppliers.map((s) => <option key={s.id} value={s.id}>{s.name}</option>)}</select></div>
    <div><label className="label">Supplier name (if not listed)</label><input name="supplier_name" className="input" /></div>
    <div><label className="label">Invoice number *</label><input required name="invoice_number" className="input" /></div><div><label className="label">PO number</label><input name="po_number" className="input" /></div>
    <div><label className="label">Invoice amount *</label><input required type="number" step="0.01" min="0.01" name="invoice_amount" className="input" /></div>
    <div><label className="label">PO amount</label><input type="number" step="0.01" min="0" name="po_amount" className="input" /></div>
    <div><label className="label">Received value</label><input type="number" step="0.01" min="0" name="received_amount" className="input" /></div>
    <div><label className="label">Due date</label><input type="date" name="due_date" className="input" /></div>
    <div className="sm:col-span-2 lg:col-span-4 flex flex-wrap items-center gap-4"><button disabled={busy} className="btn-brand disabled:opacity-60">{busy ? "Matching…" : "Add & match invoice"}</button>
      {err && <p role="alert" className="text-sm text-red-700">{err}</p>}{res && <p role="status" className={`text-sm ${res.status === "matched" ? "text-green-800" : "text-amber-800"}`}>{res.verdict}</p>}</div></form>;
}

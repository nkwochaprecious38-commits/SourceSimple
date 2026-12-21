"use client";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Loader2, Sparkles, Trash2 } from "lucide-react";
import { supabaseBrowser } from "@/lib/supabase/client";

export function AiButton({ action, body, label, busyLabel = "Working…", className = "btn-brand !py-2 text-sm", onDone }: { action: string; body: object; label: string; busyLabel?: string; className?: string; onDone?: (r: any) => void }) {
  const router = useRouter(); const [busy, setBusy] = useState(false); const [err, setErr] = useState("");
  async function go() {
    setBusy(true); setErr("");
    try {
      const r = await fetch(`/api/ai/${action}`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
      const j = await r.json(); if (!r.ok) throw new Error(j.error || "Request failed");
      onDone?.(j); router.refresh();
    } catch (e: any) { setErr(e.message); }
    setBusy(false);
  }
  return <span className="inline-flex flex-col items-start gap-1"><button onClick={go} disabled={busy} className={`${className} disabled:opacity-60`}>{busy ? <Loader2 size={15} className="animate-spin" /> : <Sparkles size={15} />}{busy ? busyLabel : label}</button>{err && <span role="alert" className="max-w-xs text-[12px] text-red-700">{err}</span>}</span>;
}
export function DeleteButton({ table, id, confirm = "Delete this record?", after }: { table: string; id: string; confirm?: string; after?: string }) {
  const router = useRouter(); const [busy, setBusy] = useState(false);
  return <button aria-label="Delete" title="Delete" disabled={busy} className="rounded p-1.5 text-gray-400 hover:bg-red-50 hover:text-red-700" onClick={async () => {
    if (!window.confirm(confirm)) return; setBusy(true);
    await supabaseBrowser().from(table).delete().eq("id", id); if (after) router.push(after); else router.refresh(); setBusy(false);
  }}><Trash2 size={16} /></button>;
}
export function StatusSelect({ table, id, value, options }: { table: string; id: string; value: string; options: string[] }) {
  const router = useRouter();
  return <select className="rounded border border-black/15 bg-white px-2 py-1 text-[13px] capitalize" defaultValue={value} onChange={async (e) => { await supabaseBrowser().from(table).update({ status: e.target.value }).eq("id", id); router.refresh(); }}>{options.map((o) => <option key={o} value={o}>{o.replace("_", " ")}</option>)}</select>;
}
export function MarkReadButton() {
  const router = useRouter();
  return <button className="btn-outline !py-2 text-sm" onClick={async () => { await supabaseBrowser().from("ss_notifications").update({ read: true }).eq("read", false); router.refresh(); }}>Mark all as read</button>;
}

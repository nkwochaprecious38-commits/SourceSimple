"use client";
import { useState } from "react";
export default function AdminForm() {
  const [msg, setMsg] = useState(""); const [err, setErr] = useState("");
  async function go(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault(); setMsg(""); setErr(""); const f = Object.fromEntries(new FormData(e.currentTarget));
    const r = await fetch("/api/admin/plan", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(f) }); const j = await r.json(); r.ok ? setMsg(j.message) : setErr(j.error);
  }
  return <form onSubmit={go} className="grid max-w-xl gap-4 rounded-md bg-white p-6 ring-1 ring-black/5"><div><label className="label">User email</label><input required type="email" name="email" className="input" /></div>
    <div><label className="label">Plan</label><select name="plan" className="input"><option value="starter">Starter ($47)</option><option value="professional">Professional ($57)</option><option value="business">Business ($97)</option><option value="trial">Revert to free trial</option></select></div>
    <button className="btn-brand w-fit">Set plan</button>{msg && <p className="text-sm text-brand">{msg}</p>}{err && <p className="text-sm text-red-700">{err}</p>}</form>;
}

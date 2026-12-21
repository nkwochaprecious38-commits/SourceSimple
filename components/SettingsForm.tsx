"use client";
import { useState } from "react";
import { supabaseBrowser } from "@/lib/supabase/client";
export default function SettingsForm({ id, email, name, company, title }: { id: string; email: string; name: string; company: string; title: string }) {
  const [msg, setMsg] = useState(""); const [err, setErr] = useState(""); const [pw, setPw] = useState("");
  async function save(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault(); setMsg(""); setErr(""); const f = Object.fromEntries(new FormData(e.currentTarget)) as Record<string, string>;
    const { error } = await supabaseBrowser().from("ss_profiles").upsert({ id, email, full_name: f.name, company: f.company, job_title: f.title }); if (error) setErr(error.message); else setMsg("Profile saved.");
  }
  async function changePw(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault(); setMsg(""); setErr(""); if (pw.length < 8) { setErr("Password must be at least 8 characters."); return; }
    const { error } = await supabaseBrowser().auth.updateUser({ password: pw }); if (error) setErr(error.message); else { setMsg("Password updated."); setPw(""); }
  }
  return (<div className="grid gap-6 lg:grid-cols-2">
    <form onSubmit={save} className="space-y-4 rounded-md bg-white p-6 ring-1 ring-black/5"><h2 className="serif text-2xl">Profile</h2>
      <div><label className="label">Email</label><input disabled value={email} className="input bg-black/5" /></div><div><label className="label">Full name</label><input name="name" defaultValue={name} className="input" /></div><div><label className="label">Company</label><input name="company" defaultValue={company} className="input" /></div><div><label className="label">Job title</label><input name="title" defaultValue={title} className="input" /></div><button className="btn-brand">Save profile</button></form>
    <form onSubmit={changePw} className="space-y-4 self-start rounded-md bg-white p-6 ring-1 ring-black/5"><h2 className="serif text-2xl">Password</h2><div><label className="label">New password</label><input type="password" minLength={8} value={pw} onChange={(e) => setPw(e.target.value)} autoComplete="new-password" className="input" /></div><button className="btn-dark">Update password</button></form>
    {msg && <p role="status" className="text-sm text-brand lg:col-span-2">{msg}</p>}{err && <p role="alert" className="text-sm text-red-700 lg:col-span-2">{err}</p>}</div>);
}

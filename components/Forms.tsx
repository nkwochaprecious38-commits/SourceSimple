"use client";
import { useState } from "react";
import { supabaseBrowser } from "@/lib/supabase/client";

export function ContactForm() {
  const [state, setState] = useState<"idle" | "busy" | "ok" | "err">("idle"); const [msg, setMsg] = useState("");
  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault(); setState("busy");
    const f = Object.fromEntries(new FormData(e.currentTarget)) as Record<string, string>;
    const { error } = await supabaseBrowser().from("ss_contact_messages").insert({ name: f.name, email: f.email, company: f.company, topic: f.topic, message: f.message });
    if (error) { setState("err"); setMsg(error.message.includes("ss_contact_messages") ? "The database has not been set up yet (run supabase/schema.sql)." : error.message); } else { setState("ok"); (e.target as HTMLFormElement).reset(); }
  }
  if (state === "ok") return <div className="rounded border border-brand/20 bg-brand-tint p-6"><p className="serif text-2xl">Thank you, message received.</p><p className="mt-2 text-gray-600">We will reply to the email you provided.</p></div>;
  return (
    <form onSubmit={submit} className="grid gap-4">
      <div className="grid gap-4 sm:grid-cols-2"><div><label className="label">Full name</label><input required name="name" className="input" /></div><div><label className="label">Work email</label><input required type="email" name="email" className="input" /></div></div>
      <div className="grid gap-4 sm:grid-cols-2"><div><label className="label">Company</label><input name="company" className="input" /></div>
        <div><label className="label">Topic</label><select name="topic" className="input"><option>General question</option><option>Billing</option><option>Integration request</option><option>Partnership</option><option>Support</option></select></div></div>
      <div><label className="label">How can we help?</label><textarea required name="message" rows={5} className="input" /></div>
      {state === "err" && <p className="text-sm text-red-700">{msg}</p>}
      <button disabled={state === "busy"} className="btn-brand w-fit disabled:opacity-60">{state === "busy" ? "Sending…" : "Send message"}</button>
    </form>
  );
}
export function Subscribe({ kind = "newsletter", dark = false }: { kind?: string; dark?: boolean }) {
  const [s, setS] = useState<"idle" | "ok" | "err">("idle");
  async function go(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault(); const email = String(new FormData(e.currentTarget).get("email"));
    const { error } = await supabaseBrowser().from("ss_leads").insert({ email, kind }); setS(error ? "err" : "ok");
  }
  if (s === "ok") return <p className="text-brand">You are on the list. Thank you.</p>;
  return <form onSubmit={go} className="flex max-w-md flex-col gap-3 sm:flex-row"><input required type="email" name="email" placeholder="you@company.com" className={`input ${dark ? "" : ""}`} /><button className="btn-brand whitespace-nowrap">Notify me</button>{s === "err" && <span className="text-sm text-red-700">Could not save, try again.</span>}</form>;
}

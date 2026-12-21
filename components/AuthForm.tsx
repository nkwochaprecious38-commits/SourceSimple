"use client";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";
import { supabaseBrowser } from "@/lib/supabase/client";

type Mode = "signin" | "signup" | "forgot" | "reset";
export default function AuthForm({ mode }: { mode: Mode }) {
  const router = useRouter(); const sp = useSearchParams();
  const [busy, setBusy] = useState(false); const [err, setErr] = useState(""); const [info, setInfo] = useState("");
  const origin = typeof window !== "undefined" ? window.location.origin : "";
  const next = sp.get("next") || (sp.get("plan") ? `/app/billing?plan=${sp.get("plan")}` : "/app");

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault(); setErr(""); setInfo(""); setBusy(true);
    const f = Object.fromEntries(new FormData(e.currentTarget)) as Record<string, string>;
    const sb = supabaseBrowser();
    try {
      if (mode === "signin") {
        const { error } = await sb.auth.signInWithPassword({ email: f.email, password: f.password });
        if (error) throw error;
        router.replace(next); router.refresh();
      } else if (mode === "signup") {
        if (f.password.length < 8) throw new Error("Password must be at least 8 characters.");
        const { data, error } = await sb.auth.signUp({ email: f.email, password: f.password, options: { data: { full_name: f.name, company: f.company }, emailRedirectTo: `${origin}/auth/callback?next=${encodeURIComponent(next)}` } });
        if (error) throw error;
        if (data.session) { router.replace(next); router.refresh(); }
        else if (data.user && data.user.identities?.length === 0) throw new Error("An account with this email already exists. Try signing in.");
        else setInfo("Check your inbox. We sent a confirmation link to finish creating your account.");
      } else if (mode === "forgot") {
        const { error } = await sb.auth.resetPasswordForEmail(f.email, { redirectTo: `${origin}/auth/callback?next=/reset-password` });
        if (error) throw error;
        setInfo("If an account exists for that email, a reset link is on its way.");
      } else {
        if (f.password.length < 8) throw new Error("Password must be at least 8 characters.");
        const { error } = await sb.auth.updateUser({ password: f.password });
        if (error) throw error;
        setInfo("Password updated. Redirecting…"); setTimeout(() => { router.replace("/app"); router.refresh(); }, 900);
      }
    } catch (x: any) { setErr(x?.message || "Something went wrong. Please try again."); }
    setBusy(false);
  }
  const T = { signin: ["Sign in", "Welcome back to your workspace."], signup: ["Get started", "Create your SourceSimple workspace. No card needed."], forgot: ["Reset your password", "We will email you a link to choose a new one."], reset: ["Choose a new password", "Enter a new password for your account."] }[mode];
  return (
    <div>
      <h1 className="serif text-4xl">{T[0]}</h1><p className="mt-3 text-gray-500">{T[1]}</p>
      {sp.get("error") && <p className="mt-4 rounded bg-red-50 p-3 text-sm text-red-800">{sp.get("error")}</p>}
      <form onSubmit={submit} className="mt-8 grid gap-4">
        {mode === "signup" && <><div><label className="label">Full name</label><input name="name" required autoComplete="name" className="input" /></div><div><label className="label">Company</label><input name="company" autoComplete="organization" className="input" /></div></>}
        {mode !== "reset" && <div><label className="label">Work email</label><input name="email" type="email" required autoComplete="email" className="input" /></div>}
        {mode !== "forgot" && <div><div className="flex justify-between"><label className="label">{mode === "reset" ? "New password" : "Password"}</label>{mode === "signin" && <Link href="/forgot-password" className="text-[13px] text-brand hover:underline">Forgot password?</Link>}</div><input name="password" type="password" required minLength={mode === "signin" ? undefined : 8} autoComplete={mode === "signin" ? "current-password" : "new-password"} className="input" /></div>}
        {err && <p role="alert" className="rounded bg-red-50 p-3 text-sm text-red-800">{err}</p>}
        {info && <p role="status" className="rounded bg-brand-tint p-3 text-sm text-brand">{info}</p>}
        <button disabled={busy} className="btn-brand btn-lg disabled:opacity-60">{busy ? "Please wait…" : T[0]}</button>
      </form>
      <p className="mt-8 text-sm text-gray-500">
        {mode === "signin" && <>New here? <Link href="/get-started" className="text-brand underline">Get started</Link></>}
        {mode === "signup" && <>Already have an account? <Link href="/sign-in" className="text-brand underline">Sign in</Link></>}
        {(mode === "forgot" || mode === "reset") && <Link href="/sign-in" className="text-brand underline">Back to sign in</Link>}
      </p>
    </div>
  );
}

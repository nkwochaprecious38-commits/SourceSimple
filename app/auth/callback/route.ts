import { NextResponse, type NextRequest } from "next/server";
import { supabaseServer } from "@/lib/supabase/server";
export async function GET(req: NextRequest) {
  const url = new URL(req.url); const code = url.searchParams.get("code"); const next = url.searchParams.get("next") || "/app";
  const safe = next.startsWith("/") && !next.startsWith("//") ? next : "/app";
  if (code) {
    const sb = await supabaseServer(); const { error } = await sb.auth.exchangeCodeForSession(code);
    if (!error) return NextResponse.redirect(new URL(safe, url.origin));
  }
  return NextResponse.redirect(new URL("/sign-in?error=" + encodeURIComponent("That link is invalid or has expired. Please try again."), url.origin));
}

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { supabaseServer } from "@/lib/supabase/server";
export const dynamic = "force-dynamic";
export default async function SiteLayout({ children }: { children: React.ReactNode }) {
  let signedIn = false;
  try { const sb = await supabaseServer(); const { data } = await sb.auth.getUser(); signedIn = !!data.user; } catch {}
  return <><Header signedIn={signedIn} /><main>{children}</main><Footer /></>;
}

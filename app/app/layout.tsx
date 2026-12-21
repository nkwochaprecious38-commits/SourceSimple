import AppShell from "@/components/AppShell";
import { SetupNotice } from "@/components/AppUi";
import { getCtx } from "@/lib/app";
export const dynamic = "force-dynamic";
export const metadata = { title: { default: "Workspace", template: "%s | SourceSimple" }, robots: { index: false } };
export default async function Layout({ children }: { children: React.ReactNode }) {
  const c = await getCtx();
  let unread = 0, name = "";
  if (!c.schemaMissing) {
    unread = (await c.sb.from("ss_notifications").select("id", { count: "exact", head: true }).eq("read", false)).count ?? 0;
    const { data: p } = await c.sb.from("ss_profiles").select("full_name").eq("id", c.user.id).maybeSingle();
    name = p?.full_name || c.user.user_metadata?.full_name || "";
    if (!p) await c.sb.from("ss_profiles").upsert({ id: c.user.id, email: c.user.email, full_name: name, company: c.user.user_metadata?.company });
  }
  return <AppShell email={c.user.email || ""} name={name} planName={c.planInfo.name} used={c.used} limit={c.limit} unread={unread} isAdmin={c.isAdmin}>{c.schemaMissing ? <SetupNotice /> : children}</AppShell>;
}

import { getCtx } from "@/lib/app";
import { PageHead } from "@/components/AppUi";
import SettingsForm from "@/components/SettingsForm";
export const metadata = { title: "Settings" };
export default async function Settings() {
  const { sb, user } = await getCtx(); const { data: p } = await sb.from("ss_profiles").select("*").eq("id", user.id).maybeSingle();
  return <><PageHead title="Settings" sub="Your account and profile." /><SettingsForm id={user.id} email={user.email || ""} name={p?.full_name || ""} company={p?.company || ""} title={p?.job_title || ""} /></>;
}

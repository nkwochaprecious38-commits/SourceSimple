import { notFound } from "next/navigation";
import { getCtx } from "@/lib/app";
import { PageHead } from "@/components/AppUi";
import AdminForm from "@/components/AdminForm";
export const metadata = { title: "Admin" };
export default async function Admin() {
  const c = await getCtx(); if (!c.isAdmin) notFound();
  return <><PageHead title="Admin" sub="Activate a plan after confirming payment in Stripe. Requires SUPABASE_SERVICE_ROLE_KEY on the server." /><AdminForm /></>;
}

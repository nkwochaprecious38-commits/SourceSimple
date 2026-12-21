import Link from "next/link";
import { getCtx, fdate } from "@/lib/app";
import { PageHead, Card, Empty } from "@/components/AppUi";
import { MarkReadButton } from "@/components/Actions";
export const metadata = { title: "Notifications" };
export default async function Notifications() {
  const { sb } = await getCtx(); const { data } = await sb.from("ss_notifications").select("*").order("created_at", { ascending: false }).limit(100);
  return (<><PageHead title="Notifications" action={data?.some((n: any) => !n.read) ? <MarkReadButton /> : undefined} />
    {data?.length ? <Card className="!p-0"><ul className="divide-y divide-black/10">{data.map((n: any) => <li key={n.id} className="flex items-start gap-3 p-5">{!n.read && <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-accent" />}<div className="min-w-0 flex-1"><p className={n.read ? "" : "font-medium"}>{n.href ? <Link href={n.href} className="hover:underline">{n.title}</Link> : n.title}</p>{n.body && <p className="text-sm text-gray-500">{n.body}</p>}</div><span className="text-[12px] text-gray-400">{fdate(n.created_at)}</span></li>)}</ul></Card> : <Empty title="You're all caught up" text="Contract renewals, high-risk suppliers and invoice exceptions will show up here." />}</>);
}

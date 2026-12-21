"use client";
import { Bar, BarChart, CartesianGrid, Cell, Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
const G = ["#13402b", "#2a7a56", "#7fc1a3", "#db7a13", "#f2b48a", "#b8630c"];
export function SpendBar({ data }: { data: { name: string; value: number }[] }) {
  return <ResponsiveContainer width="100%" height={280}><BarChart data={data} layout="vertical" margin={{ left: 20 }}><CartesianGrid horizontal={false} stroke="#0001" /><XAxis type="number" tickFormatter={(v) => "$" + Intl.NumberFormat("en", { notation: "compact" }).format(v)} fontSize={12} /><YAxis type="category" dataKey="name" width={110} fontSize={12} /><Tooltip formatter={(v) => "$" + Number(v).toLocaleString()} /><Bar dataKey="value" fill="#13402b" radius={[0, 3, 3, 0]} /></BarChart></ResponsiveContainer>;
}
export function Donut({ data }: { data: { name: string; value: number }[] }) {
  return <ResponsiveContainer width="100%" height={240}><PieChart><Pie data={data} dataKey="value" nameKey="name" innerRadius={55} outerRadius={90} paddingAngle={2}>{data.map((_, i) => <Cell key={i} fill={G[i % G.length]} />)}</Pie><Tooltip /></PieChart></ResponsiveContainer>;
}
export function Legend({ data }: { data: { name: string; value: number }[] }) {
  return <ul className="flex flex-wrap justify-center gap-x-4 gap-y-1 text-[13px]">{data.map((d, i) => <li key={d.name} className="flex items-center gap-1.5 capitalize"><span className="h-2.5 w-2.5 rounded-sm" style={{ background: G[i % G.length] }} />{d.name} ({d.value})</li>)}</ul>;
}

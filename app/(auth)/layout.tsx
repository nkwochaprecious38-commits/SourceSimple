import Link from "next/link";
import Logo from "@/components/Logo";
export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="grid min-h-screen lg:grid-cols-[1fr_1.1fr]">
      <div className="flex flex-col px-6 py-8 md:px-14">
        <div className="flex items-center justify-between"><div className="[&_span]:!text-[22px]"><Logo size={36} /></div><Link href="/" className="text-sm text-gray-500 hover:underline">← Back to site</Link></div>
        <div className="mx-auto flex w-full max-w-md flex-1 flex-col justify-center py-12">{children}</div>
      </div>
      <div className="relative hidden overflow-hidden text-white lg:block" style={{ background: "radial-gradient(90% 80% at 80% 10%, #2a7a56, #13402b 50%, #0a2217)" }}>
        <svg className="absolute inset-0 h-full w-full opacity-20" viewBox="0 0 200 200" fill="none" stroke="#fff" strokeWidth=".6" preserveAspectRatio="xMidYMid slice"><path d="M30 60 L70 36 M70 36 L70 90 L112 116 M112 116 L150 96 L150 140 L118 160 M60 150 L96 128 M110 60 L150 36" />{[[30,60],[70,36],[112,116],[150,96],[150,140],[118,160],[60,150],[96,128],[150,36],[110,60]].map(([x,y],i)=><circle key={i} cx={x} cy={y} r="2.4" fill="#db7a13" stroke="none" />)}</svg>
        <div className="relative flex h-full flex-col justify-end p-16"><p className="serif text-5xl leading-tight">Procurement that<br /><span className="em">runs itself.</span></p><p className="mt-6 max-w-md text-white/75">Intake, sourcing, suppliers, contracts, risk and invoices in one workspace, with AI agents inside your rules.</p></div>
      </div>
    </div>
  );
}

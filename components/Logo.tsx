import Image from "next/image";
import Link from "next/link";
/** Official SourceSimple logo (mark + wordmark). `light` = white version for dark backgrounds. */
export default function Logo({ light = false, size = 40 }: { light?: boolean; size?: number }) {
  return (
    <Link href="/" aria-label="SourceSimple home" className="flex items-center gap-2.5">
      <Image src={light ? "/mark-white.png" : "/mark.png"} alt="" width={size} height={size} priority />
      <span className="text-[24px] font-semibold leading-none tracking-tight" style={{ letterSpacing: "-0.03em" }}>
        <span className={light ? "text-white" : "text-brand"}>Source</span><span className="text-accent">Simple</span>
      </span>
    </Link>
  );
}

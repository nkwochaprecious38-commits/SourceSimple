"use client";
import { useState } from "react";
import { Plus, Minus } from "lucide-react";
export default function Accordion({ items }: { items: { t: string; d: string }[] }) {
  const [open, setOpen] = useState(0);
  return (
    <div className="border-t border-white/25">
      {items.map((it, i) => (
        <div key={it.t} className="border-b border-white/25">
          <button className="flex w-full items-center justify-between gap-6 py-5 text-left" aria-expanded={open === i} onClick={() => setOpen(open === i ? -1 : i)}>
            <span className="serif text-[21px] lg:text-[24px]">{it.t}</span>{open === i ? <Minus size={18} /> : <Plus size={18} />}
          </button>
          <div className={`grid transition-all duration-300 ${open === i ? "grid-rows-[1fr] pb-6" : "grid-rows-[0fr]"}`}><p className="overflow-hidden text-[15px] leading-relaxed text-white/75">{it.d}</p></div>
        </div>
      ))}
    </div>
  );
}

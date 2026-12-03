"use client";
import { useEffect, useRef, useState } from "react";

const PAGE_PX = 794; // 210mm at 96dpi

/** Shows the fixed-size A4 document scaled down to fit narrow screens. Printing ignores the scale (see globals.css). */
export function ScaledPage({ children }: { children: React.ReactNode }) {
  const outer = useRef<HTMLDivElement>(null);
  const inner = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);
  const [h, setH] = useState<number | undefined>(undefined);
  useEffect(() => {
    const o = outer.current, i = inner.current; if (!o || !i) return;
    const update = () => { const s = Math.min(1, o.clientWidth / PAGE_PX); setScale(s); setH(i.offsetHeight * s); };
    update();
    const ro = new ResizeObserver(update); ro.observe(o); ro.observe(i);
    return () => ro.disconnect();
  }, []);
  return (
    <div ref={outer} className="doc-scale-outer" style={{ height: h }}>
      <div ref={inner} className="doc-scale-inner" style={{ width: PAGE_PX, transform: `scale(${scale})`, transformOrigin: "top left" }}>{children}</div>
    </div>
  );
}

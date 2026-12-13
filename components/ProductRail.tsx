"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { IconChevronEnd, IconChevronStart } from "./Icons";

export function ProductRail({ children, id }: { children: ReactNode; id: string }) {
  const rail = useRef<HTMLUListElement>(null);
  const [edges, setEdges] = useState({ start: true, end: false });

  useEffect(() => {
    const element = rail.current;
    if (!element) return;
    const update = () => {
      const offset = Math.abs(element.scrollLeft);
      setEdges((prev) => {
        const start = offset < 2;
        const end = offset >= element.scrollWidth - element.clientWidth - 2;
        return prev.start === start && prev.end === end ? prev : { start, end };
      });
    };
    const observer = new ResizeObserver(update);
    observer.observe(element);
    update();
    element.addEventListener("scroll", update, { passive: true });
    return () => { observer.disconnect(); element.removeEventListener("scroll", update); };
  }, []);

  function move(direction: number) {
    const element = rail.current;
    const first = element?.firstElementChild;
    if (!element || !first) return;
    const step = first.getBoundingClientRect().width + parseFloat(getComputedStyle(element).columnGap);
    // Modern RTL scrollers start at 0 on the right and move toward negative offsets.
    element.scrollBy({ left: -direction * step, behavior: "auto" });
  }

  return (
    <div className="mv-rail-wrap">
      <div className="mv-rail-controls" aria-label="کنترل مرور جدیدترین‌ها">
        <button type="button" className="mv-icon" aria-label="قطعهٔ قبلی" aria-controls={id} aria-disabled={edges.start} onClick={() => { if (!edges.start) move(-1); }}><IconChevronEnd size={20} /></button>
        <button type="button" className="mv-icon" aria-label="قطعهٔ بعدی" aria-controls={id} aria-disabled={edges.end} onClick={() => { if (!edges.end) move(1); }}><IconChevronStart size={20} /></button>
      </div>
      <ul ref={rail} id={id} className="mv-rail" tabIndex={0} aria-label="قطعات تازهٔ ماژن ورا">{children}</ul>
    </div>
  );
}

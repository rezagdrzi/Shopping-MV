import type { ReactNode } from "react";

// Visible by default; view-timeline motion is a CSS enhancement only.
export function Reveal({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`mv-reveal ${className}`}>{children}</div>;
}

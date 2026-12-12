/* Inline SVG icon set — consistent 1.4px stroke, no icon-library dependency */

interface IconProps {
  size?: number;
  className?: string;
  strokeWidth?: number;
}

const base = (size?: number) => ({
  width: size ?? 20,
  height: size ?? 20,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
});

export function IconSearch({ size, className, strokeWidth = 1.4 }: IconProps) {
  return (
    <svg {...base(size)} strokeWidth={strokeWidth} className={className} aria-hidden="true">
      <circle cx="11" cy="11" r="7" />
      <path d="m20 20-3.2-3.2" />
    </svg>
  );
}

export function IconHeart({
  size,
  className,
  strokeWidth = 1.4,
  filled = false,
}: IconProps & { filled?: boolean }) {
  return (
    <svg
      {...base(size)}
      strokeWidth={strokeWidth}
      className={className}
      fill={filled ? "currentColor" : "none"}
      aria-hidden="true"
    >
      <path d="M19.5 12.6 12 20l-7.5-7.4A5 5 0 1 1 12 6.3a5 5 0 1 1 7.5 6.3Z" />
    </svg>
  );
}

export function IconUser({ size, className, strokeWidth = 1.4 }: IconProps) {
  return (
    <svg {...base(size)} strokeWidth={strokeWidth} className={className} aria-hidden="true">
      <circle cx="12" cy="8" r="4" />
      <path d="M5 20c1.4-3 4-4.5 7-4.5s5.6 1.5 7 4.5" />
    </svg>
  );
}

export function IconBag({ size, className, strokeWidth = 1.4 }: IconProps) {
  return (
    <svg {...base(size)} strokeWidth={strokeWidth} className={className} aria-hidden="true">
      <path d="M6 8h12l1 13H5L6 8Z" />
      <path d="M9 10V6a3 3 0 0 1 6 0v4" />
    </svg>
  );
}

export function IconMenu({ size, className, strokeWidth = 1.4 }: IconProps) {
  return (
    <svg {...base(size)} strokeWidth={strokeWidth} className={className} aria-hidden="true">
      <path d="M4 7h16M4 12h16M4 17h16" />
    </svg>
  );
}

export function IconClose({ size, className, strokeWidth = 1.4 }: IconProps) {
  return (
    <svg {...base(size)} strokeWidth={strokeWidth} className={className} aria-hidden="true">
      <path d="m6 6 12 12M18 6 6 18" />
    </svg>
  );
}

/* Arrow pointing toward reading direction end (left in RTL layouts) */
export function IconArrowEnd({ size, className, strokeWidth = 1.4 }: IconProps) {
  return (
    <svg {...base(size)} strokeWidth={strokeWidth} className={className} aria-hidden="true">
      <path d="M19 12H5" />
      <path d="m11 6-6 6 6 6" />
    </svg>
  );
}

export function IconChevronStart({ size, className, strokeWidth = 1.4 }: IconProps) {
  return (
    <svg {...base(size)} strokeWidth={strokeWidth} className={className} aria-hidden="true">
      <path d="m15 5-7 7 7 7" />
    </svg>
  );
}

export function IconChevronEnd({ size, className, strokeWidth = 1.4 }: IconProps) {
  return (
    <svg {...base(size)} strokeWidth={strokeWidth} className={className} aria-hidden="true">
      <path d="m9 5 7 7-7 7" />
    </svg>
  );
}

export function IconChevronDown({ size, className, strokeWidth = 1.4 }: IconProps) {
  return (
    <svg {...base(size)} strokeWidth={strokeWidth} className={className} aria-hidden="true">
      <path d="m5 9 7 7 7-7" />
    </svg>
  );
}

export function IconMinus({ size, className, strokeWidth = 1.4 }: IconProps) {
  return (
    <svg {...base(size)} strokeWidth={strokeWidth} className={className} aria-hidden="true">
      <path d="M5 12h14" />
    </svg>
  );
}

export function IconPlus({ size, className, strokeWidth = 1.4 }: IconProps) {
  return (
    <svg {...base(size)} strokeWidth={strokeWidth} className={className} aria-hidden="true">
      <path d="M12 5v14M5 12h14" />
    </svg>
  );
}

export function IconInstagram({ size, className, strokeWidth = 1.4 }: IconProps) {
  return (
    <svg {...base(size)} strokeWidth={strokeWidth} className={className} aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.2" cy="6.8" r="0.9" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function IconSend({ size, className, strokeWidth = 1.4 }: IconProps) {
  return (
    <svg {...base(size)} strokeWidth={strokeWidth} className={className} aria-hidden="true">
      <path d="M22 2 11 13" />
      <path d="M22 2 15 22l-4-9-9-4 20-7Z" />
    </svg>
  );
}

export function IconRuler({ size, className, strokeWidth = 1.4 }: IconProps) {
  return (
    <svg {...base(size)} strokeWidth={strokeWidth} className={className} aria-hidden="true">
      <rect x="3" y="8" width="18" height="8" rx="1.5" />
      <path d="M7 8v3M11 8v3M15 8v3M19 8v3" />
    </svg>
  );
}

export function IconInfo({ size, className, strokeWidth = 1.4 }: IconProps) {
  return (
    <svg {...base(size)} strokeWidth={strokeWidth} className={className} aria-hidden="true">
      <circle cx="12" cy="12" r="9" />
      <path d="M12 11v5M12 8v.1" />
    </svg>
  );
}

/* Small four-point diamond — editorial separator / list marker */
export function IconDiamond({ size, className, strokeWidth = 1.4 }: IconProps) {
  return (
    <svg {...base(size)} strokeWidth={strokeWidth} className={className} aria-hidden="true">
      <path d="M12 3c.6 4.4 1.6 6.4 9 9-7.4 2.6-8.4 4.6-9 9-.6-4.4-1.6-6.4-9-9 7.4-2.6 8.4-4.6 9-9Z" />
    </svg>
  );
}

/* Needle & thread — atelier craft */
export function IconNeedle({ size, className, strokeWidth = 1.4 }: IconProps) {
  return (
    <svg {...base(size)} strokeWidth={strokeWidth} className={className} aria-hidden="true">
      <path d="M20 4 6.5 17.5" />
      <path d="m19 3 2 2-1.5 1.5-2-2L19 3Z" />
      <circle cx="5" cy="19" r="2.2" />
      <path d="M7.2 17.8C10 15.5 8 13 10.5 11" />
    </svg>
  );
}

/* Layered fabric — honest materials */
export function IconFabric({ size, className, strokeWidth = 1.4 }: IconProps) {
  return (
    <svg {...base(size)} strokeWidth={strokeWidth} className={className} aria-hidden="true">
      <path d="M4 8c2.7-2.4 5.3-2.4 8 0s5.3 2.4 8 0" />
      <path d="M4 13c2.7-2.4 5.3-2.4 8 0s5.3 2.4 8 0" />
      <path d="M4 18c2.7-2.4 5.3-2.4 8 0s5.3 2.4 8 0" />
    </svg>
  );
}

/* Delivery — special courier shipping */
export function IconTruck({ size, className, strokeWidth = 1.4 }: IconProps) {
  return (
    <svg {...base(size)} strokeWidth={strokeWidth} className={className} aria-hidden="true">
      <path d="M14 17H7V6h10v4h3l-1 4.5" />
      <path d="M7 17h1" />
      <circle cx="10" cy="17.5" r="1.6" />
      <circle cx="16.5" cy="17.5" r="1.6" />
      <path d="M11.6 17.5h3.3M18.1 17.5H20" />
    </svg>
  );
}

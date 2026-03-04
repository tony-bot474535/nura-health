import React, { useMemo, useRef } from "react";

type Props = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "moss" | "clay" | "cream" | "charcoal";
  size?: "sm" | "md" | "lg";
};

const variantMap = {
  moss: "border-moss/25 text-cream bg-moss",
  clay: "border-clay/25 text-cream bg-clay",
  cream: "border-charcoal/15 text-charcoal bg-cream",
  charcoal: "border-charcoal/20 text-cream bg-charcoal",
};

const sizeMap = {
  sm: "px-4 py-2 text-sm",
  md: "px-5 py-2.5 text-sm",
  lg: "px-6 py-3 text-base",
};

export default function MagneticButton({
  variant = "charcoal",
  size = "md",
  className = "",
  children,
  ...rest
}: Props) {
  const ref = useRef<HTMLButtonElement | null>(null);

  const classes = useMemo(() => {
    return [
      "relative inline-flex items-center justify-center rounded-full border",
      "transition-transform duration-200 will-change-transform",
      "overflow-hidden select-none",
      sizeMap[size],
      variantMap[variant],
      "shadow-soft",
      className,
    ].join(" ");
  }, [variant, size, className]);

  function onMove(e: React.MouseEvent<HTMLButtonElement>) {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const x = e.clientX - (r.left + r.width / 2);
    const y = e.clientY - (r.top + r.height / 2);
    const max = 10;
    const tx = Math.max(-max, Math.min(max, x * 0.18));
    const ty = Math.max(-max, Math.min(max, y * 0.18));
    el.style.transform = `translate(${tx}px, ${ty}px) scale(1.03)`;
  }

  function onLeave() {
    const el = ref.current;
    if (!el) return;
    el.style.transform = "translate(0px, 0px) scale(1)";
  }

  return (
    <button
      ref={ref}
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      className={classes}
      {...rest}
    >
      <span className="relative z-10 tracking-tightish">{children}</span>
    </button>
  );
}

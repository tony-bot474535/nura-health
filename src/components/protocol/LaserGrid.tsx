import { useEffect, useRef } from "react";
import gsap from "gsap";

export default function LaserGrid() {
  const root = useRef<SVGSVGElement | null>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.to("[data-scan]", { x: 520, duration: 2.8, ease: "power1.inOut", repeat: -1 });
      gsap.to("[data-cell]", { opacity: 0.35, duration: 1.2, stagger: 0.03, repeat: -1, yoyo: true, ease: "power1.inOut" });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <svg ref={root} viewBox="0 0 520 320" className="w-full h-full">
      <defs>
        <pattern id="grid" width="26" height="26" patternUnits="userSpaceOnUse">
          <path d="M26 0H0V26" fill="none" stroke="#F2F0E9" strokeOpacity="0.08" strokeWidth="1" />
        </pattern>
        <linearGradient id="laser" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#CC5833" stopOpacity="0" />
          <stop offset="0.5" stopColor="#CC5833" stopOpacity="0.9" />
          <stop offset="1" stopColor="#CC5833" stopOpacity="0" />
        </linearGradient>
      </defs>

      <rect width="520" height="320" fill="url(#grid)" />

      {Array.from({ length: 56 }).map((_, i) => {
        const x = 30 + (i % 14) * 34;
        const y = 36 + Math.floor(i / 14) * 44;
        return <circle key={i} data-cell cx={x} cy={y} r="7" fill="#F2F0E9" opacity="0.18" />;
      })}

      <g data-scan>
        <rect x="-120" y="0" width="120" height="320" fill="url(#laser)" opacity="0.9" />
      </g>
    </svg>
  );
}

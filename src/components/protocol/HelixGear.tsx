import { useEffect, useRef } from "react";
import gsap from "gsap";

export default function HelixGear() {
  const svg = useRef<SVGSVGElement | null>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.to("[data-gear]", { rotate: 360, duration: 10, ease: "none", repeat: -1, transformOrigin: "50% 50%" });
      gsap.to("[data-helix]", { y: -10, duration: 1.6, yoyo: true, repeat: -1, ease: "power1.inOut" });
    }, svg);
    return () => ctx.revert();
  }, []);

  return (
    <svg ref={svg} viewBox="0 0 520 320" className="w-full h-full">
      <defs>
        <linearGradient id="g1" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#CC5833" stopOpacity="0.9" />
          <stop offset="1" stopColor="#2E4036" stopOpacity="0.9" />
        </linearGradient>
      </defs>

      <g transform="translate(260 160)">
        <g data-gear opacity="0.9">
          <circle r="76" fill="none" stroke="url(#g1)" strokeWidth="10" />
          {Array.from({ length: 16 }).map((_, i) => {
            const a = (i / 16) * Math.PI * 2;
            const x = Math.cos(a) * 92;
            const y = Math.sin(a) * 92;
            return (
              <rect
                key={i}
                x={x - 6}
                y={y - 12}
                width="12"
                height="24"
                rx="6"
                fill="#F2F0E9"
                opacity="0.22"
                transform={`rotate(${(i / 16) * 360} ${x} ${y})`}
              />
            );
          })}
          <circle r="28" fill="#F2F0E9" opacity="0.12" />
        </g>

        <g data-helix opacity="0.85">
          {Array.from({ length: 18 }).map((_, i) => {
            const t = i / 17;
            const y = -85 + t * 170;
            const x = Math.sin(t * Math.PI * 4) * 42;
            return (
              <g key={i} transform={`translate(${x} ${y})`}>
                <circle r="6" fill="#CC5833" opacity="0.8" />
                <circle r="2" fill="#F2F0E9" opacity="0.6" />
              </g>
            );
          })}
        </g>
      </g>
    </svg>
  );
}

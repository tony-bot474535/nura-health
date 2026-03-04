import { useEffect, useRef } from "react";
import gsap from "gsap";

export default function EKGWave() {
  const root = useRef<SVGSVGElement | null>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.to("[data-pulse]", { opacity: 0.25, duration: 0.6, repeat: -1, yoyo: true, ease: "power1.inOut" });
      gsap.fromTo(
        "[data-trace]",
        { strokeDashoffset: 860 },
        { strokeDashoffset: 0, duration: 2.4, ease: "none", repeat: -1 }
      );
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <svg ref={root} viewBox="0 0 520 320" className="w-full h-full">
      <defs>
        <linearGradient id="ekg" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#2E4036" stopOpacity="0.9" />
          <stop offset="0.5" stopColor="#CC5833" stopOpacity="0.95" />
          <stop offset="1" stopColor="#F2F0E9" stopOpacity="0.7" />
        </linearGradient>
      </defs>

      <g opacity="0.25">
        {Array.from({ length: 10 }).map((_, i) => (
          <line key={i} x1={0} y1={30 + i * 28} x2={520} y2={30 + i * 28} stroke="#F2F0E9" strokeOpacity="0.12" />
        ))}
      </g>

      <path
        data-pulse
        d="M0 170 L80 170 L110 170 L125 120 L140 210 L155 170 L210 170 L230 170 L245 140 L260 185 L275 170 L520 170"
        fill="none"
        stroke="#F2F0E9"
        strokeOpacity="0.25"
        strokeWidth="6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        data-trace
        d="M0 170 L80 170 L110 170 L125 120 L140 210 L155 170 L210 170 L230 170 L245 140 L260 185 L275 170 L520 170"
        fill="none"
        stroke="url(#ekg)"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeDasharray="860"
        strokeDashoffset="860"
      />
    </svg>
  );
}

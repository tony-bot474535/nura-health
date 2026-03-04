import { useEffect, useRef, useState } from "react";
import gsap from "gsap";

const messages = [
  "Optimizing Circadian Rhythm...",
  "Calibrating Recovery Index...",
  "Parsing Cortisol Curve...",
  "Stabilizing HRV Baseline...",
  "Updating Adaptive Protocol...",
];

export default function TelemetryTypewriter() {
  const [line, setLine] = useState("");
  const [mi, setMi] = useState(0);
  const cursor = useRef<HTMLSpanElement | null>(null);

  useEffect(() => {
    let raf = 0;
    let t0 = 0;
    const text = messages[mi % messages.length];

    const tick = (t: number) => {
      if (!t0) t0 = t;
      const dt = t - t0;
      const speed = 28;
      const nextLen = Math.min(text.length, Math.floor(dt / speed));
      setLine(text.slice(0, nextLen));
      if (nextLen >= text.length) {
        window.setTimeout(() => setMi((v) => v + 1), 900);
        return;
      }
      raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [mi]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.to(cursor.current, { opacity: 0, duration: 0.5, repeat: -1, yoyo: true, ease: "power1.inOut" });
    });
    return () => ctx.revert();
  }, []);

  return (
    <div className="rounded-xl2 bg-charcoal text-cream border border-charcoal/20 p-4">
      <div className="flex items-center justify-between">
        <div className="font-mono text-[11px] opacity-80">LIVE FEED</div>
        <div className="flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-clay animate-pulse" />
          <span className="font-mono text-[11px] opacity-80">Streaming</span>
        </div>
      </div>

      <div className="mt-4 font-mono text-sm leading-relaxed">
        <span className="opacity-90">{line}</span>
        <span ref={cursor} className="inline-block ml-1 text-clay">▍</span>
      </div>

      <div className="mt-4 grid grid-cols-3 gap-3">
        <div className="rounded-xl2 bg-white/5 border border-white/10 p-3">
          <div className="font-mono text-[10px] opacity-70">HRV</div>
          <div className="mt-1 font-outfit tracking-tightish text-lg">62</div>
        </div>
        <div className="rounded-xl2 bg-white/5 border border-white/10 p-3">
          <div className="font-mono text-[10px] opacity-70">SLEEP</div>
          <div className="mt-1 font-outfit tracking-tightish text-lg">7.4h</div>
        </div>
        <div className="rounded-xl2 bg-white/5 border border-white/10 p-3">
          <div className="font-mono text-[10px] opacity-70">STRESS</div>
          <div className="mt-1 font-outfit tracking-tightish text-lg">LOW</div>
        </div>
      </div>
    </div>
  );
}

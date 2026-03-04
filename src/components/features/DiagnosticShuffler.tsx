import { useEffect, useMemo, useRef, useState } from "react";
import gsap from "gsap";

const labels = ["Epigenetic Age", "Microbiome Score", "Cortisol Optimization"] as const;

export default function DiagnosticShuffler() {
  const [stack, setStack] = useState<string[]>([...labels]);
  const wrap = useRef<HTMLDivElement | null>(null);

  const ordered = useMemo(() => stack.slice(0, 3), [stack]);

  useEffect(() => {
    const id = window.setInterval(() => {
      setStack((prev) => {
        const next = [...prev];
        const last = next.pop();
        if (last) next.unshift(last);
        return next;
      });
    }, 3000);
    return () => window.clearInterval(id);
  }, []);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const cards = gsap.utils.toArray<HTMLElement>("[data-shuf-card]");
      gsap.fromTo(
        cards[0],
        { y: -18, rotation: -0.4, opacity: 0.85 },
        {
          y: 0,
          rotation: 0,
          opacity: 1,
          duration: 0.55,
          ease: "cubic-bezier(0.34, 1.56, 0.64, 1)",
        }
      );
    }, wrap);
    return () => ctx.revert();
  }, [ordered.join("|")]);

  return (
    <div ref={wrap} className="relative h-[140px]">
      {ordered.map((t, i) => {
        const z = 30 - i;
        const y = i * 10;
        const s = 1 - i * 0.04;
        const rot = i * -0.6;
        return (
          <div
            key={t}
            data-shuf-card
            className="absolute inset-0 rounded-xl2 bg-white border border-charcoal/10 shadow-soft p-4"
            style={{
              zIndex: z,
              transform: `translateY(${y}px) scale(${s}) rotate(${rot}deg)`,
            }}
          >
            <div className="flex items-center justify-between">
              <div className="font-outfit tracking-tightish text-base text-charcoal">{t}</div>
              <div className="font-mono text-[10px] text-charcoal/60">RUNNING</div>
            </div>
            <div className="mt-3 h-[2px] w-full bg-charcoal/10 rounded-full overflow-hidden">
              <div className="h-full w-1/2 bg-moss/70" />
            </div>
            <div className="mt-3 font-mono text-xs text-charcoal/60">
              Confidence: {Math.round(92 + i * 2)}%
            </div>
          </div>
        );
      })}
    </div>
  );
}

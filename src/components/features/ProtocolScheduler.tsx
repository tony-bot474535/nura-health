import { useEffect, useRef, useState } from "react";
import gsap from "gsap";

const days = ["S", "M", "T", "W", "T", "F", "S"];

export default function ProtocolScheduler() {
  const root = useRef<HTMLDivElement | null>(null);
  const cursor = useRef<SVGSVGElement | null>(null);
  const [active, setActive] = useState<number | null>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const dayEls = gsap.utils.toArray<HTMLElement>("[data-day]");
      const saveEl = root.current?.querySelector<HTMLElement>("[data-save]");
      const c = cursor.current;
      if (!c || !saveEl || dayEls.length !== 7 || !root.current) return;

      const tl = gsap.timeline({ repeat: -1, repeatDelay: 0.9 });
      gsap.set(c, { opacity: 0, x: 0, y: 0, transformOrigin: "10px 10px" });

      tl.to(c, { opacity: 1, duration: 0.25, ease: "power2.out" });

      const pick = () => Math.floor(Math.random() * 7);

      tl.add(() => setActive(null));
      tl.to(c, { x: 8, y: 8, duration: 0.01 });

      tl.add(() => {
        const i = pick();
        const r = dayEls[i].getBoundingClientRect();
        const rr = root.current!.getBoundingClientRect();
        const tx = r.left - rr.left + r.width * 0.62;
        const ty = r.top - rr.top + r.height * 0.65;
        tl.to(c, { x: tx, y: ty, duration: 0.65, ease: "power3.out" }, "+=0.2");
        tl.add(() => setActive(i));
        tl.to(c, { scale: 0.92, duration: 0.08, ease: "power2.out" });
        tl.to(c, { scale: 1, duration: 0.12, ease: "power2.out" });
      });

      tl.add(() => {
        const r = saveEl.getBoundingClientRect();
        const rr = root.current!.getBoundingClientRect();
        const tx = r.left - rr.left + r.width * 0.7;
        const ty = r.top - rr.top + r.height * 0.55;
        tl.to(c, { x: tx, y: ty, duration: 0.6, ease: "power3.out" }, "+=0.25");
        tl.to(c, { scale: 0.92, duration: 0.08, ease: "power2.out" });
        tl.to(c, { scale: 1, duration: 0.12, ease: "power2.out" });
      });

      tl.to(c, { opacity: 0, duration: 0.25, ease: "power2.in" }, "+=0.25");
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <div ref={root} className="relative">
      <div className="rounded-xl2 border border-charcoal/10 bg-cream/50 p-4">
        <div className="flex items-center justify-between">
          <div className="font-mono text-[11px] text-charcoal/60">WEEKLY PROTOCOL</div>
          <div className="font-mono text-[11px] text-charcoal/60">AUTO</div>
        </div>

        <div className="mt-4 grid grid-cols-7 gap-2">
          {days.map((d, i) => (
            <button
              key={`${d}-${i}`}
              data-day
              className={[
                "h-10 rounded-full border text-sm font-outfit",
                "transition-all duration-200",
                active === i
                  ? "bg-moss text-cream border-moss/30 scale-[0.98]"
                  : "bg-white/60 text-charcoal border-charcoal/10 hover:bg-white",
              ].join(" ")}
            >
              {d}
            </button>
          ))}
        </div>

        <button
          data-save
          className="mt-4 w-full rounded-full bg-charcoal text-cream border border-charcoal/20 py-2.5 font-outfit tracking-tightish transition hover:opacity-95"
        >
          Save Protocol
        </button>
      </div>

      <svg
        ref={cursor}
        width="22"
        height="22"
        viewBox="0 0 24 24"
        className="absolute top-0 left-0"
        style={{ filter: "drop-shadow(0 8px 12px rgba(0,0,0,0.18))" }}
      >
        <path d="M4 3l7.5 16 2-7 7-2L4 3z" fill="#CC5833" opacity="0.95" />
      </svg>
    </div>
  );
}

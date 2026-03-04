import { useEffect, useRef } from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const texture =
  "https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&w=2400&q=80";

function splitWords(el: HTMLElement) {
  const text = el.textContent ?? "";
  const words = text.trim().split(/\s+/);
  el.innerHTML = words
    .map((w) => `<span class="inline-block will-change-transform opacity-0 translate-y-[12px]" data-word>${w}&nbsp;</span>`)
    .join("");
}

export default function Philosophy() {
  const root = useRef<HTMLElement | null>(null);
  const bg = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const q = gsap.utils.selector(root);
      const a = q("[data-split='a']")[0] as HTMLElement | undefined;
      const b = q("[data-split='b']")[0] as HTMLElement | undefined;
      if (!a || !b) return;

      splitWords(a);
      splitWords(b);

      const wordsA = q("[data-split='a'] [data-word]");
      const wordsB = q("[data-split='b'] [data-word]");

      gsap.to(bg.current, {
        yPercent: 12,
        ease: "none",
        scrollTrigger: { trigger: root.current, start: "top bottom", end: "bottom top", scrub: true },
      });

      gsap.to(wordsA, {
        opacity: 1,
        y: 0,
        duration: 0.7,
        ease: "power3.out",
        stagger: 0.03,
        scrollTrigger: { trigger: root.current, start: "top 70%" },
      });

      gsap.to(wordsB, {
        opacity: 1,
        y: 0,
        duration: 0.7,
        ease: "power3.out",
        stagger: 0.03,
        scrollTrigger: { trigger: root.current, start: "top 60%" },
      });
    }, root);

    return () => ctx.revert();
  }, []);

  return (
    <section id="philosophy" ref={root as any} className="relative py-24 md:py-32 overflow-hidden">
      <div
        ref={bg}
        className="absolute inset-0 opacity-25"
        style={{
          backgroundImage: `url(${texture})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      />
      <div className="absolute inset-0 bg-charcoal/95" />

      <div className="relative max-w-6xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-10 items-start">
          <div className="text-cream">
            <div className="font-mono text-xs text-cream/60">MANIFESTO</div>
            <div className="mt-5 text-4xl md:text-5xl font-outfit tracking-tighter2 leading-[1.02]">
              <div data-split="a">Modern medicine asks: What is wrong?</div>
              <div className="mt-4 font-serif italic text-5xl md:text-6xl leading-[0.98]" data-split="b">
                We ask: What is optimal?
              </div>
            </div>
          </div>

          <div className="text-cream/80 leading-relaxed">
            <p>
              We treat physiology as a living system. Protocols adapt to your telemetry and your environment.
              The interface is deliberately minimal, so the signal remains loud.
            </p>
            <div className="mt-6 rounded-xl3 border border-white/10 bg-white/5 p-5">
              <div className="font-mono text-xs text-cream/60">PRINCIPLE</div>
              <div className="mt-2 font-outfit tracking-tightish text-lg text-cream">
                Evidence-driven, boutique-delivered.
              </div>
              <div className="mt-2 font-mono text-xs text-cream/60">
                Constraint: No generic programs. Only measured interventions.
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

import { useEffect, useRef } from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import HelixGear from "./protocol/HelixGear";
import LaserGrid from "./protocol/LaserGrid";
import EKGWave from "./protocol/EKGWave";

gsap.registerPlugin(ScrollTrigger);

export default function Protocol() {
  const root = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const cards = gsap.utils.toArray<HTMLElement>("[data-proto-card]");
      if (cards.length !== 3) return;

      cards.forEach((c, i) => gsap.set(c, { zIndex: 10 - i }));

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: root.current,
          start: "top top",
          end: () => `+=${window.innerHeight * 3}`,
          scrub: true,
          pin: true,
        },
      });

      for (let i = 0; i < cards.length; i++) {
        const c = cards[i];
        tl.fromTo(
          c,
          { yPercent: 12, opacity: 0, filter: "blur(0px)", scale: 1 },
          { yPercent: 0, opacity: 1, duration: 0.25, ease: "power2.out" },
          i
        );

        if (i > 0) {
          const under = cards[i - 1];
          tl.to(
            under,
            { scale: 0.9, opacity: 0.5, filter: "blur(20px)", duration: 0.25, ease: "power2.out" },
            i
          );
        }
      }
    }, root);

    return () => ctx.revert();
  }, []);

  return (
    <section id="protocol" ref={root as any} className="relative bg-cream">
      <div className="max-w-6xl mx-auto px-6 pt-20 pb-10">
        <div className="flex items-end justify-between gap-8 flex-wrap">
          <div>
            <h2 className="font-outfit tracking-tighter2 text-3xl md:text-4xl text-charcoal">
              Sticky Stacking Archive
            </h2>
            <p className="mt-3 max-w-2xl text-charcoal/70 leading-relaxed">
              Three protocols. Three instruments. Scroll behaves like an operator panel.
            </p>
          </div>
          <div className="font-mono text-xs text-charcoal/60">ARCHIVE: 03 • INSTRUMENTS: ACTIVE</div>
        </div>
      </div>

      <div className="relative h-[100dvh]">
        <div className="absolute inset-0">
          <div className="relative h-full">
            <div data-proto-card className="absolute inset-0 px-6">
              <Card
                tag="PROTOCOL I"
                title={<>Genomic <span className="font-serif italic">Mechanics</span></>}
                subtitle="Rotating double-helix gear. Precision without theatrics."
                right={<HelixGear />}
              />
            </div>

            <div data-proto-card className="absolute inset-0 px-6">
              <Card
                tag="PROTOCOL II"
                title={<>Cellular <span className="font-serif italic">Scan</span></>}
                subtitle="Laser-grid sweep across medical cell lattice."
                right={<LaserGrid />}
              />
            </div>

            <div data-proto-card className="absolute inset-0 px-6">
              <Card
                tag="PROTOCOL III"
                title={<>Cardiac <span className="font-serif italic">Signal</span></>}
                subtitle="Pulsing EKG waveform path, tuned to clinical rhythm."
                right={<EKGWave />}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Card({
  tag,
  title,
  subtitle,
  right,
}: {
  tag: string;
  title: React.ReactNode;
  title2?: React.ReactNode;
  subtitle: string;
  right: React.ReactNode;
}) {
  return (
    <div className="h-full max-w-6xl mx-auto flex items-center">
      <div className="w-full rounded-xl4 bg-white/70 border border-charcoal/10 shadow-soft backdrop-blur-sm overflow-hidden">
        <div className="grid md:grid-cols-2 gap-0">
          <div className="p-10 md:p-12">
            <div className="font-mono text-xs text-charcoal/60">{tag}</div>
            <div className="mt-4 font-outfit tracking-tighter2 text-4xl md:text-5xl leading-[1.02] text-charcoal">
              {title}
            </div>
            <p className="mt-5 text-charcoal/70 leading-relaxed">{subtitle}</p>

            <div className="mt-8 rounded-xl3 bg-cream/70 border border-charcoal/10 p-5">
              <div className="font-mono text-xs text-charcoal/60">TELEMETRY</div>
              <div className="mt-2 grid grid-cols-3 gap-3">
                <Metric label="VO2" value="↑ 6%" />
                <Metric label="HRV" value="+12" />
                <Metric label="SLEEP" value="7.6h" />
              </div>
            </div>
          </div>

          <div className="p-8 md:p-10 bg-charcoal text-cream">
            <div className="h-full rounded-xl3 border border-white/10 bg-white/5 flex items-center justify-center overflow-hidden">
              {right}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Metric({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl2 bg-white/70 border border-charcoal/10 p-3">
      <div className="font-mono text-[10px] text-charcoal/60">{label}</div>
      <div className="mt-1 font-outfit tracking-tightish text-lg text-charcoal">{value}</div>
    </div>
  );
}

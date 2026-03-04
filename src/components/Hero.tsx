import { useEffect, useRef } from "react";
import gsap from "gsap";
import MagneticButton from "./MagneticButton";

const forest =
  "https://images.unsplash.com/photo-1470115636492-6d2b56f9146d?auto=format&fit=crop&w=2600&q=80";

export default function Hero() {
  const root = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const items = gsap.utils.toArray<HTMLElement>("[data-hero]");
      gsap.fromTo(
        items,
        { y: 18, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.9, ease: "power3.out", stagger: 0.08, delay: 0.15 }
      );
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={root as any}
      className="relative min-h-[100dvh] flex items-end"
      style={{
        backgroundImage: `url(${forest})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <div className="absolute inset-0 bg-gradient-to-b from-moss/40 via-charcoal/60 to-charcoal/90" />
      <div className="absolute inset-0 bg-[radial-gradient(60%_60%_at_30%_30%,rgba(204,88,51,0.12),transparent_60%)]" />

      <div className="relative w-full px-6 pb-14 md:pb-20">
        <div className="max-w-6xl mx-auto">
          <div className="max-w-2xl">
            <div
              data-hero
              className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-xs text-white/80 backdrop-blur-sm"
            >
              <span className="h-2 w-2 rounded-full bg-clay animate-pulse" />
              Clinical telemetry for human performance
            </div>

            <h1 data-hero className="mt-6 text-white">
              <span className="block font-outfit tracking-tighter2 text-4xl md:text-6xl font-semibold">
                Nature is the
              </span>
              <span className="block font-serif italic tracking-tightish text-5xl md:text-7xl leading-[0.95]">
                Algorithm.
              </span>
            </h1>

            <p data-hero className="mt-6 text-white/80 text-base md:text-lg leading-relaxed">
              Nura Health bridges biological research precision with boutique clinical design.
              Protocols that evolve with your data, not generic advice.
            </p>

            <div data-hero className="mt-8 flex flex-wrap items-center gap-3">
              <MagneticButton variant="clay" size="lg">
                Start Assessment
              </MagneticButton>
              <MagneticButton
                variant="cream"
                size="lg"
                className="bg-white/10 text-white border-white/20"
                onClick={() => document.querySelector("#features")?.scrollIntoView({ behavior: "smooth" })}
              >
                Explore Instrument
              </MagneticButton>

              <div className="ml-0 md:ml-4 mt-2 md:mt-0 font-mono text-xs text-white/70">
                <div>Latency: 12ms</div>
                <div>Signal Integrity: 99.98%</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

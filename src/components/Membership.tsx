import MagneticButton from "./MagneticButton";

export default function Membership() {
  return (
    <section id="membership" className="py-20 md:py-28 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="flex items-end justify-between gap-8 flex-wrap">
          <div>
            <h2 className="font-outfit tracking-tighter2 text-3xl md:text-4xl text-charcoal">Membership</h2>
            <p className="mt-3 max-w-2xl text-charcoal/70 leading-relaxed">
              Three tiers. Boutique delivery. Protocols that actually respond to data.
            </p>
          </div>
          <div className="font-mono text-xs text-charcoal/60">BILLING: MONTHLY • CANCEL: ANYTIME</div>
        </div>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
          <Plan
            title="Essential"
            price="$199"
            desc="Foundational telemetry + baseline protocol."
            bullets={["Intake + baseline biomarkers", "Weekly adaptation summary", "Core sleep and stress tuning"]}
            cta={<MagneticButton variant="charcoal" className="w-full">Choose Essential</MagneticButton>}
          />

          <Plan
            featured
            title="Performance"
            price="$399"
            desc="High-frequency iterations. For measurable outcomes."
            bullets={["Priority clinician review", "Adaptive regimen scheduler", "Circadian + recovery optimization"]}
            cta={<MagneticButton variant="clay" className="w-full">Choose Performance</MagneticButton>}
          />

          <Plan
            title="Concierge"
            price="$899"
            desc="Full boutique support. Deep integration."
            bullets={["Full biomarker panel cadence", "Custom interventions roadmap", "Direct clinician access window"]}
            cta={<MagneticButton variant="charcoal" className="w-full">Choose Concierge</MagneticButton>}
          />
        </div>
      </div>
    </section>
  );
}

function Plan({
  title,
  price,
  desc,
  bullets,
  cta,
  featured,
}: {
  title: string;
  price: string;
  desc: string;
  bullets: string[];
  cta: React.ReactNode;
  featured?: boolean;
}) {
  return (
    <div
      className={[
        "rounded-xl4 border shadow-soft overflow-hidden",
        featured ? "bg-moss text-cream border-moss/30 scale-[1.02]" : "bg-white/70 text-charcoal border-charcoal/10",
      ].join(" ")}
    >
      <div className="p-8">
        <div className="font-mono text-xs opacity-70">{featured ? "RECOMMENDED" : "TIER"}</div>
        <div className="mt-2 font-outfit tracking-tighter2 text-2xl">{title}</div>

        <div className="mt-4 flex items-end gap-2">
          <div className="font-outfit tracking-tightish text-4xl">{price}</div>
          <div className="font-mono text-xs opacity-70">/ month</div>
        </div>

        <p className="mt-3 opacity-85 leading-relaxed">{desc}</p>

        <ul className="mt-6 space-y-2 text-sm">
          {bullets.map((b) => (
            <li key={b} className="flex gap-2">
              <span className={featured ? "text-clay" : "text-moss"}>●</span>
              <span className={featured ? "text-cream/90" : "text-charcoal/70"}>{b}</span>
            </li>
          ))}
        </ul>

        <div className="mt-8">{cta}</div>
      </div>
    </div>
  );
}

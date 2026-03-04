import DiagnosticShuffler from "./features/DiagnosticShuffler";
import TelemetryTypewriter from "./features/TelemetryTypewriter";
import ProtocolScheduler from "./features/ProtocolScheduler";

export default function Features() {
  return (
    <section id="features" className="py-20 md:py-28 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="flex items-end justify-between gap-8 flex-wrap">
          <div>
            <h2 className="font-outfit tracking-tighter2 text-3xl md:text-4xl text-charcoal">
              Precision Micro-UI Dashboard
            </h2>
            <p className="mt-3 max-w-2xl text-charcoal/70 leading-relaxed">
              Not marketing cards. Functional artifacts designed like clinical instruments.
            </p>
          </div>
          <div className="font-mono text-xs text-charcoal/60">
            MODE: OBSERVATIONAL • RENDER: 1:1 • NOISE: ON
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="rounded-xl3 bg-white/60 border border-charcoal/10 shadow-soft backdrop-blur-sm p-6">
            <div className="text-xs font-mono text-charcoal/60">AUDIT INTELLIGENCE</div>
            <div className="mt-2 font-outfit tracking-tighter2 text-xl">Diagnostic Shuffler</div>
            <p className="mt-2 text-sm text-charcoal/70 leading-relaxed">
              Cycling biomarkers with spring-weighted rotation logic.
            </p>
            <div className="mt-6">
              <DiagnosticShuffler />
            </div>
          </div>

          <div className="rounded-xl3 bg-white/60 border border-charcoal/10 shadow-soft backdrop-blur-sm p-6">
            <div className="text-xs font-mono text-charcoal/60">NEURAL STREAM</div>
            <div className="mt-2 font-outfit tracking-tighter2 text-xl">Telemetry Typewriter</div>
            <p className="mt-2 text-sm text-charcoal/70 leading-relaxed">
              Live feed simulation with clay cursor and pulse indicator.
            </p>
            <div className="mt-6">
              <TelemetryTypewriter />
            </div>
          </div>

          <div className="rounded-xl3 bg-white/60 border border-charcoal/10 shadow-soft backdrop-blur-sm p-6">
            <div className="text-xs font-mono text-charcoal/60">ADAPTIVE REGIMEN</div>
            <div className="mt-2 font-outfit tracking-tighter2 text-xl">Protocol Scheduler</div>
            <p className="mt-2 text-sm text-charcoal/70 leading-relaxed">
              Automated cursor clicks days, saves protocol, exits.
            </p>
            <div className="mt-6">
              <ProtocolScheduler />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

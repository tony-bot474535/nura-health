export default function Footer() {
  return (
    <footer className="bg-charcoal text-cream rounded-t-[4rem] mt-10">
      <div className="max-w-6xl mx-auto px-6 py-14">
        <div className="flex flex-wrap items-start justify-between gap-10">
          <div>
            <div className="font-outfit tracking-tighter2 text-2xl">Nura Health</div>
            <p className="mt-2 text-cream/70 max-w-sm leading-relaxed">
              A clinical boutique interface for biological optimization. Designed like an instrument.
            </p>

            <div className="mt-6 inline-flex items-center gap-3 rounded-full border border-white/10 bg-white/5 px-4 py-2">
              <span className="h-2.5 w-2.5 rounded-full bg-green-400 animate-pulse" />
              <span className="font-mono text-xs text-cream/70">System Operational</span>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-10 text-sm">
            <div>
              <div className="font-mono text-xs text-cream/60">PRODUCT</div>
              <ul className="mt-3 space-y-2 text-cream/75">
                <li><a className="hover:text-cream" href="#features">Dashboard</a></li>
                <li><a className="hover:text-cream" href="#protocol">Protocols</a></li>
                <li><a className="hover:text-cream" href="#membership">Membership</a></li>
              </ul>
            </div>
            <div>
              <div className="font-mono text-xs text-cream/60">COMPANY</div>
              <ul className="mt-3 space-y-2 text-cream/75">
                <li><a className="hover:text-cream" href="#philosophy">Manifesto</a></li>
                <li><a className="hover:text-cream" href="#">Research</a></li>
                <li><a className="hover:text-cream" href="#">Careers</a></li>
              </ul>
            </div>
            <div>
              <div className="font-mono text-xs text-cream/60">LEGAL</div>
              <ul className="mt-3 space-y-2 text-cream/75">
                <li><a className="hover:text-cream" href="#">Privacy</a></li>
                <li><a className="hover:text-cream" href="#">Terms</a></li>
                <li><a className="hover:text-cream" href="#">Compliance</a></li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-6">
          <div className="font-mono text-xs text-cream/60">© {new Date().getFullYear()} Nura Health</div>
          <div className="font-mono text-xs text-cream/60">Render: 1:1 • Noise: 0.05 • Integrity: 99.98%</div>
        </div>
      </div>
    </footer>
  );
}

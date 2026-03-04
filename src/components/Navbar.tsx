import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { Activity, ArrowUpRight } from "lucide-react";
import MagneticButton from "./MagneticButton";

export default function Navbar() {
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        wrapRef.current,
        { y: -12, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8, ease: "power3.out" }
      );
    });
    return () => ctx.revert();
  }, []);

  return (
    <div className="fixed top-5 left-0 right-0 z-50 flex justify-center px-4">
      <div
        ref={wrapRef}
        className={[
          "w-full max-w-6xl",
          "rounded-full border shadow-glass",
          "transition-all duration-300",
          "backdrop-blur-xl",
          scrolled
            ? "bg-cream/60 border-charcoal/10 text-moss"
            : "bg-transparent border-white/15 text-white",
        ].join(" ")}
      >
        <div className="flex items-center justify-between px-5 py-3">
          <div className="flex items-center gap-3">
            <div
              className={[
                "h-9 w-9 rounded-full flex items-center justify-center",
                scrolled ? "bg-moss text-cream" : "bg-white/10 text-white",
              ].join(" ")}
            >
              <Activity size={18} />
            </div>
            <div className="leading-tight">
              <div className="font-outfit tracking-tighter2 text-base">Nura Health</div>
              <div className={["text-xs opacity-80", scrolled ? "text-moss/70" : "text-white/70"].join(" ")}>
                Clinical Boutique Protocols
              </div>
            </div>
          </div>

          <nav className="hidden md:flex items-center gap-6 text-sm">
            <a className="opacity-90 hover:opacity-100 transition" href="#features">Features</a>
            <a className="opacity-90 hover:opacity-100 transition" href="#philosophy">Philosophy</a>
            <a className="opacity-90 hover:opacity-100 transition" href="#protocol">Protocol</a>
            <a className="opacity-90 hover:opacity-100 transition" href="#membership">Membership</a>
          </nav>

          <div className="flex items-center gap-3">
            <span className={["hidden sm:inline text-xs", scrolled ? "text-moss/70" : "text-white/70"].join(" ")}>
              System Ready
            </span>
            <div className={["h-2 w-2 rounded-full", scrolled ? "bg-moss" : "bg-clay"].join(" ")} />
            <MagneticButton
              variant={scrolled ? "charcoal" : "cream"}
              className="group"
              onClick={() => document.querySelector("#membership")?.scrollIntoView({ behavior: "smooth" })}
            >
              Join <ArrowUpRight className="ml-2" size={16} />
            </MagneticButton>
          </div>
        </div>
      </div>
    </div>
  );
}

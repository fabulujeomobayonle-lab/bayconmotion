import { useEffect, useState } from "react";

interface BayconIntroProps {
  /** Total duration (ms) before overlay is unmounted */
  duration?: number;
}

const LETTERS = ["B", "A", "Y", "C", "O", "N"];

export function BayconIntro({ duration = 2450 }: BayconIntroProps) {
  const [phase, setPhase] = useState<"playing" | "exiting" | "done">("playing");

  useEffect(() => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const exitDelay = prefersReduced ? 250 : Math.max(400, duration - 650);
    const exitTimer = window.setTimeout(() => {
      setPhase((prev) => (prev === "playing" ? "exiting" : prev));
    }, exitDelay);

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setPhase((prev) => (prev === "playing" ? "exiting" : prev));
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.clearTimeout(exitTimer);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [duration]);

  useEffect(() => {
    if (phase !== "exiting") return;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const doneTimer = window.setTimeout(
      () => setPhase("done"),
      prefersReduced ? 320 : 650
    );

    return () => window.clearTimeout(doneTimer);
  }, [phase]);

  const handleSkip = () => {
    setPhase((prev) => (prev === "playing" ? "exiting" : prev));
  };

  if (phase === "done") return null;

  const isExiting = phase === "exiting";

  return (
    <div
      role="status"
      aria-label="Loading Baycon"
      onClick={handleSkip}
      className={`baycon-intro fixed inset-0 z-[10000] overflow-hidden select-none ${
        isExiting ? "baycon-intro-exit pointer-events-none" : "cursor-pointer"
      }`}
    >
      {/* Top & bottom cinema curtains that split open on exit */}
      <div className="baycon-curtain-top absolute inset-x-0 top-0 h-1/2 bg-[#07080b]" />
      <div className="baycon-curtain-bottom absolute inset-x-0 bottom-0 h-1/2 bg-[#07080b]" />

      {/* Center razor laser seam */}
      <div className="baycon-seam pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 h-[2px] bg-gradient-to-r from-transparent via-primary to-cyan-400 shadow-[0_0_24px_rgba(255,0,60,0.9),0_0_48px_rgba(0,246,255,0.45)]" />

      {/* Soft centered studio glow */}
      <div className="baycon-intro-glow pointer-events-none absolute inset-0" />

      {/* Centerpiece Brand Lockup */}
      <div className="baycon-intro-content relative z-10 flex h-full w-full flex-col items-center justify-center px-6">
        {/* Emblem */}
        <div className="baycon-emblem relative mb-6 flex h-16 w-16 sm:h-20 sm:w-20 items-center justify-center rounded-2xl border border-primary/90 bg-gradient-to-br from-primary/25 via-[#0b0d14] to-cyan-500/15 shadow-[0_0_40px_rgba(255,0,60,0.55),inset_0_0_20px_rgba(255,0,60,0.2)]">
          <span className="font-impact text-3xl sm:text-4xl font-black text-white drop-shadow-[0_0_16px_rgba(255,0,60,0.9)]">
            B
          </span>
          <span className="baycon-emblem-ring pointer-events-none absolute inset-0 rounded-2xl border border-cyan-400/70" />
        </div>

        {/* Staggered BAYCON Wordmark */}
        <h1
          className="relative flex items-center justify-center overflow-hidden font-aesthetic text-5xl sm:text-7xl md:text-8xl font-black uppercase tracking-[0.14em] text-white"
          aria-label="BAYCON"
        >
          {LETTERS.map((letter, idx) => (
            <span
              key={letter + idx}
              className="baycon-letter inline-block"
              style={{ animationDelay: `${0.28 + idx * 0.065}s` }}
            >
              {letter}
            </span>
          ))}
          <span className="baycon-wordmark-sheen pointer-events-none absolute inset-0" />
        </h1>

        {/* Tagline */}
        <p className="baycon-subtitle mt-4 font-mono text-[11px] sm:text-xs font-bold uppercase tracking-[0.45em] text-cyan-300">
          MOTION &amp; EDIT
        </p>

        {/* Minimal Progress Line */}
        <div className="mt-7 h-[2px] w-44 sm:w-56 overflow-hidden rounded-full bg-white/10">
          <div className="baycon-progress h-full w-full origin-left bg-gradient-to-r from-primary via-pink-500 to-cyan-400" />
        </div>
      </div>

      {/* Subtle skip hint */}
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          handleSkip();
        }}
        className="baycon-skip absolute bottom-6 right-6 z-20 font-mono text-[10px] font-bold uppercase tracking-[0.25em] text-white/45 transition-colors hover:text-white"
      >
        Skip
      </button>
    </div>
  );
}

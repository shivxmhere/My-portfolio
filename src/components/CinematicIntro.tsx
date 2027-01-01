import { useEffect, useState, useCallback } from "react";
import { motion, AnimatePresence } from "motion/react";
import { PROFILE } from "../data";

interface CinematicIntroProps {
  onComplete: () => void;
  forceReplay?: boolean;
}

const IDENTITY_PILLARS = [
  "IIT Patna",
  "Computer Science & Data Analytics",
  "AI Systems",
  "Research & Engineering",
];

export default function CinematicIntro({ onComplete, forceReplay = false }: CinematicIntroProps) {
  const [scene, setScene] = useState<1 | 2 | 3 | 4 | 5>(1);
  const [visible, setVisible] = useState(false);

  const finishIntro = useCallback(() => {
    try {
      sessionStorage.setItem("ss_intro_seen", "1");
    } catch {
      // Ignore storage restrictions
    }
    setVisible(false);
    onComplete();
  }, [onComplete]);

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let alreadySeen = false;
    try {
      alreadySeen = !forceReplay && sessionStorage.getItem("ss_intro_seen") === "1";
    } catch {
      alreadySeen = false;
    }

    if (prefersReduced || alreadySeen) {
      onComplete();
      return;
    }

    setScene(1);
    setVisible(true);

    const t2 = window.setTimeout(() => setScene(2), 1200); // Identity formation
    const t3 = window.setTimeout(() => setScene(3), 3000); // Personal reveal
    const t4 = window.setTimeout(() => setScene(4), 5000); // Professional identity
    const t5 = window.setTimeout(() => setScene(5), 6800); // Cinematic transition
    const tDone = window.setTimeout(() => finishIntro(), 8400);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") finishIntro();
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      clearTimeout(t2);
      clearTimeout(t3);
      clearTimeout(t4);
      clearTimeout(t5);
      clearTimeout(tDone);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [forceReplay, finishIntro, onComplete]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Cinematic Portfolio Introduction"
          initial={{ opacity: 1 }}
          animate={{
            opacity: scene === 5 ? 0 : 1,
            scale: scene === 5 ? 1.04 : 1,
          }}
          exit={{ opacity: 0 }}
          transition={{ duration: scene === 5 ? 1.1 : 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="fixed inset-0 z-[1000] bg-[#03070f] text-[#f0f6ff] flex flex-col items-center justify-center px-6 overflow-hidden select-none"
        >
          {/* Scene 1: Digital Coordinate Grid & Atmospheric Glow */}
          <div
            aria-hidden="true"
            className="absolute inset-0 opacity-[0.12] pointer-events-none"
            style={{
              backgroundImage:
                "linear-gradient(to right, rgba(0,212,255,0.14) 1px, transparent 1px), linear-gradient(to bottom, rgba(0,212,255,0.14) 1px, transparent 1px)",
              backgroundSize: "56px 56px",
            }}
          />
          <motion.div
            aria-hidden="true"
            initial={{ opacity: 0, scale: 0.7 }}
            animate={{ opacity: scene >= 1 ? 0.22 : 0, scale: scene >= 3 ? 1.15 : 0.9 }}
            transition={{ duration: 1.6, ease: "easeOut" }}
            className="absolute w-[42rem] h-[42rem] rounded-full bg-[radial-gradient(circle,rgba(0,212,255,0.35)_0%,rgba(124,58,237,0.12)_42%,transparent_72%)] blur-2xl pointer-events-none"
          />

          {/* Horizontal Light Streak */}
          <motion.div
            aria-hidden="true"
            initial={{ scaleX: 0, opacity: 0 }}
            animate={{ scaleX: scene >= 1 ? 1 : 0, opacity: scene >= 2 ? 0.35 : 0.7 }}
            transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
            className="absolute top-1/2 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-[#00d4ff] to-transparent pointer-events-none"
          />

          {/* Skip Control */}
          <button
            type="button"
            onClick={finishIntro}
            className="absolute top-5 right-5 sm:top-7 sm:right-7 z-30 px-4 py-2 rounded-full border border-white/15 bg-white/5 backdrop-blur-md text-xs font-mono tracking-widest text-slate-300 hover:text-[#00d4ff] hover:border-[#00d4ff]/60 transition-colors"
          >
            Skip Intro →
          </button>

          {/* Center Stage */}
          <div className="relative z-10 flex flex-col items-center text-center max-w-3xl">
            {/* Scene 2: Kinetic Monogram & Masked Title */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: scene >= 2 ? 1 : 0, y: scene >= 2 ? 0 : 12 }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              className="overflow-hidden mb-5"
            >
              <span className="inline-block font-mono text-[11px] sm:text-xs tracking-[0.35em] uppercase text-[#00d4ff]">
                The Maker · Digital Introduction
              </span>
            </motion.div>

            {/* Scene 3: Iris Light-Mask Reveal of Authentic Photograph */}
            <motion.div
              initial={{ clipPath: "circle(0% at 50% 50%)", opacity: 0, scale: 0.92 }}
              animate={
                scene >= 3
                  ? { clipPath: "circle(75% at 50% 50%)", opacity: 1, scale: 1 }
                  : { clipPath: "circle(0% at 50% 50%)", opacity: 0, scale: 0.92 }
              }
              transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
              className="relative mb-6"
            >
              <div className="w-28 h-28 sm:w-36 sm:h-36 rounded-full p-[2px] bg-gradient-to-br from-[#00d4ff] via-[#7c3aed] to-[#00d4ff] shadow-[0_0_40px_rgba(0,212,255,0.28)]">
                <img
                  src={PROFILE.photo.primary}
                  alt={PROFILE.name}
                  className="w-full h-full rounded-full object-cover object-top"
                />
              </div>
            </motion.div>

            {/* Full Name Masked Kinetic Reveal */}
            <div className="overflow-hidden mb-5">
              <motion.h1
                initial={{ y: "100%", opacity: 0 }}
                animate={scene >= 2 ? { y: "0%", opacity: 1 } : { y: "100%", opacity: 0 }}
                transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
                className="text-4xl sm:text-6xl md:text-7xl font-bold font-[family-name:--font-display] tracking-tight text-white"
              >
                SHIVAM SINGH
              </motion.h1>
            </div>

            {/* Scene 4: Staggered Professional Identity */}
            <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2 min-h-[2.5rem]">
              {IDENTITY_PILLARS.map((pillar, idx) => (
                <motion.span
                  key={pillar}
                  initial={{ opacity: 0, y: 10 }}
                  animate={scene >= 4 ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
                  transition={{ duration: 0.45, delay: scene >= 4 ? idx * 0.14 : 0 }}
                  className="font-mono text-xs sm:text-sm text-slate-300 flex items-center gap-3"
                >
                  <span>{pillar}</span>
                  {idx < IDENTITY_PILLARS.length - 1 && (
                    <span className="text-[#00d4ff]/60" aria-hidden="true">·</span>
                  )}
                </motion.span>
              ))}
            </div>
          </div>

          {/* Subtle Scene Progress Indicator */}
          <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex items-center gap-2">
            {[1, 2, 3, 4, 5].map((s) => (
              <span
                key={s}
                className={`h-1 rounded-full transition-all duration-500 ${
                  scene >= s ? "w-7 bg-[#00d4ff]" : "w-2 bg-white/20"
                }`}
              />
            ))}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

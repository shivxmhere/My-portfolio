import { useEffect, useState, useCallback } from "react";
import { motion, AnimatePresence } from "motion/react";
import { PROFILE } from "../data";

interface CinematicIntroProps {
  onComplete: () => void;
  forceReplay?: boolean;
}

const CALIBRATION_PILLARS = [
  "IIT Patna · CS & Data Analytics",
  "AI Systems & Safety Research",
  "Full-Stack Engineering",
];

export default function CinematicIntro({ onComplete, forceReplay = false }: CinematicIntroProps) {
  const [act, setAct] = useState<1 | 2 | 3 | 4>(1);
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

    setAct(1);
    setVisible(true);

    const t2 = window.setTimeout(() => setAct(2), 1400); // Editorial split + diagonal shutter
    const t3 = window.setTimeout(() => setAct(3), 3400); // Camera pull-back + calibration
    const t4 = window.setTimeout(() => setAct(4), 5800); // Spatial handoff into Hero
    const tDone = window.setTimeout(() => finishIntro(), 7800);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") finishIntro();
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      clearTimeout(t2);
      clearTimeout(t3);
      clearTimeout(t4);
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
          animate={{ opacity: act === 4 ? 0 : 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: act === 4 ? 1.6 : 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[1000] text-[var(--text-main)] flex flex-col justify-center overflow-hidden select-none"
        >
          {/* Backdrop layer that dissolves first during Act 4 handoff so Hero emerges underneath */}
          <motion.div
            aria-hidden="true"
            initial={{ opacity: 1 }}
            animate={{ opacity: act === 4 ? 0 : 0.96 }}
            transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-0 bg-[var(--bg-primary)]"
          />

          {/* Matching Hero Radial Light Origin (70% 35%) */}
          <motion.div
            aria-hidden="true"
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: act >= 1 ? 0.14 : 0, scale: act >= 3 ? 1 : 0.9 }}
            transition={{ duration: 1.5, ease: "easeOut" }}
            className="absolute inset-0 bg-[radial-gradient(circle_at_70%_35%,var(--accent-1)_0%,transparent_52%)] pointer-events-none"
          />

          {/* Act I: Horizon Line */}
          <motion.div
            aria-hidden="true"
            initial={{ scaleX: 0, opacity: 0 }}
            animate={{
              scaleX: act >= 1 ? 1 : 0,
              opacity: act >= 2 ? 0.18 : 0.65,
            }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
            className="absolute top-1/2 left-0 right-0 h-[1px] origin-left bg-gradient-to-r from-[var(--accent-1)] via-[var(--accent-2)] to-transparent pointer-events-none"
          />

          {/* Top Editorial Bar: Index & Skip Control */}
          <div className="absolute top-5 left-6 right-6 md:left-12 md:right-12 z-30 flex items-center justify-between">
            <motion.span
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6 }}
              className="font-mono text-[11px] tracking-[0.25em] uppercase text-[var(--text-muted)]"
            >
              00 // {PROFILE.name}
            </motion.span>

            <button
              type="button"
              onClick={finishIntro}
              className="px-4 py-1.5 rounded-full border border-[var(--card-border)] bg-[var(--card-bg)] backdrop-blur-md text-xs font-mono tracking-widest text-[var(--text-muted)] hover:text-[var(--accent-1)] hover:border-[var(--accent-1)] transition-colors"
            >
              Skip Intro →
            </button>
          </div>

          {/* Spatial Stage: Mirrors Hero's exact 12-column grid for seamless handoff */}
          <motion.div
            initial={{ scale: 1.04 }}
            animate={{ scale: act >= 3 ? 1 : 1.03 }}
            transition={{ duration: 2.2, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 max-w-7xl mx-auto w-full px-6 md:px-12 lg:px-24 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center"
          >
            {/* Left Column: Kinetic Split Typography */}
            <div className="lg:col-span-7 flex flex-col items-center lg:items-start text-center lg:text-left order-2 lg:order-1">
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: act >= 2 ? 1 : 0, y: act >= 2 ? 0 : 8 }}
                transition={{ duration: 0.6 }}
                className="font-mono text-xs tracking-[0.24em] uppercase text-[var(--accent-1)] mb-4"
              >
                The Maker · Digital Introduction
              </motion.div>

              <div className="overflow-hidden mb-1">
                <motion.div
                  initial={{ x: "-12%", opacity: 0 }}
                  animate={act >= 2 ? { x: "0%", opacity: 1 } : { x: "-12%", opacity: 0 }}
                  transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
                  className="text-5xl sm:text-6xl md:text-7xl xl:text-[82px] font-bold font-[family-name:--font-display] leading-[1.0] tracking-tighter text-[var(--text-main)]"
                >
                  SHIVAM
                </motion.div>
              </div>

              <div className="overflow-hidden mb-6">
                <motion.div
                  initial={{ x: "12%", opacity: 0 }}
                  animate={act >= 2 ? { x: "0%", opacity: 1 } : { x: "12%", opacity: 0 }}
                  transition={{ duration: 0.9, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
                  className="text-5xl sm:text-6xl md:text-7xl xl:text-[82px] font-bold font-[family-name:--font-display] leading-[1.0] tracking-tighter text-transparent bg-clip-text bg-[linear-gradient(135deg,var(--accent-1),var(--accent-2))]"
                >
                  SINGH
                </motion.div>
              </div>

              {/* Act III: Staggered Calibration Pillars */}
              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-x-4 gap-y-2 min-h-[2rem]">
                {CALIBRATION_PILLARS.map((item, idx) => (
                  <motion.span
                    key={item}
                    initial={{ opacity: 0, y: 10 }}
                    animate={act >= 3 ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
                    transition={{ duration: 0.45, delay: act >= 3 ? idx * 0.16 : 0 }}
                    className="font-mono text-xs sm:text-sm text-[var(--text-muted)] flex items-center gap-3"
                  >
                    <span>{item}</span>
                    {idx < CALIBRATION_PILLARS.length - 1 && (
                      <span className="text-[var(--accent-1)]" aria-hidden="true">·</span>
                    )}
                  </motion.span>
                ))}
              </div>
            </div>

            {/* Right Column: Diagonal Shutter Aperture Reveal matching Hero's rounded-3xl frame */}
            <div className="lg:col-span-5 flex justify-center lg:justify-end order-1 lg:order-2">
              <motion.div
                initial={{
                  clipPath: "polygon(0 0, 0 0, 0 100%, 0 100%)",
                  opacity: 0,
                }}
                animate={
                  act >= 2
                    ? {
                        clipPath: "polygon(0 0, 100% 0, 100% 100%, 0 100%)",
                        opacity: 1,
                      }
                    : {
                        clipPath: "polygon(0 0, 0 0, 0 100%, 0 100%)",
                        opacity: 0,
                      }
                }
                transition={{ duration: 1.25, ease: [0.16, 1, 0.3, 1] }}
                className="relative w-52 h-52 sm:w-64 sm:h-64 md:w-72 md:h-72 lg:w-80 lg:h-80 rounded-3xl p-[2px] bg-gradient-to-br from-[var(--accent-1)]/70 via-[var(--card-border)] to-[var(--accent-2)]/70 shadow-2xl"
              >
                <div className="w-full h-full rounded-[22px] overflow-hidden bg-[var(--bg-secondary)]">
                  <img
                    src={PROFILE.photo.primary}
                    alt={PROFILE.name}
                    className="w-full h-full object-cover object-top"
                  />
                </div>
              </motion.div>
            </div>
          </motion.div>

          {/* Act Progress Indicator */}
          <div className="absolute bottom-7 left-1/2 -translate-x-1/2 flex items-center gap-2 z-20">
            {[1, 2, 3, 4].map((step) => (
              <span
                key={step}
                className={`h-1 rounded-full transition-all duration-500 ${
                  act >= step ? "w-7 bg-[var(--accent-1)]" : "w-2 bg-[var(--card-border)]"
                }`}
              />
            ))}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

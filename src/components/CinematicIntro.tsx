import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { PROFILE } from "../data";

interface CinematicIntroProps {
  onComplete: () => void;
}

export default function CinematicIntro({ onComplete }: CinematicIntroProps) {
  const [stage, setStage] = useState(0);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const alreadySeen = sessionStorage.getItem("ss_intro_seen") === "1";

    if (prefersReduced || alreadySeen) {
      onComplete();
      return;
    }

    setVisible(true);
    const t1 = window.setTimeout(() => setStage(1), 1600);
    const t2 = window.setTimeout(() => setStage(2), 3800);
    const t3 = window.setTimeout(() => setStage(3), 6000);
    const t4 = window.setTimeout(() => {
      sessionStorage.setItem("ss_intro_seen", "1");
      setVisible(false);
      onComplete();
    }, 8500);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
      clearTimeout(t4);
    };
  }, [onComplete]);

  const handleSkip = () => {
    sessionStorage.setItem("ss_intro_seen", "1");
    setVisible(false);
    onComplete();
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          role="dialog"
          aria-label="Portfolio Introduction"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.6, ease: "easeInOut" } }}
          className="fixed inset-0 z-[1000] bg-[var(--bg-primary)] text-[var(--text-main)] flex flex-col items-center justify-center px-6 overflow-hidden"
        >
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,var(--accent-1)_0%,transparent_55%)] opacity-[0.07] pointer-events-none" />

          <button
            type="button"
            onClick={handleSkip}
            className="absolute top-6 right-6 z-20 px-4 py-2 rounded-full border border-[var(--card-border)] bg-[var(--card-bg)] text-xs font-mono tracking-widest text-[var(--text-muted)] hover:text-[var(--accent-1)] hover:border-[var(--accent-1)] transition-colors"
          >
            Skip Intro →
          </button>

          <div className="relative z-10 flex flex-col items-center text-center max-w-2xl">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: stage >= 1 ? 1 : 0.35, scale: 1 }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="w-28 h-28 md:w-36 md:h-36 rounded-full p-[2px] bg-gradient-to-br from-[var(--accent-1)] to-[var(--accent-2)] mb-6 shadow-[0_0_30px_rgba(0,212,255,0.2)]"
            >
              <img
                src={PROFILE.photo.primary}
                alt={PROFILE.name}
                className="w-full h-full rounded-full object-cover object-top"
              />
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="font-mono text-xs tracking-[0.25em] uppercase text-[var(--accent-1)] mb-3"
            >
              IIT Patna · CS &amp; Data Analytics
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: stage >= 1 ? 1 : 0.2, y: 0 }}
              transition={{ duration: 0.7 }}
              className="text-4xl md:text-6xl font-bold font-[family-name:--font-display] tracking-tight mb-4"
            >
              {PROFILE.name}
            </motion.h1>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: stage >= 2 ? 1 : 0 }}
              transition={{ duration: 0.6 }}
              className="font-mono text-sm md:text-base text-[var(--text-muted)] mb-3"
            >
              AI Systems · Multimodal Safety Research · Full-Stack Engineering
            </motion.p>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: stage >= 3 ? 1 : 0 }}
              transition={{ duration: 0.6 }}
              className="text-sm text-[var(--accent-1)] font-mono"
            >
              Entering Portfolio...
            </motion.p>
          </div>

          <div className="absolute bottom-10 w-48 h-[2px] bg-[var(--card-border)] rounded-full overflow-hidden">
            <motion.div
              initial={{ width: "0%" }}
              animate={{ width: "100%" }}
              transition={{ duration: 8.2, ease: "linear" }}
              className="h-full bg-[var(--accent-1)]"
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

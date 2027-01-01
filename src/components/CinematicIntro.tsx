import { useEffect, useState, useCallback, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { PROFILE } from "../data";
import "./CinematicIntro.css";

interface CinematicIntroProps {
  onComplete: () => void;
  forceReplay?: boolean;
  onSceneChange?: (scene: number) => void;
}

const EXPERTISE_ITEMS = [
  "Artificial Intelligence",
  "Data Science & Analytics",
  "Software Engineering",
  "Research & Innovation",
];

export default function CinematicIntro({
  onComplete,
  forceReplay = false,
  onSceneChange,
}: CinematicIntroProps) {
  const [scene, setScene] = useState<1 | 2 | 3 | 4 | 5 | 6>(1);
  const [visible, setVisible] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const sceneRef = useRef(1);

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
    sceneRef.current = scene;
    onSceneChange?.(scene);
  }, [scene, onSceneChange]);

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

    const t2 = window.setTimeout(() => setScene(2), 1500); // Energy formation
    const t3 = window.setTimeout(() => setScene(3), 3000); // Portrait reveal
    const t4 = window.setTimeout(() => setScene(4), 4500); // Identity reveal
    const t5 = window.setTimeout(() => setScene(5), 6000); // Expertise reveal
    const t6 = window.setTimeout(() => setScene(6), 7500); // Seamless portal transition
    const tDone = window.setTimeout(() => finishIntro(), 8900);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") finishIntro();
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      clearTimeout(t2);
      clearTimeout(t3);
      clearTimeout(t4);
      clearTimeout(t5);
      clearTimeout(t6);
      clearTimeout(tDone);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [forceReplay, finishIntro, onComplete]);

  // Lightweight converging particle field
  useEffect(() => {
    if (!visible) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let rafId = 0;
    const count = window.innerWidth < 640 ? 28 : 48;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();

    const particles = Array.from({ length: count }, (_, i) => {
      const angle = (i / count) * Math.PI * 2 + Math.random() * 0.3;
      const dist = Math.max(canvas.width, canvas.height) * (0.28 + Math.random() * 0.32);
      return {
        x: canvas.width / 2 + Math.cos(angle) * dist,
        y: canvas.height / 2 + Math.sin(angle) * dist,
        angle,
        orbitRadius: 95 + (i % 5) * 22,
        speed: 0.008 + (i % 4) * 0.003,
        size: 1.2 + (i % 3) * 0.7,
      };
    });

    const render = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const styles = getComputedStyle(document.documentElement);
      const accent1 = styles.getPropertyValue("--accent-1").trim() || "#d94e1f";
      const accent2 = styles.getPropertyValue("--accent-2").trim() || "#1e293b";
      const cx = canvas.width / 2;
      const cy = canvas.height * 0.38;
      const currentScene = sceneRef.current;

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.angle += p.speed;

        if (currentScene >= 2 && currentScene < 6) {
          const tx = cx + Math.cos(p.angle) * p.orbitRadius;
          const ty = cy + Math.sin(p.angle) * p.orbitRadius * 0.85;
          p.x += (tx - p.x) * 0.055;
          p.y += (ty - p.y) * 0.055;
        } else if (currentScene >= 6) {
          const tx = cx + Math.cos(p.angle) * (p.orbitRadius * 4.5);
          const ty = cy + Math.sin(p.angle) * (p.orbitRadius * 4.5);
          p.x += (tx - p.x) * 0.05;
          p.y += (ty - p.y) * 0.05;
        } else {
          p.x += Math.cos(p.angle) * 0.25;
          p.y += Math.sin(p.angle) * 0.25;
        }

        ctx.fillStyle = i % 2 === 0 ? accent1 : accent2;
        ctx.globalAlpha = currentScene >= 6 ? 0.12 : 0.38;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
      rafId = requestAnimationFrame(render);
    };

    window.addEventListener("resize", resize);
    rafId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
    };
  }, [visible]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.main
          role="dialog"
          aria-modal="true"
          aria-label="Cinematic Portfolio Introduction"
          initial={{ opacity: 1 }}
          animate={{
            opacity: scene === 6 ? 0 : 1,
            scale: scene === 6 ? 1.06 : 1,
          }}
          exit={{ opacity: 0 }}
          transition={{ duration: scene === 6 ? 1.3 : 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="ci-root"
        >
          <div className="ci-paper-grain" aria-hidden="true" />
          <canvas ref={canvasRef} className="ci-canvas" aria-hidden="true" />

          {/* Top Bar */}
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
              Skip Intro ↗
            </button>
          </div>

          {/* Scene 1: Curved Horizon Arc & Apex Flare */}
          <motion.div
            className="ci-horizon-wrap"
            aria-hidden="true"
            initial={{ opacity: 0, y: 24 }}
            animate={{
              opacity: scene >= 6 ? 0 : scene >= 1 ? 0.9 : 0,
              y: scene >= 1 ? 0 : 24,
            }}
            transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
          >
            <svg viewBox="0 0 1200 320" className="w-full h-full overflow-visible" fill="none">
              <defs>
                <radialGradient id="ci-apex-glow" cx="50%" cy="22%" r="48%">
                  <stop offset="0%" stopColor="var(--accent-1)" stopOpacity="0.45" />
                  <stop offset="55%" stopColor="var(--accent-1)" stopOpacity="0.08" />
                  <stop offset="100%" stopColor="var(--accent-1)" stopOpacity="0" />
                </radialGradient>
                <linearGradient id="ci-arc-stroke" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="var(--accent-1)" stopOpacity="0" />
                  <stop offset="30%" stopColor="var(--accent-1)" stopOpacity="0.65" />
                  <stop offset="50%" stopColor="var(--accent-1)" stopOpacity="1" />
                  <stop offset="70%" stopColor="var(--accent-2)" stopOpacity="0.65" />
                  <stop offset="100%" stopColor="var(--accent-2)" stopOpacity="0" />
                </linearGradient>
              </defs>
              <ellipse cx="600" cy="95" rx="340" ry="85" fill="url(#ci-apex-glow)" />
              <motion.path
                d="M 40 280 Q 600 -30 1160 280"
                stroke="url(#ci-arc-stroke)"
                strokeWidth="2"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: scene >= 1 ? 1 : 0 }}
                transition={{ duration: 1.3, ease: [0.16, 1, 0.3, 1] }}
              />
              <motion.circle
                cx="600"
                cy="125"
                r="5"
                fill="var(--accent-1)"
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: scene >= 1 ? 1 : 0, scale: scene >= 1 ? 1 : 0 }}
                transition={{ duration: 0.6, delay: 0.45 }}
              />
            </svg>
          </motion.div>

          {/* Center Stage: Monogram -> Portal -> Portrait + Identity + Expertise */}
          <motion.div
            initial={{ scale: 0.96 }}
            animate={{ scale: scene >= 6 ? 1.05 : scene >= 2 ? 1 : 0.96 }}
            transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 flex flex-col items-center text-center px-6 max-w-4xl w-full"
          >
            {/* Portal / Monogram / Portrait Stage */}
            <div className="ci-orbit-stage mb-7">
              {/* Scene 2+: Dual Orbital Trails */}
              <motion.div
                className="ci-orbit-ring ci-orbit-ring--primary"
                initial={{ opacity: 0, scale: 0.65 }}
                animate={{
                  opacity: scene >= 2 ? 0.9 : 0,
                  scale: scene >= 6 ? 1.65 : scene >= 2 ? 1 : 0.65,
                }}
                transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
              />
              <motion.div
                className="ci-orbit-ring ci-orbit-ring--tilted"
                initial={{ opacity: 0, scale: 0.5 }}
                animate={{
                  opacity: scene >= 2 ? 0.75 : 0,
                  scale: scene >= 6 ? 1.7 : scene >= 2 ? 1 : 0.5,
                  rotate: scene >= 2 ? 18 : 0,
                }}
                transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
              />

              {/* Scene 1–2: Geometric 'S' Monogram */}
              <motion.div
                initial={{ opacity: 0, scale: 0.75 }}
                animate={{
                  opacity: scene === 1 ? 1 : scene === 2 ? 0.15 : 0,
                  scale: scene >= 2 ? 1.25 : 1,
                }}
                transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
                className="absolute inset-0 flex items-center justify-center pointer-events-none"
              >
                <svg viewBox="0 0 120 120" className="w-24 h-24 sm:w-28 sm:h-28" fill="none">
                  <motion.path
                    d="M 86 28 H 48 L 32 44 L 48 60 H 72 L 88 76 L 72 92 H 34"
                    stroke="var(--accent-1)"
                    strokeWidth="6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
                  />
                </svg>
              </motion.div>

              {/* Scene 3+: Real Portrait Iris Reveal */}
              <motion.div
                initial={{ clipPath: "circle(0% at 50% 50%)", opacity: 0, scale: 0.9 }}
                animate={
                  scene >= 3
                    ? { clipPath: "circle(50% at 50% 50%)", opacity: 1, scale: 1 }
                    : { clipPath: "circle(0% at 50% 50%)", opacity: 0, scale: 0.9 }
                }
                transition={{ duration: 1.15, ease: [0.16, 1, 0.3, 1] }}
                className="relative w-full h-full rounded-full p-[3px] bg-gradient-to-br from-[var(--accent-1)] to-[var(--accent-2)] shadow-2xl"
              >
                <div className="w-full h-full rounded-full overflow-hidden bg-[var(--bg-secondary)]">
                  <img
                    src={PROFILE.photo.primary}
                    alt={PROFILE.name}
                    loading="eager"
                    decoding="async"
                    className="w-full h-full object-cover object-[50%_20%]"
                  />
                </div>
              </motion.div>
            </div>

            {/* Scene 4: Identity Reveal */}
            <div className="overflow-hidden mb-2">
              <motion.h1
                initial={{ y: "100%", opacity: 0 }}
                animate={scene >= 4 ? { y: "0%", opacity: 1 } : { y: "100%", opacity: 0 }}
                transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                className="text-4xl sm:text-6xl md:text-7xl font-bold font-[family-name:--font-display] tracking-tight text-[var(--text-main)]"
              >
                SHIVAM{" "}
                <span className="text-[var(--accent-1)]">SINGH</span>
              </motion.h1>
            </div>

            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={scene >= 4 ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
              transition={{ duration: 0.6, delay: 0.18 }}
              className="font-mono text-xs sm:text-sm text-[var(--text-muted)] tracking-wider mb-1"
            >
              Data Analyst · CS &amp; Data Analytics
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 8 }}
              animate={scene >= 4 ? { opacity: 1, y: 0 } : { opacity: 0, y: 8 }}
              transition={{ duration: 0.55, delay: 0.3 }}
              className="font-mono text-[11px] sm:text-xs tracking-[0.28em] uppercase text-[var(--accent-1)] font-semibold mb-6"
            >
              IIT PATNA
            </motion.p>

            {/* Scene 5: Expertise Pills */}
            <div className="ci-expertise-grid min-h-[2.75rem]">
              {EXPERTISE_ITEMS.map((item, idx) => (
                <motion.span
                  key={item}
                  initial={{ opacity: 0, y: 12 }}
                  animate={scene >= 5 ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
                  transition={{ duration: 0.45, delay: scene >= 5 ? idx * 0.12 : 0 }}
                  className="ci-expertise-pill"
                >
                  {item}
                </motion.span>
              ))}
            </div>
          </motion.div>

          {/* Scene Progress Dots */}
          <div className="absolute bottom-7 left-1/2 -translate-x-1/2 flex items-center gap-2 z-20">
            {[1, 2, 3, 4, 5, 6].map((s) => (
              <span
                key={s}
                className={`h-1 rounded-full transition-all duration-400 ${
                  scene >= s ? "w-6 bg-[var(--accent-1)]" : "w-2 bg-[var(--card-border)]"
                }`}
              />
            ))}
          </div>
        </motion.main>
      )}
    </AnimatePresence>
  );
}

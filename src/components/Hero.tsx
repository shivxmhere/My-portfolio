import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'motion/react';
import HeroParticles from './HeroParticles';
import Typed from 'typed.js';
import { PROFILE } from '../data';

function Typewriter({ words }: { words: string[] }) {
  const el = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    if (!el.current) return;
    const typed = new Typed(el.current, {
      strings: words,
      typeSpeed: 45,
      backSpeed: 28,
      backDelay: 2200,
      loop: true,
      cursorChar: '_',
      showCursor: true,
    });

    return () => {
      typed.destroy();
    };
  }, [words]);

  return (
    <span className="text-[var(--text-main)] font-mono text-lg md:text-2xl inline-block min-h-[2rem]">
      <span className="text-[var(--accent-1)]">{">"}</span> <span ref={el}></span>
    </span>
  );
}

const DETERMINISTIC_TAGS = [
  { label: "Python", left: "8%", top: "20%", dur: 16 },
  { label: "LangGraph", left: "78%", top: "18%", dur: 19 },
  { label: "FastAPI", left: "14%", top: "74%", dur: 18 },
  { label: "Docker", left: "82%", top: "70%", dur: 17 },
  { label: "VectorDB", left: "6%", top: "48%", dur: 20 },
  { label: "Next.js", left: "86%", top: "44%", dur: 15 },
];

export default function Hero() {
  const MagneticButton = ({
    children,
    className = "",
    href,
    outlined = false,
    target,
  }: {
    children: React.ReactNode;
    className?: string;
    href: string;
    outlined?: boolean;
    target?: string;
  }) => {
    const ref = useRef<HTMLAnchorElement>(null);
    const [position, setPosition] = useState({ x: 0, y: 0 });

    const handleMouse = (e: React.MouseEvent<HTMLAnchorElement>) => {
      if (!ref.current) return;
      const { clientX, clientY } = e;
      const { height, width, left, top } = ref.current.getBoundingClientRect();
      setPosition({
        x: (clientX - (left + width / 2)) * 0.16,
        y: (clientY - (top + height / 2)) * 0.16,
      });
    };

    return (
      <motion.a
        ref={ref}
        href={href}
        target={target}
        rel={target === "_blank" ? "noopener noreferrer" : undefined}
        onMouseMove={handleMouse}
        onMouseLeave={() => setPosition({ x: 0, y: 0 })}
        animate={{ x: position.x, y: position.y }}
        transition={{ type: "spring", stiffness: 150, damping: 15, mass: 0.1 }}
        className={`px-7 py-3.5 rounded-md text-[13px] font-mono font-bold tracking-widest transition-colors duration-300 relative overflow-hidden ${
          outlined
            ? "border border-[var(--accent-1)] text-[var(--accent-1)] bg-transparent hover:bg-[var(--accent-1)] hover:text-[var(--bg-primary)]"
            : "bg-[var(--accent-1)] text-[var(--bg-primary)] hover:shadow-[0_0_24px_rgba(0,212,255,0.35)]"
        } ${className}`}
      >
        <span className="relative z-10">{children}</span>
      </motion.a>
    );
  };

  return (
    <section
      id="hero"
      aria-label="Introduction"
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden w-full bg-[var(--bg-primary)] text-[var(--text-main)] pt-24 pb-16 px-6"
    >
      <HeroParticles />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,var(--accent-1)_0%,transparent_55%)] opacity-[0.04] pointer-events-none" />

      {/* Deterministic ambient engineering tags */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden hidden lg:block">
        {DETERMINISTIC_TAGS.map((tag, i) => (
          <motion.div
            key={tag.label}
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.08, y: [0, i % 2 === 0 ? -18 : 18, 0] }}
            transition={{
              opacity: { delay: 0.8 + i * 0.1, duration: 0.6 },
              y: { duration: tag.dur, repeat: Infinity, ease: "easeInOut" },
            }}
            className="absolute text-3xl xl:text-4xl font-mono font-bold text-[var(--accent-1)] select-none"
            style={{ left: tag.left, top: tag.top }}
          >
            {tag.label}
          </motion.div>
        ))}
      </div>

      <div className="z-10 flex flex-col items-center text-center max-w-4xl mx-auto">
        {/* Authentic Personal Portrait */}
        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="relative mb-7"
        >
          <div className="w-28 h-28 md:w-36 md:h-36 rounded-full p-[2px] bg-gradient-to-br from-[var(--accent-1)] to-[var(--accent-2)] shadow-[0_0_32px_rgba(0,212,255,0.2)]">
            <img
              src={PROFILE.photo.primary}
              alt="Shivam Singh — IIT Patna"
              className="w-full h-full rounded-full object-cover object-top"
            />
          </div>
          <span className="absolute -bottom-2 left-1/2 -translate-x-1/2 px-3 py-0.5 rounded-full bg-[var(--bg-secondary)] border border-[var(--card-border)] text-[10px] font-mono tracking-widest uppercase text-[var(--accent-1)] whitespace-nowrap">
            IIT Patna · Sem 4
          </span>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.15 }}
          className="text-[var(--accent-1)] font-mono text-[12px] tracking-[0.22em] uppercase mb-4"
        >
          {"// 01. engineer · researcher · builder"}
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
          className="text-5xl sm:text-7xl md:text-[84px] font-[family-name:--font-display] font-bold leading-[1.05] tracking-tighter mb-5"
        >
          <span className="inline-block text-transparent bg-clip-text bg-[linear-gradient(135deg,var(--text-main),var(--accent-1),var(--accent-2))] bg-[length:200%_100%] animate-shimmer">
            SHIVAM SINGH
          </span>
        </motion.h1>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.45 }}
          className="mb-6 flex justify-center items-center w-full"
        >
          <Typewriter words={PROFILE.roles} />
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.55 }}
          className="text-base md:text-lg text-[var(--text-muted)] max-w-2xl leading-relaxed mb-10"
        >
          Building practical AI systems, multi-agent pipelines, and full-stack software — from multimodal safety research at IIT Indore to AgriTech and legal-aid platforms.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.7 }}
          className="flex flex-wrap items-center justify-center gap-4"
        >
          <MagneticButton href="#projects" outlined={false}>
            Explore Work ↓
          </MagneticButton>
          <MagneticButton href={PROFILE.resumePath} outlined={true} target="_blank">
            Resume PDF ↗
          </MagneticButton>
          <MagneticButton href="#contact" outlined={true}>
            Get in Touch
          </MagneticButton>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4, duration: 0.8 }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center pointer-events-none"
      >
        <motion.span
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
          className="text-[var(--accent-1)] text-xl font-mono"
        >
          ↓
        </motion.span>
      </motion.div>
    </section>
  );
}

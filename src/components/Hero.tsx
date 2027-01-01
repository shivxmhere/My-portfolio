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
      typeSpeed: 42,
      backSpeed: 24,
      backDelay: 2400,
      loop: true,
      cursorChar: '_',
      showCursor: true,
    });

    return () => {
      typed.destroy();
    };
  }, [words]);

  return (
    <span className="text-[var(--text-muted)] font-mono text-sm sm:text-base inline-block min-h-[1.5rem]">
      <span className="text-[var(--accent-1)] mr-1.5">{">"}</span>
      <span ref={el}></span>
    </span>
  );
}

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
        x: (clientX - (left + width / 2)) * 0.14,
        y: (clientY - (top + height / 2)) * 0.14,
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
        transition={{ type: "spring", stiffness: 160, damping: 16, mass: 0.1 }}
        className={`px-6 py-3.5 rounded-md text-xs font-mono font-bold tracking-widest uppercase transition-all duration-200 relative overflow-hidden ${
          outlined
            ? "border border-[var(--card-border)] bg-[var(--card-bg)] text-[var(--text-main)] hover:border-[var(--accent-1)] hover:text-[var(--accent-1)]"
            : "bg-[var(--accent-1)] text-[var(--bg-primary)] hover:opacity-90 shadow-sm"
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
      className="relative min-h-screen flex flex-col justify-center overflow-hidden w-full bg-[var(--bg-primary)] text-[var(--text-main)] pt-28 pb-20 px-6 md:px-12 lg:px-24"
    >
      <HeroParticles />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_35%,var(--accent-1)_0%,transparent_52%)] opacity-[0.06] pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
        {/* Left: Editorial Identity & Typography */}
        <div className="lg:col-span-7 flex flex-col items-center lg:items-start text-center lg:text-left order-2 lg:order-1">
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-[var(--card-bg)] border border-[var(--card-border)] text-[var(--accent-1)] font-mono text-xs tracking-widest uppercase mb-6"
          >
            <span className="w-2 h-2 rounded-full bg-[var(--accent-1)]" />
            IIT Patna · CS &amp; Data Analytics (Sem 4)
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="text-5xl sm:text-6xl md:text-7xl xl:text-[82px] font-[family-name:--font-display] font-bold leading-[1.02] tracking-tighter mb-5"
          >
            <span className="text-transparent bg-clip-text bg-[linear-gradient(135deg,var(--text-main)_35%,var(--accent-1)_75%,var(--accent-2))]">
              SHIVAM SINGH
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-lg md:text-xl text-[var(--text-main)] font-medium max-w-2xl leading-relaxed mb-3"
          >
            Building AI systems, multi-agent pipelines, and full-stack software grounded in real engineering and safety research.
          </motion.p>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="mb-8"
          >
            <Typewriter words={PROFILE.roles} />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="flex flex-wrap items-center justify-center lg:justify-start gap-4"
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

        {/* Right: Authentic Portrait Framing */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.75, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-5 flex justify-center lg:justify-end order-1 lg:order-2"
        >
          <div className="relative w-52 h-52 sm:w-64 sm:h-64 md:w-72 md:h-72 lg:w-80 lg:h-80">
            <div
              aria-hidden="true"
              className="absolute -inset-3 rounded-3xl bg-gradient-to-br from-[var(--accent-1)]/25 via-transparent to-[var(--accent-2)]/25 blur-xl"
            />
            <div className="relative w-full h-full rounded-3xl p-[2px] bg-gradient-to-br from-[var(--accent-1)]/70 via-[var(--card-border)] to-[var(--accent-2)]/70 shadow-2xl">
              <div className="w-full h-full rounded-[22px] overflow-hidden bg-[var(--bg-secondary)]">
                <img
                  src={PROFILE.photo.primary}
                  alt="Shivam Singh — IIT Patna"
                  loading="eager"
                  decoding="async"
                  className="w-full h-full object-cover object-[50%_20%]"
                />
              </div>
            </div>
            <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 px-4 py-1.5 rounded-full bg-[var(--bg-secondary)] border border-[var(--card-border)] shadow-md text-[11px] font-mono text-[var(--text-main)] whitespace-nowrap">
              CPI <span className="text-[var(--accent-1)] font-bold">9.25</span> · Builder &amp; Researcher
            </div>
          </div>
        </motion.div>
      </div>

      {/* Scroll Cue */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.1, duration: 0.7 }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 hidden sm:flex flex-col items-center gap-1 pointer-events-none"
      >
        <span className="text-[10px] font-mono tracking-widest uppercase text-[var(--text-muted)]">Scroll</span>
        <motion.span
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
          className="text-[var(--accent-1)] text-base font-mono"
        >
          ↓
        </motion.span>
      </motion.div>
    </section>
  );
}

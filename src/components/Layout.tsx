import React, { useEffect } from 'react';
import Lenis from 'lenis';
import CustomCursor from './CustomCursor';
import ThemeSwitcher from './ThemeSwitcher';
import { motion } from 'motion/react';

interface LayoutProps {
  children: React.ReactNode;
}

export default function Layout({ children }: LayoutProps) {
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const lenis = new Lenis({
      duration: 1.1,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 2,
    });

    let rafId = 0;
    function raf(time: number) {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    }
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, []);

  return (
    <div className="bg-[var(--bg-primary)] text-[var(--text-main)] min-h-screen font-sans selection:bg-[var(--accent-1)] selection:text-[var(--bg-primary)]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[2000] focus:px-4 focus:py-2 focus:rounded-md focus:bg-[var(--accent-1)] focus:text-[var(--bg-primary)] focus:font-mono focus:text-xs"
      >
        Skip to content
      </a>
      <CustomCursor />
      <div className="fixed right-5 top-1/2 -translate-y-1/2 z-40 hidden md:flex">
        <ThemeSwitcher />
      </div>
      <motion.main
        id="main-content"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.4 }}
      >
        {children}
      </motion.main>
    </div>
  );
}

import React, { useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronUp, RotateCcw } from 'lucide-react';
import { PROFILE } from '../data';

function BinaryRain() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let isVisible = false;
    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = 240;
    };
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    const chars = '01';
    const fontSize = 14;
    const columns = Math.floor(canvas.width / fontSize);
    const drops = Array(columns).fill(1);

    const draw = () => {
      if (!isVisible || document.hidden) return;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.font = `${fontSize}px monospace`;
      const accent1 = getComputedStyle(document.documentElement).getPropertyValue('--accent-1').trim() || '#00d4ff';
      ctx.fillStyle = accent1;
      ctx.globalAlpha = 0.06;

      for (let i = 0; i < drops.length; i++) {
        const text = chars[Math.floor(Math.random() * chars.length)];
        ctx.fillText(text, i * fontSize, drops[i] * fontSize);
        if (drops[i] * fontSize > canvas.height && Math.random() > 0.975) {
          drops[i] = 0;
        }
        drops[i]++;
      }
    };

    const observer = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? false;
      },
      { threshold: 0.05 }
    );
    observer.observe(canvas);

    const interval = setInterval(draw, 60);
    return () => {
      observer.disconnect();
      clearInterval(interval);
      window.removeEventListener('resize', resizeCanvas);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="absolute inset-0 w-full h-full pointer-events-none z-0 opacity-60"
    />
  );
}

interface FooterProps {
  onReplayIntro?: () => void;
}

export default function Footer({ onReplayIntro }: FooterProps) {
  const [showTopBtn, setShowTopBtn] = React.useState(false);

  React.useEffect(() => {
    const handleScroll = () => setShowTopBtn(window.scrollY > 500);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative bg-[var(--bg-secondary)] text-[var(--text-main)] border-t border-[var(--card-border)] py-12 overflow-hidden flex flex-col items-center justify-center">
      <BinaryRain />

      <div className="relative z-10 flex flex-col items-center justify-center max-w-7xl mx-auto px-6 text-center gap-4">
        <h3 className="text-lg md:text-xl font-[family-name:--font-display] font-bold tracking-tight">
          Designed &amp; Built by {PROFILE.name} &copy; 2027
        </h3>

        <p className="font-mono text-xs text-[var(--accent-1)] tracking-widest uppercase">
          {PROFILE.institution} — {PROFILE.degree}
        </p>

        <div className="flex flex-wrap items-center justify-center gap-5 text-xs font-mono text-[var(--text-muted)] pt-2">
          <a href={PROFILE.links.github} target="_blank" rel="noopener noreferrer" className="hover:text-[var(--accent-1)] transition-colors">
            GitHub
          </a>
          <a href={PROFILE.links.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-[var(--accent-1)] transition-colors">
            LinkedIn
          </a>
          <a href={`mailto:${PROFILE.links.emailPrimary}`} className="hover:text-[var(--accent-1)] transition-colors">
            {PROFILE.links.emailPrimary}
          </a>
          <a href={PROFILE.resumePath} target="_blank" rel="noopener noreferrer" className="hover:text-[var(--accent-1)] transition-colors">
            Resume PDF
          </a>
          {onReplayIntro && (
            <button
              type="button"
              onClick={onReplayIntro}
              className="inline-flex items-center gap-1.5 text-[var(--accent-1)] hover:underline"
            >
              <RotateCcw size={12} /> Replay Intro
            </button>
          )}
        </div>
      </div>

      <AnimatePresence>
        {showTopBtn && (
          <motion.button
            type="button"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 16 }}
            onClick={scrollToTop}
            className="fixed bottom-6 left-6 z-40 p-3 bg-[var(--card-bg)] border border-[var(--card-border)] hover:border-[var(--accent-1)] rounded-full text-[var(--accent-1)] backdrop-blur-md transition-colors shadow-lg"
            aria-label="Scroll to top"
          >
            <ChevronUp size={20} />
          </motion.button>
        )}
      </AnimatePresence>
    </footer>
  );
}

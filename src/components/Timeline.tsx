import { useRef } from 'react';
import { motion, useScroll, useSpring } from 'motion/react';
import { ExternalLink } from 'lucide-react';
import { EXPERIENCES, BUILD_MILESTONES, type ExperienceItem } from '../data';

export default function Timeline() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start center', 'end center'],
  });

  const scaleY = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <section id="journey" aria-labelledby="journey-heading" className="relative py-28 px-6 md:px-12 lg:px-24 bg-[var(--bg-secondary)] text-[var(--text-main)] overflow-hidden">
      <div className="relative z-10 max-w-7xl mx-auto">
        <div className="mb-20 text-center md:text-left">
          <span className="text-[var(--accent-1)] font-mono text-[13px] tracking-widest">// 06. journey</span>
          <h2 id="journey-heading" className="text-4xl md:text-[48px] font-bold tracking-tighter mt-2 font-[family-name:--font-display]">
            Experience &amp; Education
          </h2>
        </div>

        <div ref={containerRef} className="relative max-w-5xl mx-auto flex flex-col items-center">
          <div className="absolute left-1/2 top-0 bottom-0 w-[2px] bg-[var(--card-border)] -translate-x-1/2 hidden md:block">
            <motion.div
              style={{ scaleY, transformOrigin: 'top' }}
              className="absolute top-0 left-0 w-full h-full bg-[var(--accent-1)] z-0"
            />
          </div>

          <div className="w-full flex flex-col gap-12 md:gap-20">
            {EXPERIENCES.map((exp, index) => {
              const isEven = index % 2 === 0;
              return (
                <div key={exp.id} className="relative flex flex-col md:flex-row items-center w-full group">
                  <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-10 hidden md:flex items-center justify-center">
                    <div className="w-4 h-4 rounded-full bg-[var(--bg-primary)] border-4 border-[var(--accent-1)]" />
                  </div>

                  <div className="w-full md:w-1/2 flex justify-end md:pr-12">
                    {isEven && <TimelineCard exp={exp} side="right" />}
                  </div>

                  <div className="w-full md:w-1/2 flex justify-start md:pl-12">
                    {!isEven && <TimelineCard exp={exp} side="left" />}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* From the Field — Verified LinkedIn & Hackathon Build Notes */}
        <div className="mt-24 pt-14 border-t border-[var(--card-border)]">
          <div className="mb-8">
            <span className="text-[var(--accent-1)] font-mono text-xs tracking-widest uppercase">
              From the Field
            </span>
            <h3 className="text-2xl md:text-3xl font-bold font-[family-name:--font-display] mt-1">
              Selected Build Notes &amp; Community Milestones
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {BUILD_MILESTONES.map((m) => (
              <div
                key={m.id}
                className="p-6 rounded-xl bg-[var(--bg-primary)] border border-[var(--card-border)] flex flex-col justify-between hover:border-[var(--accent-1)]/60 transition-colors"
              >
                <div>
                  <div className="text-[11px] font-mono text-[var(--accent-1)] mb-2">{m.date} · {m.context}</div>
                  <h4 className="font-bold font-[family-name:--font-display] text-base mb-2">{m.title}</h4>
                  <p className="text-xs text-[var(--text-muted)] leading-relaxed mb-4">{m.summary}</p>
                </div>
                <a
                  href={m.linkUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-mono text-[var(--accent-1)] hover:underline"
                >
                  {m.linkLabel} <ExternalLink size={12} />
                </a>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function TimelineCard({ exp, side }: { exp: ExperienceItem; side: 'left' | 'right' }) {
  return (
    <motion.article
      initial={{ opacity: 0, x: side === 'left' ? 30 : -30 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.5 }}
      className="w-full bg-[var(--card-bg)] border border-[var(--card-border)] rounded-2xl p-7 backdrop-blur-sm hover:border-[var(--accent-1)]/60 transition-colors relative"
    >
      <div className="flex items-center justify-between gap-3 mb-4">
        <span className="inline-block px-3 py-1 rounded-full bg-[var(--accent-1)]/10 text-[var(--accent-1)] font-mono text-xs border border-[var(--accent-1)]/20">
          {exp.period}
        </span>
        <span className="text-2xl opacity-70" aria-hidden="true">{exp.icon}</span>
      </div>

      <h3 className="text-xl font-bold font-[family-name:--font-display] text-[var(--text-main)] mb-1">
        {exp.organization}
      </h3>
      <h4 className="text-base font-mono text-[var(--accent-1)] mb-3">
        {exp.role}
      </h4>

      <p className="text-sm text-[var(--text-muted)] leading-relaxed">
        {exp.summary}
      </p>

      {exp.bullets.length > 0 && (
        <ul className="mt-4 space-y-2">
          {exp.bullets.map((bullet, i) => (
            <li key={i} className="flex items-start gap-2.5 text-[var(--text-muted)] text-xs md:text-sm leading-relaxed">
              <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[var(--accent-1)] flex-shrink-0" />
              <span>{bullet}</span>
            </li>
          ))}
        </ul>
      )}

      {exp.tags.length > 0 && (
        <div className="mt-5 flex flex-wrap gap-2">
          {exp.tags.map((tag) => (
            <span key={tag} className="px-2.5 py-0.5 text-[11px] font-mono rounded-full bg-[var(--bg-primary)] text-[var(--text-muted)] border border-[var(--card-border)]">
              {tag}
            </span>
          ))}
        </div>
      )}
    </motion.article>
  );
}

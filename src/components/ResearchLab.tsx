import type { ReactNode } from 'react';
import { motion } from 'motion/react';
import { Microscope, FlaskConical, Compass } from 'lucide-react';
import { RESEARCH_TRACKS, type ResearchTrack } from '../data';

const STATUS_BADGE: Record<ResearchTrack['status'], { label: string; icon: ReactNode }> = {
  completed: { label: 'Completed Work', icon: <Microscope size={14} /> },
  'active-exploration': { label: 'Active Exploration', icon: <FlaskConical size={14} /> },
  'future-interest': { label: 'Future Interest', icon: <Compass size={14} /> },
};

export default function ResearchLab() {
  return (
    <section id="research" aria-labelledby="research-heading" className="relative py-28 px-6 md:px-12 lg:px-24 bg-[var(--bg-primary)] text-[var(--text-main)] overflow-hidden">
      <div className="relative z-10 max-w-7xl mx-auto">
        <div className="mb-14">
          <span className="text-[var(--accent-1)] font-mono text-[13px] tracking-widest">// 05. research_lab</span>
          <h2 id="research-heading" className="text-4xl md:text-[48px] font-bold tracking-tighter mt-2 font-[family-name:--font-display]">
            Research &amp; Intelligence Lab
          </h2>
          <p className="text-[var(--text-muted)] text-base md:text-lg mt-3 max-w-3xl">
            Technical exploration across multimodal AI safety, hybrid retrieval, and multi-agent verification — clearly separating completed research, active engineering prototypes, and future directions.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {RESEARCH_TRACKS.map((track, idx) => {
            const badge = STATUS_BADGE[track.status];
            return (
              <motion.article
                key={track.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                className="rounded-2xl bg-[var(--card-bg)] border border-[var(--card-border)] p-7 flex flex-col justify-between hover:border-[var(--accent-1)]/60 transition-colors"
              >
                <div>
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-mono bg-[var(--bg-secondary)] border border-[var(--card-border)] text-[var(--accent-1)] mb-4">
                    {badge.icon}
                    {badge.label}
                  </span>
                  <h3 className="text-xl font-bold font-[family-name:--font-display] mb-2">{track.title}</h3>
                  <p className="text-sm text-[var(--text-muted)] mb-4 leading-relaxed">{track.summary}</p>
                  <ul className="space-y-2 mb-6">
                    {track.details.map((d, i) => (
                      <li key={i} className="flex items-start gap-2.5 text-sm text-[var(--text-muted)]">
                        <span className="mt-2 w-1.5 h-1.5 rounded-full bg-[var(--accent-1)] flex-shrink-0" />
                        <span>{d}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="flex flex-wrap gap-2">
                  {track.tags.map((tag) => (
                    <span key={tag} className="px-2.5 py-1 rounded-md text-[11px] font-mono bg-[var(--bg-primary)] border border-[var(--card-border)] text-[var(--text-muted)]">
                      {tag}
                    </span>
                  ))}
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

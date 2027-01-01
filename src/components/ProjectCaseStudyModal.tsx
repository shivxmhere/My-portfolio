import { useEffect } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'motion/react';
import { X, Github, ExternalLink, AlertTriangle, Users, User } from 'lucide-react';
import type { ProjectRecord } from '../data';

interface ProjectCaseStudyModalProps {
  project: ProjectRecord | null;
  onClose: () => void;
}

export default function ProjectCaseStudyModal({ project, onClose }: ProjectCaseStudyModalProps) {
  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [project, onClose]);

  if (typeof document === 'undefined') return null;

  return createPortal(
    <AnimatePresence>
      {project && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="case-study-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[1000] bg-black/75 backdrop-blur-md flex items-center justify-center p-4 md:p-8"
        >
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.97 }}
            transition={{ duration: 0.25 }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-3xl max-h-[88vh] overflow-y-auto rounded-2xl bg-[var(--bg-secondary)] border border-[var(--card-border)] p-6 md:p-10 text-[var(--text-main)] shadow-2xl"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close case study"
              className="sticky top-0 float-right p-2 rounded-full bg-[var(--bg-primary)] border border-[var(--card-border)] text-[var(--text-muted)] hover:text-[var(--accent-1)] hover:border-[var(--accent-1)] transition-colors"
            >
              <X size={20} />
            </button>

            <div className="flex flex-wrap items-center gap-2 mb-4">
              <span className="px-3 py-1 rounded-full text-[11px] font-mono uppercase bg-[var(--accent-1)]/10 text-[var(--accent-1)] border border-[var(--accent-1)]/25">
                {project.status.replace('-', ' ')}
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-mono bg-[var(--bg-primary)] border border-[var(--card-border)] text-[var(--text-muted)]">
                {project.attribution === 'team' ? <Users size={12} /> : <User size={12} />}
                {project.role}
              </span>
            </div>

            <h3 id="case-study-title" className="text-3xl md:text-4xl font-bold font-[family-name:--font-display] mb-2">
              {project.name}
            </h3>
            <p className="text-base text-[var(--accent-1)] font-mono mb-6">{project.tagline}</p>

            {project.milestone && (
              <div className="mb-6 px-4 py-3 rounded-xl bg-[var(--bg-primary)] border border-[var(--card-border)] text-sm font-mono text-[var(--text-main)]">
                {project.milestone}
              </div>
            )}

            <div className="space-y-6 text-sm md:text-base leading-relaxed">
              <div>
                <h4 className="font-mono text-xs uppercase tracking-widest text-[var(--accent-1)] mb-2">Problem Statement</h4>
                <p className="text-[var(--text-muted)]">{project.problemStatement}</p>
              </div>

              <div>
                <h4 className="font-mono text-xs uppercase tracking-widest text-[var(--accent-1)] mb-2">Architecture</h4>
                <p className="text-[var(--text-muted)]">{project.architectureSummary}</p>
              </div>

              <div>
                <h4 className="font-mono text-xs uppercase tracking-widest text-[var(--accent-1)] mb-2">Verified Implementation</h4>
                <ul className="space-y-2">
                  {project.implementedFunctionality.map((item, i) => (
                    <li key={i} className="flex items-start gap-2.5 text-[var(--text-muted)]">
                      <span className="mt-2 w-1.5 h-1.5 rounded-full bg-[var(--accent-1)] flex-shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="font-mono text-xs uppercase tracking-widest text-[var(--accent-1)] mb-2">Engineering Decisions &amp; Challenges</h4>
                <ul className="space-y-2">
                  {[...project.engineeringDecisions, ...project.challenges].map((item, i) => (
                    <li key={i} className="flex items-start gap-2.5 text-[var(--text-muted)]">
                      <span className="mt-2 w-1.5 h-1.5 rounded-full bg-[var(--accent-2)] flex-shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {project.limitations && project.limitations.length > 0 && (
                <div className="p-4 rounded-xl bg-[var(--bg-primary)] border border-[var(--card-border)]">
                  <h4 className="font-mono text-xs uppercase tracking-widest text-amber-400 mb-2 flex items-center gap-2">
                    <AlertTriangle size={14} /> Scope &amp; Limitations
                  </h4>
                  <ul className="space-y-1.5 text-xs md:text-sm text-[var(--text-muted)]">
                    {project.limitations.map((lim, i) => (
                      <li key={i}>• {lim}</li>
                    ))}
                  </ul>
                </div>
              )}

              {project.disclaimer && (
                <p className="text-xs font-mono text-amber-300/90 border-l-2 border-amber-400 pl-3 py-1">
                  Disclaimer: {project.disclaimer}
                </p>
              )}

              <div>
                <h4 className="font-mono text-xs uppercase tracking-widest text-[var(--accent-1)] mb-2">Tech Stack</h4>
                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1 rounded-full text-xs font-mono bg-[var(--bg-primary)] border border-[var(--card-border)] text-[var(--text-main)]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-[var(--card-border)] flex flex-wrap gap-4">
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md border border-[var(--card-border)] hover:border-[var(--accent-1)] hover:text-[var(--accent-1)] font-mono text-xs transition-colors"
              >
                <Github size={16} /> View Repository ({project.canonicalRepo})
              </a>
              {project.liveDemoUrl && (
                <a
                  href={project.liveDemoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md bg-[var(--accent-1)] text-[var(--bg-primary)] font-mono text-xs font-bold transition-opacity hover:opacity-90"
                >
                  <ExternalLink size={16} /> Open Live Demo
                </a>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
}

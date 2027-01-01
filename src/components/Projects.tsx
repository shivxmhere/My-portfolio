import React, { useState, lazy, Suspense } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Github, ExternalLink, Search, ArrowUpRight, Users, User } from 'lucide-react';
import { FLAGSHIP_PROJECTS, ARCHIVE_PROJECTS, type ProjectRecord, type ProjectCategory } from '../data';

const ProjectCaseStudyModal = lazy(() => import('./ProjectCaseStudyModal'));

const CATEGORIES: Array<'All' | ProjectCategory> = ['All', 'AI/ML', 'Agents', 'Web', 'Mobile', 'Data'];

export default function Projects() {
  const [filter, setFilter] = useState<'All' | ProjectCategory>('All');
  const [query, setQuery] = useState('');
  const [activeProject, setActiveProject] = useState<ProjectRecord | null>(null);

  const matchesFilter = (p: ProjectRecord) => {
    const catOk = filter === 'All' || p.category === filter;
    const q = query.trim().toLowerCase();
    const searchOk =
      !q ||
      p.name.toLowerCase().includes(q) ||
      p.tagline.toLowerCase().includes(q) ||
      p.technologies.some((t) => t.toLowerCase().includes(q));
    return catOk && searchOk;
  };

  const spotlight = FLAGSHIP_PROJECTS[0]; // Krishi-Kishan
  const flagshipGrid = FLAGSHIP_PROJECTS.slice(1).filter(matchesFilter);
  const archiveGrid = ARCHIVE_PROJECTS.filter(matchesFilter);

  return (
    <section id="projects" aria-labelledby="projects-heading" className="relative py-28 px-6 md:px-12 lg:px-24 bg-[var(--bg-primary)] text-[var(--text-main)] overflow-hidden">
      <div className="relative z-10 max-w-7xl mx-auto">
        <div className="mb-10 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <span className="text-[var(--accent-1)] font-mono text-[13px] tracking-widest">// 03. projects</span>
            <h2 id="projects-heading" className="text-4xl md:text-[48px] font-bold tracking-tighter mt-2 font-[family-name:--font-display]">
              Featured Engineering Work
            </h2>
          </div>

          <div className="relative w-full md:w-72">
            <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[var(--text-muted)]" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Filter by name or tech..."
              aria-label="Filter projects by name or technology"
              className="w-full pl-10 pr-4 py-2.5 rounded-lg bg-[var(--card-bg)] border border-[var(--card-border)] text-sm font-mono text-[var(--text-main)] placeholder-[var(--text-muted)] focus:border-[var(--accent-1)] outline-none"
            />
          </div>
        </div>

        {/* Filter Tabs */}
        <div className="flex flex-wrap gap-3 mb-12" role="tablist" aria-label="Project categories">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              role="tab"
              aria-selected={filter === cat}
              onClick={() => setFilter(cat)}
              className={`px-5 py-2 rounded-full font-mono text-xs transition-all duration-200 ${
                filter === cat
                  ? 'bg-[var(--accent-1)] text-[var(--bg-primary)] font-bold'
                  : 'bg-[var(--card-bg)] text-[var(--text-main)] border border-[var(--card-border)] hover:border-[var(--accent-1)]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Primary Spotlight — Krishi-Kishan */}
        {matchesFilter(spotlight) && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.5 }}
            className="mb-16 rounded-2xl border border-[var(--card-border)] bg-[var(--bg-secondary)] overflow-hidden grid grid-cols-1 lg:grid-cols-12"
          >
            <div className="p-8 md:p-10 lg:col-span-7 flex flex-col justify-center">
              <div className="flex flex-wrap items-center gap-3 mb-4">
                <span className="text-[var(--accent-1)] font-mono text-xs tracking-widest uppercase">
                  Primary Flagship · {spotlight.role}
                </span>
                <span className="px-2.5 py-0.5 rounded-full text-[11px] font-mono bg-[var(--card-bg)] border border-[var(--card-border)] text-[var(--text-muted)]">
                  {spotlight.status.replace('-', ' ')}
                </span>
              </div>

              <h3 className="text-3xl md:text-4xl font-bold font-[family-name:--font-display] mb-2">
                {spotlight.name}
              </h3>
              <p className="text-base font-mono text-[var(--accent-1)] mb-4">{spotlight.tagline}</p>
              <p className="text-[var(--text-muted)] leading-relaxed mb-6">
                {spotlight.problemStatement}
              </p>

              <div className="flex flex-wrap gap-2 mb-8">
                {spotlight.technologies.map((tag) => (
                  <span
                    key={tag}
                    className="text-xs font-mono text-[var(--text-main)] bg-[var(--bg-primary)] border border-[var(--card-border)] rounded-full px-3 py-1"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <div className="flex flex-wrap gap-4">
                <button
                  type="button"
                  onClick={() => setActiveProject(spotlight)}
                  className="px-5 py-2.5 rounded-md bg-[var(--accent-1)] text-[var(--bg-primary)] font-mono text-xs font-bold hover:opacity-90 transition-opacity"
                >
                  Read Case Study →
                </button>
                <a
                  href={spotlight.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md border border-[var(--card-border)] font-mono text-xs hover:border-[var(--accent-1)] hover:text-[var(--accent-1)] transition-colors"
                >
                  <Github size={16} /> GitHub ↗
                </a>
              </div>
            </div>

            {/* Architecture Illustration Panel */}
            <div className="lg:col-span-5 bg-[var(--bg-primary)] border-t lg:border-t-0 lg:border-l border-[var(--card-border)] p-8 flex flex-col justify-between">
              <div className="text-[11px] font-mono uppercase tracking-widest text-[var(--text-muted)] mb-4">
                Architecture Overview (Illustration)
              </div>
              <div className="space-y-3 font-mono text-xs">
                <div className="p-3 rounded-lg bg-[var(--card-bg)] border border-[var(--card-border)]">
                  <div className="text-[var(--accent-1)] font-bold mb-1">Frontend (React + TypeScript)</div>
                  <div className="text-[var(--text-muted)]">Dashboard · Crop Doctor · Bavanya Companion · Marketplace</div>
                </div>
                <div className="text-center text-[var(--accent-1)]">↓ REST API / JWT Auth</div>
                <div className="p-3 rounded-lg bg-[var(--card-bg)] border border-[var(--card-border)]">
                  <div className="text-[var(--accent-1)] font-bold mb-1">Backend (FastAPI + Python)</div>
                  <div className="text-[var(--text-muted)]">auth · farmers · farms · ai · market · marketplace</div>
                </div>
                <div className="text-center text-[var(--accent-1)]">↓ SQLAlchemy + Alembic</div>
                <div className="p-3 rounded-lg bg-[var(--card-bg)] border border-[var(--card-border)]">
                  <div className="text-[var(--accent-1)] font-bold mb-1">Persistence (PostgreSQL)</div>
                  <div className="text-[var(--text-muted)]">Versioned schema migrations &amp; farmer profiles</div>
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {/* Flagship Grid */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-24">
          <AnimatePresence mode="popLayout">
            {flagshipGrid.map((project) => (
              <motion.article
                layout
                key={project.id}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.3 }}
                className="group flex flex-col bg-[var(--card-bg)] border border-[var(--card-border)] rounded-xl p-7 backdrop-blur-sm hover:border-[var(--accent-1)] transition-all duration-300"
              >
                <div className="flex justify-between items-start gap-3 mb-4">
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-mono bg-[var(--bg-primary)] border border-[var(--card-border)] text-[var(--text-muted)]">
                    {project.attribution === 'team' ? <Users size={11} /> : <User size={11} />}
                    {project.attribution === 'team' ? project.teamName || 'Team' : 'Solo'}
                  </span>
                  <div className="flex items-center gap-3">
                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${project.name} GitHub repository`}
                      className="text-[var(--text-muted)] hover:text-[var(--accent-1)] transition-colors"
                    >
                      <Github size={18} />
                    </a>
                    {project.liveDemoUrl && (
                      <a
                        href={project.liveDemoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${project.name} live demo`}
                        className="text-[var(--text-muted)] hover:text-[var(--accent-1)] transition-colors"
                      >
                        <ExternalLink size={18} />
                      </a>
                    )}
                  </div>
                </div>

                <h3 className="text-xl font-bold font-[family-name:--font-display] text-[var(--text-main)] group-hover:text-[var(--accent-1)] transition-colors mb-1">
                  {project.name}
                </h3>
                <p className="text-xs font-mono text-[var(--accent-1)] mb-3">{project.tagline}</p>
                <p className="text-sm text-[var(--text-muted)] flex-grow leading-relaxed mb-5">
                  {project.problemStatement}
                </p>

                <div className="flex flex-wrap gap-2 mb-5">
                  {project.technologies.slice(0, 4).map((tag) => (
                    <span key={tag} className="font-mono text-[11px] px-2.5 py-0.5 rounded bg-[var(--bg-primary)] text-[var(--text-muted)] border border-[var(--card-border)]">
                      {tag}
                    </span>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={() => setActiveProject(project)}
                  className="mt-auto inline-flex items-center gap-1.5 text-xs font-mono text-[var(--accent-1)] hover:underline w-fit"
                >
                  View Case Study <ArrowUpRight size={14} />
                </button>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Tier 2 — Engineering Archive */}
        {archiveGrid.length > 0 && (
          <div>
            <div className="mb-8 flex flex-col sm:flex-row sm:items-end justify-between gap-2 border-t border-[var(--card-border)] pt-12">
              <div>
                <span className="text-[var(--accent-1)] font-mono text-xs tracking-widest uppercase">
                  Engineering Archive
                </span>
                <h3 className="text-2xl md:text-3xl font-bold font-[family-name:--font-display] mt-1">
                  More Experiments &amp; Focused Builds
                </h3>
              </div>
              <span className="text-xs font-mono text-[var(--text-muted)]">
                {archiveGrid.length} verified repositories
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {archiveGrid.map((item) => (
                <div
                  key={item.id}
                  className="flex flex-col justify-between p-5 rounded-xl bg-[var(--card-bg)] border border-[var(--card-border)] hover:border-[var(--accent-1)]/60 transition-colors"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-[var(--bg-primary)] text-[var(--accent-1)]">
                        {item.category}
                      </span>
                      <div className="flex items-center gap-2.5">
                        <a
                          href={item.repoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`${item.name} GitHub`}
                          className="text-[var(--text-muted)] hover:text-[var(--accent-1)]"
                        >
                          <Github size={15} />
                        </a>
                        {item.liveDemoUrl && (
                          <a
                            href={item.liveDemoUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`${item.name} Live Demo`}
                            className="text-[var(--text-muted)] hover:text-[var(--accent-1)]"
                          >
                            <ExternalLink size={15} />
                          </a>
                        )}
                      </div>
                    </div>
                    <h4 className="font-bold font-[family-name:--font-display] text-base mb-1">{item.name}</h4>
                    <p className="text-xs text-[var(--text-muted)] leading-relaxed mb-3">{item.tagline}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setActiveProject(item)}
                    className="text-[11px] font-mono text-[var(--accent-1)] hover:underline text-left"
                  >
                    Details →
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      <Suspense fallback={null}>
        <ProjectCaseStudyModal project={activeProject} onClose={() => setActiveProject(null)} />
      </Suspense>
    </section>
  );
}

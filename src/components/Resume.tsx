import React, { useEffect, useState } from 'react';
import { motion, useInView } from 'motion/react';
import { Github, Linkedin, Code, Brain, Server, Layout as LayoutIcon, Wrench, ExternalLink } from 'lucide-react';
import { PROFILE, SKILL_CATEGORIES, ALL_PROJECTS, type SkillItem } from '../data';

const CountUp = ({ end, duration = 1.8, decimals = 0 }: { end: number; duration?: number; decimals?: number }) => {
  const [count, setCount] = useState(0);
  const ref = React.useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-50px' });

  useEffect(() => {
    if (!isInView) return;
    let startTime: number | null = null;
    let rafId = 0;
    const animate = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / (duration * 1000), 1);
      const current = progress * end;
      setCount(decimals > 0 ? Number(current.toFixed(decimals)) : Math.floor(current));
      if (progress < 1) rafId = requestAnimationFrame(animate);
    };
    rafId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(rafId);
  }, [isInView, end, duration, decimals]);

  return <span ref={ref}>{decimals > 0 ? count.toFixed(decimals) : count}</span>;
};

const CATEGORY_ICONS: Record<string, React.ReactNode> = {
  programming: <Code size={22} />,
  'ai-ml-llms': <Brain size={22} />,
  'backend-data': <Server size={22} />,
  'frontend-mobile': <LayoutIcon size={22} />,
  'tools-devops': <Wrench size={22} />,
};

export default function Resume() {
  const [selectedSkill, setSelectedSkill] = useState<SkillItem | null>(null);

  const matchedProjects = selectedSkill
    ? ALL_PROJECTS.filter((p) => selectedSkill.projectIds.includes(p.id))
    : [];

  return (
    <>
      <section id="about" aria-labelledby="about-heading" className="relative py-28 px-6 md:px-12 lg:px-24 bg-[var(--bg-primary)] text-[var(--text-main)] overflow-hidden">
        <div className="relative z-10 max-w-7xl mx-auto">
          <div className="mb-14">
            <span className="text-[var(--accent-1)] font-mono text-[13px] tracking-widest">// 02. about_me</span>
            <h2 id="about-heading" className="text-4xl md:text-[48px] font-bold tracking-tighter mt-2 font-[family-name:--font-display]">
              About Me
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">
            <div className="grid grid-cols-2 gap-4 sm:gap-5">
              {PROFILE.stats.map((stat, i) => (
                <motion.div
                  key={stat.id}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-50px' }}
                  transition={{ duration: 0.45, delay: i * 0.06 }}
                  className="bg-[var(--card-bg)] border border-[var(--card-border)] rounded-xl p-6 flex flex-col items-center justify-center backdrop-blur-sm hover:border-[var(--accent-1)]/60 transition-colors duration-300"
                >
                  <div className="text-3xl md:text-4xl font-bold text-[var(--accent-1)] font-[family-name:--font-display] mb-1.5">
                    {stat.prefix}
                    <CountUp end={stat.value} decimals={stat.decimals ?? 0} />
                    {stat.suffix}
                  </div>
                  <div className="text-xs md:text-sm font-mono text-[var(--text-muted)] text-center">{stat.label}</div>
                </motion.div>
              ))}
            </div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.5 }}
              className="flex flex-col justify-center"
            >
              <p className="text-lg leading-relaxed text-[var(--text-muted)] mb-6">
                {PROFILE.shortBio}
              </p>
              <p className="text-base leading-relaxed text-[var(--text-muted)] mb-8">
                Across solo builds and leading <span className="text-[var(--text-main)] font-medium">Team TechLions</span>, I focus on turning real-world problems into reliable software — combining FastAPI/PostgreSQL backends, multi-agent LangGraph workflows, hybrid RAG retrieval, and clean React/TypeScript interfaces.
              </p>

              <div className="flex flex-wrap gap-6">
                <a
                  href={PROFILE.links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-3 text-[var(--text-main)] hover:text-[var(--accent-1)] transition-colors pb-1 border-b border-transparent hover:border-[var(--accent-1)]"
                >
                  <Github size={20} />
                  <span className="font-mono text-sm">github.com/{PROFILE.links.githubHandle}</span>
                </a>
                <a
                  href={PROFILE.links.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center gap-3 text-[var(--text-main)] hover:text-[var(--accent-1)] transition-colors pb-1 border-b border-transparent hover:border-[var(--accent-1)]"
                >
                  <Linkedin size={20} />
                  <span className="font-mono text-sm">linkedin.com/in/shivam-singh-iit-patna</span>
                </a>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <section id="skills" aria-labelledby="skills-heading" className="relative py-28 px-6 md:px-12 lg:px-24 bg-[var(--bg-secondary)] text-[var(--text-main)] overflow-hidden">
        <div className="relative z-10 max-w-7xl mx-auto">
          <div className="mb-12 flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <span className="text-[var(--accent-1)] font-mono text-[13px] tracking-widest">// 04. tech_stack</span>
              <h2 id="skills-heading" className="text-4xl md:text-[48px] font-bold tracking-tighter mt-2 font-[family-name:--font-display]">
                Skills &amp; Technology Universe
              </h2>
            </div>
            <p className="text-sm font-mono text-[var(--text-muted)]">
              Click any technology to inspect where it is used in verified projects.
            </p>
          </div>

          {/* Interactive Skill-to-Project Explorer Drawer */}
          {selectedSkill && (
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              className="mb-10 p-6 rounded-2xl bg-[var(--bg-primary)] border border-[var(--accent-1)]/40"
            >
              <div className="flex flex-wrap items-center justify-between gap-4 mb-4">
                <div className="flex items-center gap-3">
                  <span className="text-lg font-bold font-[family-name:--font-display] text-[var(--accent-1)]">
                    {selectedSkill.name}
                  </span>
                  <span className="px-2.5 py-0.5 rounded-full text-[11px] font-mono uppercase bg-[var(--card-bg)] border border-[var(--card-border)] text-[var(--text-muted)]">
                    {selectedSkill.experienceLevel}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedSkill(null)}
                  className="text-xs font-mono text-[var(--text-muted)] hover:text-[var(--accent-1)]"
                >
                  Clear ×
                </button>
              </div>
              {matchedProjects.length > 0 ? (
                <div className="flex flex-wrap gap-3">
                  {matchedProjects.map((proj) => (
                    <a
                      key={proj.id}
                      href={proj.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-[var(--card-bg)] border border-[var(--card-border)] text-xs font-mono hover:border-[var(--accent-1)] hover:text-[var(--accent-1)] transition-colors"
                    >
                      <span>{proj.name}</span>
                      <ExternalLink size={12} />
                    </a>
                  ))}
                </div>
              ) : (
                <p className="text-sm font-mono text-[var(--text-muted)]">
                  Used in coursework, competitive programming, or design workflows.
                </p>
              )}
            </motion.div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {SKILL_CATEGORIES.map((category, i) => (
              <motion.div
                key={category.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.45, delay: i * 0.08 }}
                className="bg-[var(--card-bg)] border border-[var(--card-border)] rounded-2xl p-7 backdrop-blur-sm hover:border-[var(--accent-1)]/60 transition-colors duration-300"
              >
                <div className="flex items-center gap-3 mb-6 text-[var(--accent-1)]">
                  {CATEGORY_ICONS[category.id] ?? <Code size={22} />}
                  <h3 className="text-xl font-bold font-[family-name:--font-display] text-[var(--text-main)]">
                    {category.title}
                  </h3>
                </div>

                <div className="flex flex-wrap gap-2.5">
                  {category.skills.map((skill) => {
                    const isSelected = selectedSkill?.name === skill.name;
                    return (
                      <button
                        key={skill.name}
                        type="button"
                        onClick={() => setSelectedSkill(isSelected ? null : skill)}
                        className={`px-3.5 py-1.5 rounded-full text-xs font-mono border transition-all duration-200 ${
                          isSelected
                            ? 'bg-[var(--accent-1)] text-[var(--bg-primary)] border-[var(--accent-1)] font-bold'
                            : 'bg-[var(--bg-primary)] border-[var(--card-border)] text-[var(--text-main)] hover:border-[var(--accent-1)] hover:text-[var(--accent-1)]'
                        }`}
                      >
                        {skill.name}
                      </button>
                    );
                  })}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

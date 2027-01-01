import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { Github, ExternalLink } from 'lucide-react';
import { PROFILE } from '../data';

interface GithubStatsPayload {
  available: boolean;
  publicRepos?: number;
  followers?: number;
  totalStars?: number;
  topLanguages?: { name: string; count: number; percent: number }[];
}

export default function GithubActivity() {
  const [stats, setStats] = useState<GithubStatsPayload | null>(null);

  useEffect(() => {
    const controller = new AbortController();
    async function load() {
      try {
        const res = await fetch('/api/github', { signal: controller.signal });
        if (res.ok) {
          const data = await res.json();
          if (data.available) {
            setStats(data);
            return;
          }
        }
      } catch {
        // Fallback to direct public GitHub API in local vite dev mode
      }

      try {
        const [uRes, rRes] = await Promise.all([
          fetch('https://api.github.com/users/shivxmhere', { signal: controller.signal }),
          fetch('https://api.github.com/users/shivxmhere/repos?per_page=100&sort=updated', { signal: controller.signal }),
        ]);
        if (!uRes.ok || !rRes.ok) {
          setStats({ available: false });
          return;
        }
        const user = await uRes.json();
        const repos = await rRes.json();
        const own = Array.isArray(repos) ? repos.filter((r: any) => !r.fork) : [];
        const totalStars = own.reduce((s: number, r: any) => s + (r.stargazers_count || 0), 0);
        const langs: Record<string, number> = {};
        for (const r of own) {
          if (r.language) langs[r.language] = (langs[r.language] || 0) + 1;
        }
        const total = Object.values(langs).reduce((a, b) => a + b, 0) || 1;
        const topLanguages = Object.entries(langs)
          .sort((a, b) => b[1] - a[1])
          .slice(0, 5)
          .map(([name, count]) => ({ name, count, percent: Math.round((count / total) * 100) }));

        setStats({
          available: true,
          publicRepos: user.public_repos ?? own.length,
          followers: user.followers ?? 0,
          totalStars,
          topLanguages,
        });
      } catch {
        setStats({ available: false });
      }
    }
    load();
    return () => controller.abort();
  }, []);

  return (
    <section id="github" aria-labelledby="github-heading" className="relative py-28 px-6 md:px-12 lg:px-24 bg-[var(--bg-secondary)] text-[var(--text-main)] overflow-hidden">
      <div className="relative z-10 max-w-7xl mx-auto">
        <div className="mb-12 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <span className="text-[var(--accent-1)] font-mono text-[13px] tracking-widest">// 08. code_activity</span>
            <h2 id="github-heading" className="text-4xl md:text-[48px] font-bold tracking-tighter mt-2 font-[family-name:--font-display]">
              GitHub Activity
            </h2>
            <p className="text-[var(--text-muted)] text-sm md:text-base mt-2 font-mono max-w-xl">
              {'>'} Live public repository metrics for <span className="text-[var(--text-main)] font-bold">@{PROFILE.links.githubHandle}</span>.
            </p>
          </div>
          <a
            href={PROFILE.links.github}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center gap-2 px-5 py-2.5 bg-[var(--card-bg)] border border-[var(--card-border)] rounded-md font-mono text-xs hover:border-[var(--accent-1)] hover:text-[var(--accent-1)] transition-colors w-fit"
          >
            <Github size={16} /> @{PROFILE.links.githubHandle}
            <ExternalLink size={13} />
          </a>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.5 }}
          className="grid grid-cols-1 lg:grid-cols-5 gap-6"
        >
          <div className="lg:col-span-2 bg-[var(--bg-primary)] border border-[var(--card-border)] rounded-xl p-6">
            <h3 className="text-xl font-bold font-[family-name:--font-display] mb-5">Public Profile Summary</h3>
            {stats?.available ? (
              <div className="space-y-3 font-mono text-sm">
                <div className="flex justify-between items-center py-2 border-b border-[var(--card-border)]">
                  <span className="text-[var(--text-muted)]">Public Repositories</span>
                  <span className="font-bold text-[var(--accent-1)]">{stats.publicRepos}</span>
                </div>
                <div className="flex justify-between items-center py-2 border-b border-[var(--card-border)]">
                  <span className="text-[var(--text-muted)]">Total Stars (Non-Fork)</span>
                  <span className="font-bold text-[var(--accent-1)]">{stats.totalStars}</span>
                </div>
                <div className="flex justify-between items-center py-2">
                  <span className="text-[var(--text-muted)]">Followers</span>
                  <span className="font-bold text-[var(--accent-1)]">{stats.followers}</span>
                </div>
              </div>
            ) : (
              <p className="text-sm font-mono text-[var(--text-muted)]">
                Live GitHub API metrics are currently unavailable (rate-limited or offline). Visit{' '}
                <a href={PROFILE.links.github} target="_blank" rel="noopener noreferrer" className="text-[var(--accent-1)] underline">
                  github.com/{PROFILE.links.githubHandle}
                </a>{' '}
                directly.
              </p>
            )}
          </div>

          <div className="lg:col-span-3 bg-[var(--bg-primary)] border border-[var(--card-border)] rounded-xl p-6">
            <h3 className="text-xl font-bold font-[family-name:--font-display] mb-5">Repository Languages</h3>
            {stats?.available && stats.topLanguages && stats.topLanguages.length > 0 ? (
              <div className="space-y-3">
                {stats.topLanguages.map((lang) => (
                  <div key={lang.name} className="space-y-1">
                    <div className="flex justify-between text-xs font-mono">
                      <span>{lang.name}</span>
                      <span className="text-[var(--text-muted)]">{lang.count} repos ({lang.percent}%)</span>
                    </div>
                    <div className="h-2 rounded-full bg-[var(--card-bg)] overflow-hidden">
                      <div className="h-full bg-[var(--accent-1)] rounded-full" style={{ width: `${lang.percent}%` }} />
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-sm font-mono text-[var(--text-muted)]">
                Language breakdown loads dynamically from public repositories.
              </p>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

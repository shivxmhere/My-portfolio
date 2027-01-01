import { useEffect, useState, useMemo } from 'react';
import { createPortal } from 'react-dom';
import { Search, ArrowRight, FileText, Sparkles, Sun, Moon, Terminal, X } from 'lucide-react';
import { ALL_PROJECTS, SKILL_CATEGORIES, PROFILE } from '../data';

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  onOpenAssistant: () => void;
  onReplayIntro?: () => void;
}

interface CommandItem {
  id: string;
  label: string;
  group: string;
  keywords: string;
  action: () => void;
}

export default function CommandPalette({ open, onClose, onOpenAssistant, onReplayIntro }: CommandPaletteProps) {
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);

  const items: CommandItem[] = useMemo(() => {
    const scrollTo = (id: string) => {
      onClose();
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    };

    const setTheme = (t: 'dark' | 'light' | 'hacker') => {
      document.documentElement.setAttribute('data-theme', t);
      localStorage.setItem('theme', t);
      onClose();
    };

    const navItems: CommandItem[] = [
      { id: 'nav-hero', label: 'Go to Hero', group: 'Navigation', keywords: 'top home intro', action: () => scrollTo('hero') },
      { id: 'nav-about', label: 'Go to About Me', group: 'Navigation', keywords: 'bio stats cpi', action: () => scrollTo('about') },
      { id: 'nav-projects', label: 'Go to Featured Projects', group: 'Navigation', keywords: 'work case studies', action: () => scrollTo('projects') },
      { id: 'nav-skills', label: 'Go to Skills Universe', group: 'Navigation', keywords: 'tech stack', action: () => scrollTo('skills') },
      { id: 'nav-research', label: 'Go to Research Lab', group: 'Navigation', keywords: 'iit indore safety rag', action: () => scrollTo('research') },
      { id: 'nav-journey', label: 'Go to Experience & Education', group: 'Navigation', keywords: 'timeline iit patna', action: () => scrollTo('journey') },
      { id: 'nav-achievements', label: 'Go to Achievements & Certificates', group: 'Navigation', keywords: 'awards hackathon', action: () => scrollTo('achievements') },
      { id: 'nav-playground', label: 'Go to Engineering Playground', group: 'Navigation', keywords: 'interactive lab', action: () => scrollTo('playground') },
      { id: 'nav-contact', label: 'Go to Contact', group: 'Navigation', keywords: 'email hire', action: () => scrollTo('contact') },
    ];

    const actionItems: CommandItem[] = [
      {
        id: 'act-ai',
        label: 'Ask AI Portfolio Assistant',
        group: 'Actions',
        keywords: 'chat groq gemini assistant',
        action: () => {
          onClose();
          onOpenAssistant();
        },
      },
      {
        id: 'act-resume',
        label: 'Open Resume PDF',
        group: 'Actions',
        keywords: 'cv download pdf',
        action: () => {
          window.open(PROFILE.resumePath, '_blank', 'noopener,noreferrer');
          onClose();
        },
      },
      ...(onReplayIntro
        ? [
            {
              id: 'act-replay',
              label: 'Replay Cinematic Intro',
              group: 'Actions',
              keywords: 'intro animation replay',
              action: () => {
                onClose();
                onReplayIntro();
              },
            },
          ]
        : []),
      { id: 'theme-dark', label: 'Theme: Dark Intelligence', group: 'Themes', keywords: 'dark mode', action: () => setTheme('dark') },
      { id: 'theme-light', label: 'Theme: Editorial Light', group: 'Themes', keywords: 'light mode', action: () => setTheme('light') },
      { id: 'theme-hacker', label: 'Theme: Cyber Terminal', group: 'Themes', keywords: 'hacker green', action: () => setTheme('hacker') },
    ];

    const projectItems: CommandItem[] = ALL_PROJECTS.map((p) => ({
      id: `proj-${p.id}`,
      label: `Project: ${p.name}`,
      group: 'Projects',
      keywords: `${p.tagline} ${p.technologies.join(' ')}`,
      action: () => {
        window.open(p.repoUrl, '_blank', 'noopener,noreferrer');
        onClose();
      },
    }));

    const skillItems: CommandItem[] = SKILL_CATEGORIES.flatMap((c) =>
      c.skills.map((s) => ({
        id: `skill-${c.id}-${s.name}`,
        label: `Skill: ${s.name}`,
        group: 'Skills',
        keywords: c.title,
        action: () => scrollTo('skills'),
      }))
    );

    return [...actionItems, ...navItems, ...projectItems, ...skillItems];
  }, [onClose, onOpenAssistant, onReplayIntro]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items.slice(0, 14);
    return items
      .filter((i) => i.label.toLowerCase().includes(q) || i.keywords.toLowerCase().includes(q) || i.group.toLowerCase().includes(q))
      .slice(0, 14);
  }, [items, query]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query, open]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setActiveIndex((prev) => (filtered.length ? (prev + 1) % filtered.length : 0));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setActiveIndex((prev) => (filtered.length ? (prev - 1 + filtered.length) % filtered.length : 0));
      } else if (e.key === 'Enter' && filtered[activeIndex]) {
        e.preventDefault();
        filtered[activeIndex].action();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, filtered, activeIndex, onClose]);

  if (!open || typeof document === 'undefined') return null;

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Command Palette"
      onClick={onClose}
      className="fixed inset-0 z-[1100] bg-black/70 backdrop-blur-sm flex items-start justify-center pt-[12vh] px-4"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-xl rounded-2xl bg-[var(--bg-secondary)] border border-[var(--card-border)] shadow-2xl overflow-hidden text-[var(--text-main)]"
      >
        <div className="flex items-center gap-3 px-4 py-3.5 border-b border-[var(--card-border)]">
          <Search size={18} className="text-[var(--accent-1)]" />
          <input
            autoFocus
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search projects, skills, sections, or themes..."
            aria-label="Command search"
            className="w-full bg-transparent outline-none text-sm font-mono text-[var(--text-main)] placeholder-[var(--text-muted)]"
          />
          <button type="button" onClick={onClose} aria-label="Close command palette" className="text-[var(--text-muted)] hover:text-[var(--accent-1)]">
            <X size={18} />
          </button>
        </div>

        <div className="max-h-80 overflow-y-auto p-2">
          {filtered.length === 0 ? (
            <div className="p-6 text-center text-xs font-mono text-[var(--text-muted)]">No matching commands found.</div>
          ) : (
            filtered.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                onClick={item.action}
                onMouseEnter={() => setActiveIndex(idx)}
                className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-lg text-left text-sm transition-colors ${
                  idx === activeIndex ? 'bg-[var(--accent-1)]/15 text-[var(--accent-1)]' : 'text-[var(--text-main)] hover:bg-[var(--card-bg)]'
                }`}
              >
                <span className="flex items-center gap-2.5">
                  {item.id === 'act-ai' ? (
                    <Sparkles size={14} />
                  ) : item.id === 'act-resume' ? (
                    <FileText size={14} />
                  ) : item.id === 'theme-light' ? (
                    <Sun size={14} />
                  ) : item.id === 'theme-dark' ? (
                    <Moon size={14} />
                  ) : item.id === 'theme-hacker' ? (
                    <Terminal size={14} />
                  ) : (
                    <ArrowRight size={14} className="opacity-60" />
                  )}
                  <span className="font-mono text-xs">{item.label}</span>
                </span>
                <span className="text-[10px] font-mono uppercase text-[var(--text-muted)]">{item.group}</span>
              </button>
            ))
          )}
        </div>

        <div className="px-4 py-2 border-t border-[var(--card-border)] flex justify-between text-[10px] font-mono text-[var(--text-muted)]">
          <span>↑↓ Navigate · ↵ Select</span>
          <span>Esc Close</span>
        </div>
      </div>
    </div>,
    document.body
  );
}

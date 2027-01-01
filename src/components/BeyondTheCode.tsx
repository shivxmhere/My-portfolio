import { Compass, Users, BookOpen } from 'lucide-react';

const INTERESTS = [
  {
    icon: <Users size={20} />,
    title: 'Developer Communities & Mentorship',
    description:
      'Organizing AI/ML workshops and hybrid technical sessions at IIT Patna through Microsoft Learn Student Ambassadors and the Student Technical Council.',
  },
  {
    icon: <Compass size={20} />,
    title: 'Rapid Hackathon Prototyping',
    description:
      'Enjoying high-intensity 24–48 hour build sprints with Team TechLions — turning rough ideas into working prototypes and live demos.',
  },
  {
    icon: <BookOpen size={20} />,
    title: 'Applied AI Safety & Systems Reading',
    description:
      'Following research on multimodal robustness, retrieval evaluation, and practical open-weights deployment.',
  },
];

export default function BeyondTheCode() {
  return (
    <section id="beyond" aria-labelledby="beyond-heading" className="relative py-24 px-6 md:px-12 lg:px-24 bg-[var(--bg-secondary)] text-[var(--text-main)]">
      <div className="max-w-7xl mx-auto">
        <div className="mb-12">
          <span className="text-[var(--accent-1)] font-mono text-[13px] tracking-widest">// 10. beyond_the_code</span>
          <h2 id="beyond-heading" className="text-3xl md:text-[42px] font-bold tracking-tighter mt-2 font-[family-name:--font-display]">
            Beyond the Code
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {INTERESTS.map((item) => (
            <div
              key={item.title}
              className="rounded-xl bg-[var(--card-bg)] border border-[var(--card-border)] p-6 hover:border-[var(--accent-1)]/50 transition-colors"
            >
              <div className="text-[var(--accent-1)] mb-3">{item.icon}</div>
              <h3 className="text-lg font-bold font-[family-name:--font-display] mb-2">{item.title}</h3>
              <p className="text-sm text-[var(--text-muted)] leading-relaxed">{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

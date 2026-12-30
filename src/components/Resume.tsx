import React, { useEffect, useState } from 'react';
import { motion, useAnimation, useInView } from 'motion/react';
import { Github, Linkedin, Code, Brain, Globe, Wrench } from 'lucide-react';

const CountUp = ({ end, duration = 2, decimals = 0 }: { end: number, duration?: number, decimals?: number }) => {
  const [count, setCount] = useState(0);
  const ref = React.useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  useEffect(() => {
    if (!isInView) return;
    let startTime: number | null = null;
    const animate = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / (duration * 1000), 1);
      const current = progress * end;
      setCount(decimals > 0 ? Number(current.toFixed(decimals)) : Math.floor(current));
      if (progress < 1) requestAnimationFrame(animate);
    };
    requestAnimationFrame(animate);
  }, [isInView, end, duration, decimals]);

  return <span ref={ref}>{decimals > 0 ? count.toFixed(decimals) : count}</span>;
}

export default function Resume() {
  const stats = [
    { label: "Years Coding", value: 3, prefix: "", suffix: "+", decimals: 0 },
    { label: "Projects Built", value: 10, prefix: "", suffix: "+", decimals: 0 },
    { label: "Certifications", value: 10, prefix: "", suffix: "+", decimals: 0 },
    { label: "Hackathon Wins", value: 3, prefix: "", suffix: " 🏆", decimals: 0 },
    { label: "Hackathons Participated", value: 10, prefix: "", suffix: "+", decimals: 0 },
    { label: "CPI (Sem 4)", value: 9.25, prefix: "", suffix: "", decimals: 2 },
  ];

  const skillCategories = [
    {
      title: "Languages", icon: <Code size={24} />, delay: 0,
      skills: ["C++", "Python", "SQL", "HTML", "CSS"]
    },
    {
      title: "AI / ML", icon: <Brain size={24} />, delay: 0.2,
      skills: ["LLMs", "RAG", "VectorDB", "LangGraph", "Fine-tuning", "Machine Learning", "Deep Learning", "NLP", "Generative AI", "Data Science", "Prompt Engineering"]
    },
    {
      title: "Web & Backend", icon: <Globe size={24} />, delay: 0.4,
      skills: ["FastAPI", "Next.js", "TailwindCSS", "Flutter", "Firebase", "PostgreSQL"]
    },
    {
      title: "Tools & DevOps", icon: <Wrench size={24} />, delay: 0.6,
      skills: ["Docker", "Git", "GitHub", "Vercel", "Jupyter Notebook", "VS Code", "Figma"]
    }
  ];

  return (
    <>
      <section id="about" className="relative py-32 px-6 md:px-12 lg:px-24 bg-[var(--bg-primary)] text-[var(--text-main)] overflow-hidden transition-colors duration-400">
        {/* Background shapes */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden z-0">
          <motion.div
            animate={{ rotate: 360, x: [0, 50, 0], y: [0, 30, 0] }}
            transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
            className="absolute -top-20 -left-20 w-80 h-80 border border-[var(--accent-1)] opacity-5 rounded-full"
          />
          <motion.div
            animate={{ rotate: -360, x: [0, -30, 0], y: [0, 50, 0] }}
            transition={{ duration: 35, repeat: Infinity, ease: "linear" }}
            className="absolute top-1/2 right-0 w-96 h-96 border-2 border-[var(--accent-2)] opacity-[0.03] rotate-45 transform"
          />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto">
          <div className="mb-16">
            <span className="text-[var(--accent-1)] font-mono text-[13px] tracking-widest">// 02. about_me</span>
            <h2 className="text-4xl md:text-[48px] font-bold tracking-tighter mt-2 font-[family-name:--font-display]">About Me</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
            {/* Left Col: Stats */}
            <div className="grid grid-cols-2 gap-5">
              {stats.map((stat, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.5, delay: i * 0.08 }}
                  className="bg-[var(--card-bg)] border border-[var(--card-border)] rounded-xl p-6 flex flex-col items-center justify-center backdrop-blur-sm shadow-[0_4px_30px_rgba(0,0,0,0.1)] hover:border-[var(--accent-1)]/50 hover:shadow-[0_0_20px_var(--card-border)] transition-all duration-300"
                >
                  <div className="text-3xl md:text-4xl font-bold text-[var(--accent-1)] font-[family-name:--font-display] mb-2 drop-shadow-[0_0_10px_var(--accent-1)]">
                    {stat.prefix}<CountUp end={stat.value} decimals={stat.decimals} />{stat.suffix}
                  </div>
                  <div className="text-xs md:text-sm font-mono text-[var(--text-muted)] text-center">{stat.label}</div>
                </motion.div>
              ))}
            </div>

            {/* Right Col: Bio */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5 }}
              className="flex flex-col justify-center"
            >
              <p className="text-lg md:text-[18px] leading-relaxed text-[var(--text-muted)] font-[family-name:--font-sans] mb-8">
                "I'm a 4th Semester B.S. Computer Science & Data Analytics student at IIT Patna (CPI: 9.25) building at the intersection of AI and real-world impact. Previously a Research Intern at IIT Indore working on multimodal AI safety & dataset engineering (AAAI submission), and a Microsoft Learn Student Ambassador. With 3+ years of coding, 10+ projects, and 3 hackathon wins across 10+ hackathons, I specialize in LLM systems, RAG pipelines, VectorDBs, and full-stack engineering."
              </p>

              <div className="flex gap-6">
                <a href="https://github.com/shivxmhere" target="_blank" rel="noopener noreferrer" className="group flex items-center gap-3 text-[var(--text-main)] hover:text-[var(--accent-1)] transition-colors relative overflow-hidden pb-1">
                  <Github className="group-hover:drop-shadow-[0_0_8px_var(--accent-1)] transition-all" size={24} />
                  <span className="font-mono text-sm">github.com/shivxmhere</span>
                  <div className="absolute bottom-0 left-0 w-full h-[2px] bg-[var(--accent-1)] -translate-x-full group-hover:translate-x-0 transition-transform duration-300"></div>
                </a>
                <a href="https://linkedin.com/in/shivam-singh-iit-patna/" target="_blank" rel="noopener noreferrer" className="group flex items-center gap-3 text-[var(--text-main)] hover:text-[var(--accent-1)] transition-colors relative overflow-hidden pb-1">
                  <Linkedin className="group-hover:drop-shadow-[0_0_8px_var(--accent-1)] transition-all" size={24} />
                  <span className="font-mono text-sm">linkedin/shivam-singh</span>
                  <div className="absolute bottom-0 left-0 w-full h-[2px] bg-[var(--accent-1)] -translate-x-full group-hover:translate-x-0 transition-transform duration-300"></div>
                </a>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <section id="skills" className="relative py-32 px-6 md:px-12 lg:px-24 bg-[var(--bg-secondary)] text-[var(--text-main)] overflow-hidden transition-colors duration-400">
        <div className="relative z-10 max-w-7xl mx-auto">
          <div className="mb-16">
            <span className="text-[var(--accent-1)] font-mono text-[13px] tracking-widest">// 03. tech_stack</span>
            <h2 className="text-4xl md:text-[48px] font-bold tracking-tighter mt-2 font-[family-name:--font-display]">Skills</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {skillCategories.map((category, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: i % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.6, delay: category.delay }}
                className="bg-[var(--card-bg)] border border-[var(--card-border)] rounded-2xl p-8 backdrop-blur-sm shadow-[0_8px_32px_rgba(0,0,0,0.1)] hover:border-[var(--accent-1)] transition-colors duration-300"
              >
                <div className="flex items-center gap-4 mb-8 text-[var(--accent-1)]">
                  {category.icon}
                  <h3 className="text-2xl font-bold font-[family-name:--font-display] text-[var(--text-main)]">{category.title}</h3>
                </div>

                <div className="flex flex-wrap gap-3">
                  {category.skills.map((skill, j) => (
                    <div
                      key={j}
                      className="px-4 py-2 bg-[var(--bg-primary)] border border-[var(--card-border)] rounded-full text-sm font-mono text-[var(--text-main)] transition-all duration-300 hover:-translate-y-1 hover:scale-105 hover:border-[var(--accent-1)] hover:text-[var(--accent-1)] hover:shadow-[0_0_15px_var(--card-border)] cursor-default"
                    >
                      {skill}
                    </div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

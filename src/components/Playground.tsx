import { useState, useMemo } from 'react';
import { Sliders, GitBranch } from 'lucide-react';

const SAMPLE_CHUNKS = [
  { id: 'C1', source: 'AutoResearch', text: 'LangGraph orchestrates Searcher, Reader, Analyst, Fact Checker, and Reporter nodes with SSE streaming.' },
  { id: 'C2', source: 'MedLexica', text: 'Hybrid retrieval combines BM25 lexical scoring with FAISS dense embeddings and cross-encoder reranking.' },
  { id: 'C3', source: 'NyayaMitra', text: 'FastAPI services assist with case summarization, bail drafting, hearing timelines, and lawyer discovery.' },
  { id: 'C4', source: 'Krishi-Kishan', text: 'SQLAlchemy and Alembic manage PostgreSQL schemas for farmer profiles, crop doctor, and marketplace.' },
];

const PIPELINE_STAGES = [
  { name: '1. Searcher', role: 'Queries Tavily for multi-source web URLs.' },
  { name: '2. Reader', role: 'Extracts clean article text via BeautifulSoup4.' },
  { name: '3. Analyst', role: 'Synthesizes key claims and supporting evidence.' },
  { name: '4. Fact Checker', role: 'Cross-examines claims to surface source contradictions.' },
  { name: '5. Reporter', role: 'Streams structured markdown intelligence via SSE.' },
];

function lexicalOverlapScore(query: string, doc: string): number {
  const qTokens = new Set(query.toLowerCase().split(/\W+/).filter((t) => t.length > 2));
  if (qTokens.size === 0) return 0;
  const dTokens = new Set(doc.toLowerCase().split(/\W+/).filter((t) => t.length > 2));
  let hits = 0;
  qTokens.forEach((t) => {
    if (dTokens.has(t)) hits += 1;
  });
  return Number((hits / Math.sqrt(qTokens.size * Math.max(1, dTokens.size))).toFixed(3));
}

export default function Playground() {
  const [ragQuery, setRagQuery] = useState('LangGraph hybrid retrieval FastAPI');
  const [activeStage, setActiveStage] = useState(0);

  const rankedChunks = useMemo(() => {
    return SAMPLE_CHUNKS.map((c) => ({
      ...c,
      score: lexicalOverlapScore(ragQuery, c.text),
    })).sort((a, b) => b.score - a.score);
  }, [ragQuery]);

  return (
    <section id="playground" aria-labelledby="playground-heading" className="relative py-28 px-6 md:px-12 lg:px-24 bg-[var(--bg-primary)] text-[var(--text-main)] overflow-hidden">
      <div className="relative z-10 max-w-7xl mx-auto">
        <div className="mb-12">
          <span className="text-[var(--accent-1)] font-mono text-[13px] tracking-widest">// 09. engineering_playground</span>
          <h2 id="playground-heading" className="text-4xl md:text-[48px] font-bold tracking-tighter mt-2 font-[family-name:--font-display]">
            Creative Engineering Playground
          </h2>
          <p className="text-[var(--text-muted)] text-sm md:text-base mt-2 max-w-2xl">
            Illustrative client-side visualizations of retrieval scoring and multi-agent orchestration (deterministic math, no simulated AI claims).
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Interactive Lexical Similarity Ranker */}
          <div className="rounded-2xl bg-[var(--card-bg)] border border-[var(--card-border)] p-7">
            <div className="flex items-center gap-2.5 text-[var(--accent-1)] font-mono text-xs uppercase tracking-widest mb-4">
              <Sliders size={15} /> Live Cosine-Normalized Token Overlap
            </div>
            <input
              type="text"
              value={ragQuery}
              onChange={(e) => setRagQuery(e.target.value)}
              aria-label="Test retrieval query"
              className="w-full mb-5 px-4 py-2.5 rounded-lg bg-[var(--bg-primary)] border border-[var(--card-border)] font-mono text-xs text-[var(--text-main)] focus:border-[var(--accent-1)] outline-none"
            />
            <div className="space-y-3">
              {rankedChunks.map((chunk) => (
                <div key={chunk.id} className="p-3.5 rounded-xl bg-[var(--bg-primary)] border border-[var(--card-border)]">
                  <div className="flex justify-between items-center text-xs font-mono mb-1">
                    <span className="text-[var(--accent-1)] font-bold">{chunk.id} · {chunk.source}</span>
                    <span className="text-[var(--text-muted)]">score: {chunk.score}</span>
                  </div>
                  <p className="text-xs text-[var(--text-muted)] leading-relaxed">{chunk.text}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Interactive 5-Stage Agentic Pipeline Inspector */}
          <div className="rounded-2xl bg-[var(--card-bg)] border border-[var(--card-border)] p-7 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2.5 text-[var(--accent-1)] font-mono text-xs uppercase tracking-widest mb-4">
                <GitBranch size={15} /> AutoResearch 5-Stage Graph (Illustrative)
              </div>
              <div className="flex flex-wrap gap-2 mb-6">
                {PIPELINE_STAGES.map((st, idx) => (
                  <button
                    key={st.name}
                    type="button"
                    onClick={() => setActiveStage(idx)}
                    className={`px-3 py-1.5 rounded-lg font-mono text-xs border transition-colors ${
                      activeStage === idx
                        ? 'bg-[var(--accent-1)] text-[var(--bg-primary)] border-[var(--accent-1)] font-bold'
                        : 'bg-[var(--bg-primary)] border-[var(--card-border)] text-[var(--text-muted)] hover:text-[var(--accent-1)]'
                    }`}
                  >
                    {st.name}
                  </button>
                ))}
              </div>
              <div className="p-5 rounded-xl bg-[var(--bg-primary)] border border-[var(--card-border)]">
                <div className="font-mono text-sm text-[var(--accent-1)] font-bold mb-2">
                  {PIPELINE_STAGES[activeStage].name}
                </div>
                <p className="text-sm text-[var(--text-muted)] leading-relaxed">
                  {PIPELINE_STAGES[activeStage].role}
                </p>
              </div>
            </div>

            <p className="mt-6 text-[11px] font-mono text-[var(--text-muted)]">
              Tip: Press <span className="text-[var(--accent-1)]">Ctrl+K</span> / <span className="text-[var(--accent-1)]">⌘K</span> anywhere to search projects, skills, or switch themes.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

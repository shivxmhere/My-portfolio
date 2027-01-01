import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MessageSquare, X, Send, Sparkles, Loader2 } from 'lucide-react';

interface ChatMessage {
  role: 'user' | 'assistant';
  text: string;
  provider?: string;
}

interface PortfolioAssistantProps {
  open: boolean;
  onToggle: (next: boolean) => void;
}

const SAMPLE_QUESTIONS = [
  'Which projects did Shivam build solo vs. in a team?',
  'Explain the AutoResearch Agent pipeline.',
  'Tell me about his IIT Indore research internship.',
  'What is his experience with RAG?',
];

export default function PortfolioAssistant({ open, onToggle }: PortfolioAssistantProps) {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      role: 'assistant',
      text: "Hi! I'm Shivam's portfolio assistant. Ask me about his IIT Patna academics, IIT Indore research, solo vs. team projects, or verified tech stack.",
    },
  ]);
  const [input, setInput] = useState('');
  const [mode, setMode] = useState<'fast' | 'deep'>('fast');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onToggle(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onToggle]);

  const sendMessage = async (textToSend: string) => {
    const trimmed = textToSend.trim();
    if (!trimmed || loading) return;

    setMessages((prev) => [...prev, { role: 'user', text: trimmed }]);
    setInput('');
    setLoading(true);

    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: trimmed, mode }),
      });
      const data = await res.json();
      setMessages((prev) => [
        ...prev,
        {
          role: 'assistant',
          text: data.reply || data.error || 'Unable to generate a response right now.',
          provider: data.provider,
        },
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          role: 'assistant',
          text: 'The AI endpoint is not reachable in this environment. You can browse #projects, #research, or #contact directly.',
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <button
        type="button"
        onClick={() => onToggle(!open)}
        aria-label="Toggle AI Portfolio Assistant"
        className="fixed bottom-6 right-6 z-40 flex items-center gap-2 px-4 py-3 rounded-full bg-[var(--accent-1)] text-[var(--bg-primary)] font-mono text-xs font-bold shadow-lg hover:opacity-90 transition-opacity"
      >
        <MessageSquare size={16} />
        <span className="hidden sm:inline">Ask Portfolio AI</span>
      </button>

      <AnimatePresence>
        {open && (
          <motion.aside
            role="dialog"
            aria-label="AI Portfolio Assistant"
            initial={{ opacity: 0, y: 20, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.96 }}
            className="fixed bottom-20 right-4 sm:right-6 z-50 w-[calc(100vw-2rem)] sm:w-96 max-h-[70vh] flex flex-col rounded-2xl bg-[var(--bg-secondary)] border border-[var(--card-border)] shadow-2xl overflow-hidden text-[var(--text-main)]"
          >
            <div className="px-4 py-3 border-b border-[var(--card-border)] flex items-center justify-between bg-[var(--bg-primary)]">
              <div className="flex items-center gap-2">
                <Sparkles size={16} className="text-[var(--accent-1)]" />
                <span className="font-mono text-xs font-bold">Portfolio Assistant</span>
              </div>
              <div className="flex items-center gap-2">
                <select
                  aria-label="Response mode"
                  value={mode}
                  onChange={(e) => setMode(e.target.value as 'fast' | 'deep')}
                  className="bg-[var(--card-bg)] border border-[var(--card-border)] rounded px-2 py-0.5 text-[11px] font-mono outline-none"
                >
                  <option value="fast">Fast (Groq)</option>
                  <option value="deep">Deep (Gemini)</option>
                </select>
                <button type="button" onClick={() => onToggle(false)} aria-label="Close assistant" className="text-[var(--text-muted)] hover:text-[var(--accent-1)]">
                  <X size={16} />
                </button>
              </div>
            </div>

            <div className="flex-1 overflow-y-auto p-4 space-y-3 text-xs leading-relaxed">
              {messages.map((m, i) => (
                <div
                  key={i}
                  className={`p-3 rounded-xl ${
                    m.role === 'user'
                      ? 'bg-[var(--accent-1)] text-[var(--bg-primary)] ml-8 font-medium'
                      : 'bg-[var(--bg-primary)] border border-[var(--card-border)] mr-4 text-[var(--text-main)]'
                  }`}
                >
                  <p className="whitespace-pre-wrap">{m.text}</p>
                  {m.provider && (
                    <span className="block mt-1.5 text-[10px] font-mono opacity-60 uppercase">
                      via {m.provider}
                    </span>
                  )}
                </div>
              ))}
              {loading && (
                <div className="flex items-center gap-2 text-xs font-mono text-[var(--text-muted)]">
                  <Loader2 size={14} className="animate-spin" /> Thinking...
                </div>
              )}
            </div>

            <div className="px-3 pb-2 flex gap-1.5 overflow-x-auto">
              {SAMPLE_QUESTIONS.map((q) => (
                <button
                  key={q}
                  type="button"
                  onClick={() => sendMessage(q)}
                  className="flex-shrink-0 px-2.5 py-1 rounded-full bg-[var(--bg-primary)] border border-[var(--card-border)] text-[10px] font-mono text-[var(--text-muted)] hover:text-[var(--accent-1)] hover:border-[var(--accent-1)]"
                >
                  {q}
                </button>
              ))}
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                sendMessage(input);
              }}
              className="p-3 border-t border-[var(--card-border)] flex gap-2 bg-[var(--bg-primary)]"
            >
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask about Shivam's work..."
                aria-label="Ask portfolio assistant"
                className="flex-1 bg-[var(--card-bg)] border border-[var(--card-border)] rounded-lg px-3 py-2 text-xs font-mono outline-none focus:border-[var(--accent-1)]"
              />
              <button
                type="submit"
                disabled={loading || !input.trim()}
                aria-label="Send question"
                className="p-2 rounded-lg bg-[var(--accent-1)] text-[var(--bg-primary)] disabled:opacity-50"
              >
                <Send size={15} />
              </button>
            </form>
          </motion.aside>
        )}
      </AnimatePresence>
    </>
  );
}

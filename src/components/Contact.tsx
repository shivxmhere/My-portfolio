import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Github, Linkedin, Mail, ArrowUpRight, Check, Loader2, AlertCircle, Copy } from 'lucide-react';
import { PROFILE } from '../data';

export default function Contact() {
  const [formState, setFormState] = useState<'idle' | 'loading' | 'delivered' | 'fallback' | 'error'>('idle');
  const [statusMessage, setStatusMessage] = useState('');
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.links.emailPrimary);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // Clipboard blocked
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setFormState('loading');
    setStatusMessage('');

    const formData = new FormData(e.currentTarget);
    const name = String(formData.get('name') || '').trim();
    const email = String(formData.get('email') || '').trim();
    const message = String(formData.get('message') || '').trim();

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, message }),
      });

      const data = await res.json();
      if (res.ok && data.delivered) {
        setFormState('delivered');
        setStatusMessage('Message delivered successfully.');
        (e.target as HTMLFormElement).reset();
      } else if (data.fallback === 'mailto') {
        setFormState('fallback');
        setStatusMessage('Direct server email is not configured. Opening your email app or copy the address on the right.');
        window.location.href = `mailto:${PROFILE.links.emailPrimary}?subject=${encodeURIComponent(`Portfolio inquiry from ${name}`)}&body=${encodeURIComponent(`${message}\n\nFrom: ${email}`)}`;
      } else {
        setFormState('error');
        setStatusMessage(data.error || 'Could not deliver message. Please email directly.');
      }
    } catch {
      setFormState('fallback');
      setStatusMessage('Serverless contact endpoint unavailable locally. Opening your email app instead.');
      window.location.href = `mailto:${PROFILE.links.emailPrimary}?subject=${encodeURIComponent(`Portfolio inquiry from ${name}`)}&body=${encodeURIComponent(`${message}\n\nFrom: ${email}`)}`;
    }
  };

  return (
    <section id="contact" aria-labelledby="contact-heading" className="relative py-28 px-6 md:px-12 lg:px-24 bg-[var(--bg-primary)] text-[var(--text-main)] overflow-hidden">
      <div className="relative z-10 max-w-7xl mx-auto">
        <div className="mb-14">
          <span className="text-[var(--accent-1)] font-mono text-[13px] tracking-widest">// 11. lets_connect</span>
          <h2 id="contact-heading" className="text-4xl md:text-[48px] font-bold tracking-tighter mt-2 font-[family-name:--font-display]">
            Got an idea? Let&apos;s build something.
          </h2>
          <p className="text-[var(--text-muted)] text-base md:text-lg mt-3 max-w-2xl">
            Open to research internships, AI/full-stack engineering roles, and meaningful collaborations.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-14">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.5 }}
          >
            <form onSubmit={handleSubmit} className="flex flex-col gap-5">
              <div>
                <label htmlFor="contact-name" className="sr-only">Your Name</label>
                <input
                  id="contact-name"
                  type="text"
                  name="name"
                  required
                  placeholder="Your Name"
                  className="w-full bg-[var(--card-bg)] border border-[var(--card-border)] rounded-lg px-5 py-3.5 text-[var(--text-main)] placeholder-[var(--text-muted)] outline-none focus:border-[var(--accent-1)]"
                />
              </div>

              <div>
                <label htmlFor="contact-email" className="sr-only">Your Email</label>
                <input
                  id="contact-email"
                  type="email"
                  name="email"
                  required
                  placeholder="Your Email"
                  className="w-full bg-[var(--card-bg)] border border-[var(--card-border)] rounded-lg px-5 py-3.5 text-[var(--text-main)] placeholder-[var(--text-muted)] outline-none focus:border-[var(--accent-1)]"
                />
              </div>

              <div>
                <label htmlFor="contact-message" className="sr-only">Your Message</label>
                <textarea
                  id="contact-message"
                  name="message"
                  required
                  placeholder="Your Message"
                  rows={5}
                  className="w-full bg-[var(--card-bg)] border border-[var(--card-border)] rounded-lg px-5 py-3.5 text-[var(--text-main)] placeholder-[var(--text-muted)] outline-none focus:border-[var(--accent-1)] resize-none"
                />
              </div>

              <div className="flex flex-wrap items-center gap-4">
                <button
                  type="submit"
                  disabled={formState === 'loading'}
                  className="min-w-[170px] h-12 bg-[var(--accent-1)] text-[var(--bg-primary)] font-mono text-xs font-bold tracking-widest uppercase rounded-lg px-6 flex items-center justify-center gap-2 hover:opacity-90 disabled:opacity-60"
                >
                  {formState === 'loading' ? (
                    <>
                      <Loader2 className="animate-spin" size={16} /> Sending...
                    </>
                  ) : formState === 'delivered' ? (
                    <>
                      <Check size={16} /> Delivered
                    </>
                  ) : (
                    'Send Message'
                  )}
                </button>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="h-12 px-4 rounded-lg border border-[var(--card-border)] font-mono text-xs flex items-center gap-2 hover:border-[var(--accent-1)] hover:text-[var(--accent-1)] transition-colors"
                >
                  {copied ? <Check size={14} /> : <Copy size={14} />}
                  {copied ? 'Copied Email!' : 'Copy Email'}
                </button>
              </div>

              {statusMessage && (
                <p
                  role="status"
                  className={`text-xs font-mono flex items-center gap-2 ${
                    formState === 'error' ? 'text-red-400' : 'text-[var(--accent-1)]'
                  }`}
                >
                  {formState === 'error' && <AlertCircle size={14} />}
                  {statusMessage}
                </p>
              )}
            </form>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="flex flex-col gap-5 justify-center"
          >
            <SocialLink
              href={PROFILE.links.github}
              icon={<Github size={24} />}
              label="GitHub"
              sublabel={`github.com/${PROFILE.links.githubHandle}`}
            />
            <SocialLink
              href={PROFILE.links.linkedin}
              icon={<Linkedin size={24} />}
              label="LinkedIn"
              sublabel="linkedin.com/in/shivam-singh-iit-patna"
            />
            <SocialLink
              href={`mailto:${PROFILE.links.emailPrimary}`}
              icon={<Mail size={24} />}
              label="Email"
              sublabel={PROFILE.links.emailPrimary}
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function SocialLink({ href, icon, label, sublabel }: { href: string; icon: React.ReactNode; label: string; sublabel: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="group flex items-center justify-between p-5 bg-[var(--card-bg)] border border-[var(--card-border)] rounded-xl hover:border-[var(--accent-1)] transition-colors"
    >
      <div className="flex items-center gap-5">
        <div className="text-[var(--accent-1)]">{icon}</div>
        <div>
          <h3 className="text-lg font-bold font-[family-name:--font-display]">{label}</h3>
          <p className="font-mono text-xs text-[var(--text-muted)] mt-0.5">{sublabel}</p>
        </div>
      </div>
      <div className="w-9 h-9 rounded-full border border-[var(--card-border)] flex items-center justify-center group-hover:border-[var(--accent-1)] group-hover:text-[var(--accent-1)] transition-colors">
        <ArrowUpRight size={16} />
      </div>
    </a>
  );
}

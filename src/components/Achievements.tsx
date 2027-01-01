import { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'motion/react';
import { Trophy, Award, Star, X } from 'lucide-react';
import { ACHIEVEMENTS, CERTIFICATES, type CertificateItem } from '../data';

export default function Achievements() {
  const [selectedCert, setSelectedCert] = useState<CertificateItem | null>(null);

  useEffect(() => {
    if (!selectedCert) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedCert(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [selectedCert]);

  const featured = ACHIEVEMENTS.find((a) => a.tier === 'featured') ?? ACHIEVEMENTS[0];
  const rest = ACHIEVEMENTS.filter((a) => a.id !== featured.id);

  return (
    <section id="achievements" aria-labelledby="achievements-heading" className="relative py-28 px-6 md:px-12 lg:px-24 bg-[var(--bg-primary)] text-[var(--text-main)] overflow-hidden">
      <div className="relative z-10 max-w-7xl mx-auto">
        <div className="mb-14">
          <span className="text-[var(--accent-1)] font-mono text-[13px] tracking-widest">// 07. achievements</span>
          <h2 id="achievements-heading" className="text-4xl md:text-[48px] font-bold tracking-tighter mt-2 font-[family-name:--font-display]">
            Achievements &amp; Certifications
          </h2>
        </div>

        {/* Featured Verified Achievement */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.5 }}
          className="relative w-full rounded-2xl border border-[var(--accent-1)]/40 bg-[var(--bg-secondary)] p-8 md:p-12 mb-14 flex flex-col md:flex-row items-center gap-8"
        >
          <div className="w-24 h-24 md:w-32 md:h-32 rounded-2xl bg-[var(--accent-1)]/15 border border-[var(--accent-1)]/40 flex items-center justify-center flex-shrink-0 text-[var(--accent-1)]">
            <Trophy size={48} />
          </div>
          <div className="text-center md:text-left">
            <span className="inline-block px-3 py-1 rounded-full bg-[var(--accent-1)]/10 text-[var(--accent-1)] font-mono text-xs border border-[var(--accent-1)]/25 mb-3 uppercase tracking-widest">
              Featured Award · {featured.date}
            </span>
            <h3 className="text-2xl md:text-4xl font-[family-name:--font-display] font-bold mb-2">
              {featured.title}
            </h3>
            <p className="text-sm font-mono text-[var(--accent-1)] mb-2">{featured.issuer}</p>
            <p className="text-sm md:text-base text-[var(--text-muted)] max-w-2xl">{featured.detail}</p>
          </div>
        </motion.div>

        {/* Verified Honors Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 mb-20">
          {rest.map((item) => (
            <div
              key={item.id}
              className="rounded-xl bg-[var(--card-bg)] border border-[var(--card-border)] p-6 flex flex-col justify-between hover:border-[var(--accent-1)]/60 transition-colors"
            >
              <div>
                <div className="flex items-center justify-between gap-3 mb-3">
                  <span className="text-[var(--accent-1)]">
                    {item.category === 'award' ? <Trophy size={20} /> : item.category === 'community' ? <Star size={20} /> : <Award size={20} />}
                  </span>
                  <span className="text-[11px] font-mono text-[var(--text-muted)]">{item.date}</span>
                </div>
                <h3 className="text-lg font-bold font-[family-name:--font-display] mb-1">{item.title}</h3>
                <p className="text-xs font-mono text-[var(--accent-1)] mb-3">{item.issuer}</p>
                <p className="text-xs md:text-sm text-[var(--text-muted)] leading-relaxed">{item.detail}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Certificate Lightbox Gallery */}
        <div className="border-t border-[var(--card-border)] pt-14">
          <div className="mb-8 flex flex-col sm:flex-row sm:items-end justify-between gap-2">
            <div>
              <span className="text-[var(--accent-1)] font-mono text-xs tracking-widest uppercase">
                Verified Credentials
              </span>
              <h3 className="text-2xl md:text-3xl font-bold font-[family-name:--font-display] mt-1">
                Certificates Gallery
              </h3>
            </div>
            <span className="text-xs font-mono text-[var(--text-muted)]">Click any certificate to inspect</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {CERTIFICATES.map((cert) => (
              <button
                key={cert.id}
                type="button"
                onClick={() => setSelectedCert(cert)}
                className="group text-left rounded-xl bg-[var(--card-bg)] border border-[var(--card-border)] overflow-hidden hover:border-[var(--accent-1)] transition-colors flex flex-col"
              >
                <div className="aspect-[4/3] w-full overflow-hidden bg-[var(--bg-secondary)]">
                  <img
                    src={cert.image}
                    alt={`${cert.title} — ${cert.issuer}`}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="p-4">
                  <div className="text-[11px] font-mono text-[var(--accent-1)] mb-1">{cert.issuer} · {cert.date}</div>
                  <div className="font-bold font-[family-name:--font-display] text-sm line-clamp-2">{cert.title}</div>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>

      {typeof document !== 'undefined' &&
        createPortal(
          <AnimatePresence>
            {selectedCert && (
              <motion.div
                role="dialog"
                aria-modal="true"
                aria-label={selectedCert.title}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setSelectedCert(null)}
                className="fixed inset-0 z-[1000] bg-black/80 backdrop-blur-md flex items-center justify-center p-4"
              >
                <div
                  onClick={(e) => e.stopPropagation()}
                  className="relative max-w-3xl w-full rounded-2xl bg-[var(--bg-secondary)] border border-[var(--card-border)] p-5 md:p-8"
                >
                  <button
                    type="button"
                    onClick={() => setSelectedCert(null)}
                    aria-label="Close certificate preview"
                    className="absolute top-4 right-4 p-2 rounded-full bg-[var(--bg-primary)] border border-[var(--card-border)] text-[var(--text-main)] hover:text-[var(--accent-1)]"
                  >
                    <X size={18} />
                  </button>
                  <img
                    src={selectedCert.image}
                    alt={selectedCert.title}
                    className="w-full max-h-[65vh] object-contain rounded-lg mb-4 bg-black/30"
                  />
                  <h4 className="text-xl font-bold font-[family-name:--font-display]">{selectedCert.title}</h4>
                  <p className="text-xs font-mono text-[var(--accent-1)] mb-2">{selectedCert.issuer} · {selectedCert.date}</p>
                  <p className="text-sm text-[var(--text-muted)]">{selectedCert.description}</p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body
        )}
    </section>
  );
}

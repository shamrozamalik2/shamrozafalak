'use client';

import { useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import Link from 'next/link';
import { ArrowRight, ArrowUpRight, X } from 'lucide-react';
import { Github, WhatsApp } from './ui/BrandIcons';
import { projects, whatsappLink, type Project } from '../data/portfolio';
import { lockScroll } from '../lib/scroll';
import ProjectVisual from './ProjectVisual';

const EASE = [0.16, 1, 0.3, 1] as const;

/** Full-screen case study that slides up over the page. */
export default function CaseStudyOverlay({ p, onClose, onNext }: { p: Project; onClose: () => void; onNext: () => void }) {
  const closeRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const next = projects[(projects.indexOf(p) + 1) % projects.length];

  useEffect(() => {
    lockScroll(true);
    const prev = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'Tab' && panelRef.current) {
        const f = panelRef.current.querySelectorAll<HTMLElement>('a[href], button:not([disabled])');
        const first = f[0];
        const last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener('keydown', onKey);
    return () => {
      lockScroll(false);
      window.removeEventListener('keydown', onKey);
      prev?.focus?.();
    };
  }, [onClose]);

  useEffect(() => {
    panelRef.current?.scrollTo({ top: 0 });
  }, [p.id]);

  return (
    <motion.div className="fixed inset-0 z-[80]" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0, transition: { delay: 0.3 } }}>
      <div className="absolute inset-0 bg-black/50" onClick={onClose} aria-hidden="true" />
      <motion.div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="case-title"
        data-lenis-prevent
        initial={{ y: '100%' }}
        animate={{ y: '0%' }}
        exit={{ y: '100%' }}
        transition={{ duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
        className="absolute inset-x-0 bottom-0 h-[94svh] overflow-y-auto overscroll-contain rounded-t-[20px] border-t border-line bg-bg"
      >
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-line bg-bg/90 px-4 py-4 backdrop-blur md:px-10">
          <span className="font-mono text-[11px] tracking-[0.2em] text-muted uppercase">
            Case study {p.index} / {String(projects.length).padStart(2, '0')}
          </span>
          <button ref={closeRef} type="button" onClick={onClose} aria-label="Close case study" className="grid h-10 w-10 place-items-center rounded-full border border-line transition-colors hover:bg-fg hover:text-bg">
            <X size={16} />
          </button>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={p.id}
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -30 }}
            transition={{ duration: 0.7, ease: EASE }}
            className="px-4 pt-10 pb-20 md:px-10 md:pt-16"
          >
            <div className="font-mono text-[11px] tracking-[0.2em] text-muted uppercase">
              {p.kind} · {p.year}
            </div>
            <h2 id="case-title" className="mt-4 text-[clamp(2.6rem,8vw,7.5rem)] leading-[0.9] font-medium tracking-[-0.055em]">
              {p.title}
            </h2>
            <p className="mt-8 max-w-[52ch] text-[clamp(1.1rem,1.6vw,1.4rem)] leading-[1.45] text-muted">{p.summary}</p>

            <div className="mt-12 aspect-[16/10] overflow-hidden rounded-[3px] border border-line md:aspect-[16/8]">
              <ProjectVisual p={p} fit="contain" alt={`${p.title} screenshot`} />
            </div>

            <dl className="mt-14 grid gap-px overflow-hidden border border-line bg-line sm:grid-cols-2 md:grid-cols-4">
              {p.facts.map((m) => (
                <div key={m.label} className="flex flex-col-reverse bg-bg p-6">
                  <dt className="mt-3 text-sm text-muted">{m.label}</dt>
                  <dd className="text-[clamp(2rem,3.4vw,3rem)] leading-none font-medium tracking-[-0.045em]">{m.value}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-3 font-mono text-[10px] tracking-[0.15em] text-faint uppercase">At a glance</p>

            {p.gallery && (
              <div className="mt-16">
                <h3 className="font-mono text-[11px] tracking-[0.2em] text-muted uppercase">Inside the product</h3>
                <ul className="mt-6 grid gap-6 sm:grid-cols-2">
                  {p.gallery.map((g) => (
                    <li key={g.src}>
                      <div className="aspect-[16/10] overflow-hidden rounded-[3px] border border-line">
                        <ProjectVisual p={p} src={g.src} alt={g.caption} />
                      </div>
                      <p className="mt-3 font-mono text-[10.5px] tracking-[0.08em] text-muted">{g.caption}</p>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div className="mt-16 grid gap-12 md:grid-cols-12 md:gap-6">
              <div className="md:col-span-4">
                <h3 className="font-mono text-[11px] tracking-[0.2em] text-muted uppercase">My contribution</h3>
              </div>
              <ul className="space-y-6 md:col-span-8">
                {p.contribution.map((c, i) => (
                  <li key={i} className="grid grid-cols-[auto_1fr] gap-5 border-t border-line pt-6 text-[clamp(1.05rem,1.4vw,1.25rem)] leading-[1.55]">
                    <span className="font-mono text-xs text-faint">0{i + 1}</span>
                    <span>{c}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-16 grid gap-12 md:grid-cols-12 md:gap-6">
              <div className="md:col-span-4">
                <h3 className="font-mono text-[11px] tracking-[0.2em] text-muted uppercase">Highlights &amp; stack</h3>
              </div>
              <div className="md:col-span-8">
                <ul className="grid gap-3 sm:grid-cols-2">
                  {p.features.map((f) => (
                    <li key={f} className="flex items-center gap-3 text-lg tracking-[-0.02em]">
                      <span className="h-1.5 w-1.5 rounded-full bg-fg" />
                      {f}
                    </li>
                  ))}
                </ul>
                <ul className="mt-8 flex flex-wrap gap-2">
                  {p.stack.map((s) => (
                    <li key={s} className="rounded-full border border-line px-3.5 py-1.5 font-mono text-xs text-muted">
                      {s}
                    </li>
                  ))}
                </ul>
                <div className="mt-10 flex flex-wrap gap-3">
                  {p.caseStudy && (
                    <Link href={p.caseStudy} className="inline-flex items-center gap-2 rounded-full bg-fg px-5 py-3 text-sm font-medium text-bg">
                      Read the full case study <ArrowUpRight size={14} />
                    </Link>
                  )}
                  {p.github && (
                    <a href={p.github} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full bg-fg px-5 py-3 text-sm font-medium text-bg">
                      <Github size={15} /> View on GitHub <ArrowUpRight size={14} />
                    </a>
                  )}
                  <a
                    href={whatsappLink(`Hi Shamroza! I saw "${p.title}" on your portfolio and I need something similar.`)}
                    target="_blank"
                    rel="noreferrer"
                    className="wa-btn inline-flex items-center gap-2 rounded-full px-5 py-3 text-sm font-medium"
                  >
                    <WhatsApp size={16} /> Want something similar? WhatsApp me
                  </a>
                  {p.live && (
                    <a href={p.live} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full border border-line px-5 py-3 text-sm">
                      Live site <ArrowUpRight size={14} />
                    </a>
                  )}
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={onNext}
              className="group mt-24 flex w-full items-end justify-between gap-6 border-t border-line pt-8 text-left"
              aria-label={`Next case study: ${next.title}`}
            >
              <span>
                <span className="font-mono text-[11px] tracking-[0.2em] text-muted uppercase">Next project</span>
                <span className="mt-3 block text-[clamp(2rem,5vw,4.5rem)] leading-[0.95] font-medium tracking-[-0.05em] transition-transform duration-700 ease-[cubic-bezier(.16,1,.3,1)] group-hover:translate-x-3">
                  {next.title}
                </span>
              </span>
              <span className="grid h-14 w-14 shrink-0 place-items-center rounded-full border border-line transition-colors group-hover:bg-fg group-hover:text-bg">
                <ArrowRight size={18} />
              </span>
            </button>
          </motion.div>
        </AnimatePresence>
      </motion.div>
    </motion.div>
  );
}

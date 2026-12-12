'use client';

import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useMotionValueEvent, useScroll, useTransform, type MotionValue } from 'framer-motion';
import { ArrowUpRight, Maximize2 } from 'lucide-react';
import { projects, whatsappLink } from '../data/portfolio';
import { scrollToY } from '../lib/scroll';
import CaseStudyOverlay from './CaseStudyOverlay';
import ProjectVisual from './ProjectVisual';
import SectionLabel from './ui/SectionLabel';
import SplitText from './ui/SplitText';
import { WhatsApp } from './ui/BrandIcons';

const EASE = [0.16, 1, 0.3, 1] as const;
const WIPE = [0.76, 0, 0.24, 1] as const;
const N = projects.length;
/** Scroll distance per story, in viewport heights. */
const STEP = 0.85;
const pad = (n: number) => String(n).padStart(2, '0');

/** One Instagram-style progress bar; fills while its project is on screen. */
function StoryBar({ i, progress, onClick, label }: { i: number; progress: MotionValue<number>; onClick: () => void; label: string }) {
  const fill = useTransform(progress, (v) => Math.min(1, Math.max(0, v * N - i)));
  return (
    <button type="button" onClick={onClick} aria-label={`Go to project ${i + 1}: ${label}`} className="group relative h-6 flex-1 cursor-pointer">
      <span className="absolute inset-x-0 top-1/2 h-[3px] -translate-y-1/2 overflow-hidden rounded-full bg-line transition-[height] group-hover:h-[5px]">
        <motion.span className="absolute inset-0 origin-left rounded-full bg-fg" style={{ scaleX: fill }} />
      </span>
    </button>
  );
}

/**
 * Selected projects, told as stories. The section pins while you scroll; each project gets one
 * "story": the screenshot wipes in inside a browser frame, the copy swaps alongside it, and the
 * bars at the top fill like Instagram stories (tap one to jump). Any frame opens the full case study.
 */
export default function Projects() {
  const track = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const [openId, setOpenId] = useState<string | null>(null);
  const open = projects.find((p) => p.id === openId) ?? null;

  const { scrollYProgress } = useScroll({ target: track, offset: ['start start', 'end end'] });
  useMotionValueEvent(scrollYProgress, 'change', (v) => {
    const i = Math.min(N - 1, Math.max(0, Math.floor(v * N)));
    setActive((cur) => (cur === i ? cur : i));
  });
  // a slow push-in on the frame across each story
  const local = useTransform(scrollYProgress, (v) => (v * N) % 1);
  const zoom = useTransform(local, [0, 1], [1.04, 1]);

  const jump = (i: number) => {
    const el = track.current;
    if (!el) return;
    const top = el.getBoundingClientRect().top + window.scrollY;
    const span = el.offsetHeight - window.innerHeight;
    scrollToY(top + span * ((i + 0.02) / N));
  };

  // Warm the cache so each screenshot is ready before its story starts.
  useEffect(() => {
    const el = track.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        projects.forEach((pr) => {
          const img = new Image();
          img.src = pr.image;
        });
        io.disconnect();
      },
      { rootMargin: '1200px 0px' },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const p = projects[active];

  return (
    <section id="projects" className="relative" aria-labelledby="projects-title">
      <div className="px-4 pt-24 md:px-8 md:pt-32">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <SectionLabel index="03">Selected projects</SectionLabel>
            <h2 id="projects-title" className="mt-6 text-[clamp(2rem,4vw,3.6rem)] leading-[0.98] font-medium tracking-[-0.045em]">
              <SplitText text="Systems I've built" className="block" />
              <SplitText text="and shipped." delay={0.12} className="block font-serif font-normal tracking-[-0.03em] italic" />
            </h2>
          </div>
          <p className="max-w-[34ch] text-sm text-muted md:text-right">
            {N} stories, from my own SaaS to client GoHighLevel apps. Keep scrolling to play them, or tap a bar to jump.
          </p>
        </div>
      </div>

      <div ref={track} className="relative" style={{ height: `${N * STEP * 100 + 100}svh` }}>
        <div className="sticky top-0 flex h-[100svh] flex-col overflow-hidden px-4 pt-20 pb-6 md:px-8 md:pt-24 md:pb-8">
          {/* story bars */}
          <div className="flex items-center gap-4">
            <span className="font-mono text-[11px] tracking-[0.18em] text-muted tabular-nums">
              {pad(active + 1)} <span className="text-faint">/ {pad(N)}</span>
            </span>
            <div className="flex flex-1 gap-1.5">
              {projects.map((pr, i) => (
                <StoryBar key={pr.id} i={i} progress={scrollYProgress} label={pr.title} onClick={() => jump(i)} />
              ))}
            </div>
          </div>

          <div className="mt-4 grid min-h-0 flex-1 grid-rows-[minmax(0,1fr)_auto] gap-6 md:mt-8 md:grid-cols-12 md:grid-rows-1 md:gap-10">
            {/* screenshot in a browser frame */}
            <div className="relative min-h-0 md:order-2 md:col-span-7 md:col-start-6 md:self-center">
              <button
                type="button"
                onClick={() => setOpenId(p.id)}
                data-cursor="view"
                aria-label={`Open case study: ${p.title}`}
                className="group relative flex h-full max-h-[62svh] w-full flex-col overflow-hidden rounded-[10px] border border-line bg-surface text-left shadow-[var(--shadow)] md:aspect-[16/10] md:h-auto md:max-h-[70svh]"
              >
                <span className="flex shrink-0 items-center gap-2 border-b border-line bg-bg/80 px-3.5 py-2.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-line" />
                  <span className="h-2.5 w-2.5 rounded-full bg-line" />
                  <span className="h-2.5 w-2.5 rounded-full bg-line" />
                  <span className="ml-3 hidden truncate rounded-full bg-surface px-3 py-0.5 font-mono text-[10.5px] text-muted sm:block">
                    shamrozafalak.com/work/{p.id}
                  </span>
                  <span className="ml-auto inline-flex items-center gap-1.5 font-mono text-[10px] tracking-[0.16em] text-muted uppercase opacity-70 transition-opacity group-hover:opacity-100">
                    <Maximize2 size={12} /> Case study
                  </span>
                </span>
                <span className="relative block min-h-0 flex-1 overflow-hidden">
                  <AnimatePresence initial={false}>
                    <motion.span
                      key={p.id}
                      className="absolute inset-0 block"
                      initial={{ clipPath: 'inset(100% 0% 0% 0%)' }}
                      animate={{ clipPath: 'inset(0% 0% 0% 0%)' }}
                      exit={{ clipPath: 'inset(0% 0% 100% 0%)', transition: { duration: 0.7, ease: WIPE } }}
                      transition={{ duration: 0.8, ease: WIPE }}
                    >
                      <motion.span className="absolute inset-0 block" style={{ scale: zoom }}>
                        <ProjectVisual p={p} alt={`${p.title} screenshot`} />
                      </motion.span>
                    </motion.span>
                  </AnimatePresence>
                </span>
              </button>
              {p.featured && (
                <span className="pointer-events-none absolute -top-3 right-4 rounded-full bg-fg px-3 py-1 font-mono text-[10px] tracking-[0.18em] text-bg uppercase">
                  Featured · my own SaaS
                </span>
              )}
            </div>

            {/* the story copy */}
            <div className="relative md:order-1 md:col-span-5 md:self-center">
              <span
                aria-hidden="true"
                className="text-outline-strong pointer-events-none absolute -top-10 -left-2 hidden font-serif text-[11rem] leading-none italic select-none md:block lg:text-[14rem]"
              >
                {pad(active + 1)}
              </span>
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={p.id}
                  className="relative"
                  initial={{ opacity: 0, y: 26 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -18, transition: { duration: 0.25 } }}
                  transition={{ duration: 0.7, ease: EASE }}
                >
                  <div className="flex items-center justify-between gap-3 font-mono text-[10px] tracking-[0.18em] text-muted uppercase">
                    <span>{p.kind}</span>
                    <span>{p.year}</span>
                  </div>
                  <h3 className="mt-3 text-[clamp(1.7rem,3.6vw,3.4rem)] leading-[0.98] font-medium tracking-[-0.045em]">{p.title}</h3>
                  <p className="mt-4 line-clamp-3 max-w-[48ch] text-[15px] leading-relaxed text-muted md:line-clamp-none md:text-base">{p.summary}</p>
                  <div className="mt-5 hidden items-baseline gap-3 border-t border-line pt-4 sm:flex">
                    <span className="text-2xl font-medium tracking-[-0.04em]">{p.facts[0].value}</span>
                    <span className="text-sm text-muted">{p.facts[0].label}</span>
                  </div>
                  <ul className="mt-4 hidden flex-wrap gap-1.5 sm:flex" aria-label="Technologies">
                    {p.stack.map((s) => (
                      <li key={s} className="rounded-full border border-line px-2.5 py-0.5 font-mono text-[10.5px] text-muted">
                        {s}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-5 flex flex-wrap items-center gap-3 md:mt-7">
                    <button
                      type="button"
                      onClick={() => setOpenId(p.id)}
                      className="group inline-flex items-center gap-2 rounded-full bg-fg px-5 py-2.5 text-sm font-medium text-bg"
                    >
                      Open case study
                      <ArrowUpRight size={14} className="transition-transform duration-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </button>
                    <a
                      href={whatsappLink(`Hi Shamroza! I saw "${p.title}" on your portfolio and I need something similar.`)}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 rounded-full border border-line px-5 py-2.5 text-sm transition-colors hover:border-fg"
                    >
                      <WhatsApp size={15} className="text-[#25d366]" /> Want one like this?
                    </a>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <CaseStudyOverlay
            key="case"
            p={open}
            onClose={() => setOpenId(null)}
            onNext={() => setOpenId(projects[(projects.indexOf(open) + 1) % projects.length].id)}
          />
        )}
      </AnimatePresence>
    </section>
  );
}

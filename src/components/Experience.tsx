'use client';

import { useEffect, useRef, useState } from 'react';
import { motion, useMotionValueEvent, useScroll, useSpring, useTransform, type MotionValue } from 'framer-motion';
import { Play } from 'lucide-react';
import { disciplines, timeline } from '../data/portfolio';
import { scrollToY } from '../lib/scroll';
import SectionLabel from './ui/SectionLabel';
import SplitText from './ui/SplitText';

type Chapter = { id: string; period: string; title: string; org: string; kind: string; points: string[]; roles?: typeof disciplines };

// The film's chapters: each timeline entry, then one closing chapter for the other roles.
const CHAPTERS: Chapter[] = [
  ...timeline.map((t, i) => ({ id: `t${i}`, period: t.period, title: t.title, org: t.org, kind: t.kind, points: t.points })),
  { id: 'roles', period: '2023 — 2026', title: 'Also building as', org: 'Tech2D Solutions', kind: 'Roles', points: [], roles: disciplines },
];
const N = CHAPTERS.length;
/** Scroll distance per chapter, in viewport heights. */
const STEP = 0.9;
/** The "running time" shown on the player, purely decorative. */
const RUNTIME = N * 12;
const pad = (n: number) => String(n).padStart(2, '0');
const tc = (s: number) => `${pad(Math.floor(s / 60))}:${pad(Math.floor(s % 60))}`;

/** Scroll progress (0–1) → chapter position with a pause on each chapter: frames hold centred, then glide. */
function dwell(v: number) {
  const t = Math.min(N - 1, Math.max(0, v * (N - 1)));
  const i = Math.floor(t);
  const f = Math.min(1, Math.max(0, (t - i - 0.3) / 0.4));
  return i + f * f * (3 - 2 * f);
}

function Frame({ c, i, pos }: { c: Chapter; i: number; pos: MotionValue<number> }) {
  // 0 when this frame is centred, ±1 one frame away
  const d = useTransform(pos, (v) => v - i);
  const scale = useTransform(d, [-1, 0, 1], [0.88, 1, 0.88]);
  const opacity = useTransform(d, [-1.2, 0, 1.2], [0.35, 1, 0.35]);
  const blur = useTransform(d, (x) => `blur(${Math.min(4, Math.abs(x) * 3).toFixed(1)}px)`);

  return (
    <motion.article
      style={{ scale, opacity, filter: blur }}
      className="film-frame relative flex h-full w-[86vw] shrink-0 flex-col overflow-hidden rounded-[6px] border border-line bg-surface md:w-[64vw] lg:w-[56vw]"
    >
      <div className="film-holes" aria-hidden="true" />
      <div className="flex min-h-0 flex-1 flex-col px-6 py-6 md:px-10 md:py-9">
        <div className="flex items-center justify-between font-mono text-[10px] tracking-[0.2em] text-muted uppercase">
          <span>
            Chapter {pad(i + 1)} · {c.kind}
          </span>
          <span>{c.period}</span>
        </div>
        <div className="mt-auto pt-6">
          <p className="text-sm text-muted">{c.org}</p>
          <h3 className="mt-2 text-[clamp(1.8rem,4.2vw,4rem)] leading-[0.95] font-medium tracking-[-0.05em]">
            {c.roles ? (
              <>
                Also building <span className="font-serif font-normal italic">as</span>
              </>
            ) : (
              c.title
            )}
          </h3>
          {c.roles ? (
            <ul className="mt-6 grid gap-x-6 gap-y-4 sm:grid-cols-2">
              {c.roles.map((r) => (
                <li key={r.title} className="border-t border-line pt-3">
                  <span className="flex items-baseline justify-between gap-3">
                    <span className="font-medium tracking-[-0.02em]">{r.title}</span>
                    <span className="font-mono text-[9.5px] tracking-[0.16em] text-faint uppercase">{r.kind}</span>
                  </span>
                  <span className="mt-1 line-clamp-2 block text-sm text-muted">{r.detail}</span>
                </li>
              ))}
            </ul>
          ) : (
            <ul className="mt-6 space-y-2 text-[15px] leading-relaxed text-muted md:max-w-[62ch]">
              {c.points.map((pt, k) => (
                <li key={pt} className={`flex gap-3 ${k > 1 ? 'hidden sm:flex' : ''}`}>
                  <span className="mt-[0.75em] h-px w-2.5 shrink-0 bg-faint" />
                  <span>{pt}</span>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
      <div className="film-holes film-holes--bottom" aria-hidden="true" />
    </motion.article>
  );
}

/**
 * Experience, played like a film. The section pins and a strip of "frames" (one per chapter of
 * the path so far) slides past as you scroll, with a player bar underneath: running timecode,
 * chapter marks and a scrubber you can click to jump. Scroll is the play button.
 */
export default function Experience() {
  const track = useRef<HTMLDivElement>(null);
  const strip = useRef<HTMLDivElement>(null);
  const [dist, setDist] = useState(0);
  const [chapter, setChapter] = useState(0);
  const [time, setTime] = useState(0);

  const { scrollYProgress } = useScroll({ target: track, offset: ['start start', 'end end'] });
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 30, mass: 0.4 });
  const pos = useTransform(progress, dwell);
  const x = useTransform(pos, (v) => (-v / (N - 1)) * dist);

  useEffect(() => {
    const measure = () => {
      const el = strip.current;
      if (!el) return;
      const frames = el.querySelectorAll<HTMLElement>('.film-frame');
      const first = frames[0];
      const last = frames[frames.length - 1];
      if (!first || !last) return;
      // distance that brings the last frame's centre to where the first frame's centre starts
      setDist(last.offsetLeft + last.offsetWidth / 2 - (first.offsetLeft + first.offsetWidth / 2));
    };
    measure();
    // the strip itself keeps the page width, so watch the frames (their width follows the breakpoints)
    const ro = new ResizeObserver(measure);
    if (strip.current) {
      ro.observe(strip.current);
      Array.from(strip.current.children).forEach((c) => ro.observe(c));
    }
    window.addEventListener('load', measure);
    return () => {
      ro.disconnect();
      window.removeEventListener('load', measure);
    };
  }, []);

  useMotionValueEvent(scrollYProgress, 'change', (v) => {
    setChapter(Math.min(N - 1, Math.round(v * (N - 1))));
    setTime(v * RUNTIME);
  });

  const jump = (i: number) => {
    const el = track.current;
    if (!el) return;
    const top = el.getBoundingClientRect().top + window.scrollY;
    const span = el.offsetHeight - window.innerHeight;
    scrollToY(top + span * (i / (N - 1)));
  };

  return (
    <section id="experience" className="relative" aria-labelledby="experience-title">
      <div className="px-4 pt-24 md:px-8 md:pt-32">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <SectionLabel index="04">Experience</SectionLabel>
            <h2 id="experience-title" className="mt-6 text-[clamp(2rem,4vw,3.6rem)] leading-[0.98] font-medium tracking-[-0.045em]">
              <SplitText text="The path," className="block" />
              <SplitText text="so far." delay={0.12} className="block font-serif font-normal tracking-[-0.03em] italic" />
            </h2>
          </div>
          <p className="max-w-[34ch] text-sm text-muted md:text-right">A short film in {N} chapters. Scrolling is the play button.</p>
        </div>
      </div>

      <div ref={track} className="relative" style={{ height: `${(N - 1) * STEP * 100 + 100}svh` }}>
        <div className="sticky top-0 flex h-[100svh] flex-col overflow-hidden pt-20 pb-6 md:pt-24 md:pb-8">
          {/* player header */}
          <div className="flex items-center justify-between px-4 font-mono text-[10.5px] tracking-[0.2em] text-muted uppercase md:px-8">
            <span className="flex items-center gap-2">
              <span className="h-2 w-2 animate-pulse rounded-full bg-[#ff4d4d]" />
              Now playing
            </span>
            <span className="hidden truncate px-4 text-fg sm:block">{CHAPTERS[chapter].roles ? 'Also building as' : CHAPTERS[chapter].title}</span>
            <span className="tabular-nums">
              {tc(time)} <span className="text-faint">/ {tc(RUNTIME)}</span>
            </span>
          </div>

          {/* the film strip */}
          <div className="relative mt-5 min-h-0 flex-1 md:mt-7">
            <motion.div ref={strip} style={{ x }} className="flex h-full items-stretch gap-5 pl-[7vw] md:gap-8 md:pl-[18vw] lg:pl-[22vw]">
              {CHAPTERS.map((c, i) => (
                <Frame key={c.id} c={c} i={i} pos={pos} />
              ))}
              <div className="w-[7vw] shrink-0 md:w-[18vw] lg:w-[22vw]" aria-hidden="true" />
            </motion.div>
          </div>

          {/* scrubber */}
          <div className="mt-5 px-4 md:mt-7 md:px-8">
            <div className="flex items-center gap-4">
              <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-line">
                <Play size={13} className="translate-x-px" />
              </span>
              <div className="relative h-8 flex-1">
                <span className="absolute inset-x-0 top-1/2 h-[3px] -translate-y-1/2 rounded-full bg-line" />
                <motion.span className="absolute inset-x-0 top-1/2 h-[3px] origin-left -translate-y-1/2 rounded-full bg-fg" style={{ scaleX: progress }} />
                {CHAPTERS.map((c, i) => (
                  <button
                    key={c.id}
                    type="button"
                    onClick={() => jump(i)}
                    aria-label={`Jump to chapter ${i + 1}: ${c.title}`}
                    className="group absolute top-1/2 -translate-x-1/2 -translate-y-1/2 p-2"
                    style={{ left: `${(i / (N - 1)) * 100}%` }}
                  >
                    <span className={`block h-3 w-3 rounded-full border-2 transition-colors ${i <= chapter ? 'border-fg bg-fg' : 'border-line bg-bg'} group-hover:border-fg`} />
                  </button>
                ))}
              </div>
            </div>
            <div className="mt-2 hidden justify-between pl-[52px] font-mono text-[9.5px] tracking-[0.14em] text-faint uppercase md:flex">
              {CHAPTERS.map((c, i) => (
                <span key={c.id} className={i === chapter ? 'text-fg' : ''}>
                  {pad(i + 1)} {c.kind}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

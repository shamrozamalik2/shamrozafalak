'use client';

import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useInView, useScroll, useSpring } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { workSteps, whatsappLink } from '../data/portfolio';
import SectionLabel from './ui/SectionLabel';
import SplitText from './ui/SplitText';
import Magnetic from './ui/Magnetic';
import { WhatsApp } from './ui/BrandIcons';

const EASE = [0.16, 1, 0.3, 1] as const;

function Step({ s, i, onActive, active }: { s: (typeof workSteps)[number]; i: number; onActive: (i: number) => void; active: boolean }) {
  const ref = useRef<HTMLLIElement>(null);
  const inView = useInView(ref, { margin: '-45% 0px -45% 0px' });
  useEffect(() => {
    if (inView) onActive(i);
  }, [inView, i, onActive]);
  return (
    <li ref={ref} className="relative flex min-h-[46svh] flex-col justify-center pl-10 md:min-h-[56svh] md:pl-14">
      <span
        aria-hidden="true"
        className={`absolute top-1/2 left-0 grid h-[21px] w-[21px] -translate-y-1/2 place-items-center rounded-full border transition-colors duration-500 ${
          active ? 'border-fg bg-fg' : 'border-line bg-bg'
        }`}
      >
        <span className={`h-1.5 w-1.5 rounded-full transition-colors duration-500 ${active ? 'bg-bg' : 'bg-line'}`} />
      </span>
      <div className={`transition-opacity duration-500 ${active ? 'opacity-100' : 'opacity-35'}`}>
        <span className="font-mono text-[11px] tracking-[0.2em] text-muted uppercase">
          Step {s.index} · {s.time}
        </span>
        <h3 className="mt-3 text-[clamp(2rem,4.6vw,4.4rem)] leading-[0.95] font-medium tracking-[-0.05em]">{s.title}</h3>
        <p className="mt-4 max-w-[42ch] text-[clamp(1rem,1.3vw,1.2rem)] leading-relaxed text-muted">{s.text}</p>
      </div>
    </li>
  );
}

/**
 * How a project runs. A rail draws down the page as you scroll; each step lights up as it
 * crosses the middle of the screen while a big counter on the left keeps your place.
 * It ends on the one thing that starts it all: a WhatsApp message.
 */
export default function Process() {
  const list = useRef<HTMLOListElement>(null);
  const [active, setActive] = useState(0);
  const { scrollYProgress } = useScroll({ target: list, offset: ['start 55%', 'end 55%'] });
  const rail = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });
  const s = workSteps[active];

  return (
    <section id="process" className="relative px-4 py-24 md:px-8 md:py-32" aria-labelledby="process-title">
      <SectionLabel index="05">How I work</SectionLabel>
      <div className="mt-10 grid gap-10 md:grid-cols-12 md:gap-6">
        <div className="md:col-span-5">
          <div className="md:sticky md:top-28">
            <h2 id="process-title" className="text-[clamp(2rem,4vw,3.6rem)] leading-[0.98] font-medium tracking-[-0.045em]">
              <SplitText text="From one message" className="block" />
              <SplitText text="to launch day." delay={0.12} className="block font-serif font-normal tracking-[-0.03em] italic" />
            </h2>
            <div className="relative mt-10 hidden h-[14rem] overflow-hidden md:block">
              <AnimatePresence mode="popLayout" initial={false}>
                <motion.span
                  key={s.index}
                  className="text-outline-strong absolute top-0 left-0 font-serif text-[14rem] leading-[0.9] italic select-none"
                  initial={{ y: '100%', opacity: 0 }}
                  animate={{ y: '0%', opacity: 1 }}
                  exit={{ y: '-100%', opacity: 0 }}
                  transition={{ duration: 0.7, ease: EASE }}
                  aria-hidden="true"
                >
                  {s.index}
                </motion.span>
              </AnimatePresence>
            </div>
            <p className="mt-4 hidden max-w-[34ch] text-sm text-muted md:block">
              You always know what is being built, what it costs and when it ships.
            </p>
          </div>
        </div>

        <div className="md:col-span-7">
          <ol ref={list} className="relative">
            <span aria-hidden="true" className="absolute top-0 bottom-0 left-[10px] w-px bg-line" />
            <motion.span aria-hidden="true" style={{ scaleY: rail }} className="absolute top-0 bottom-0 left-[10px] w-px origin-top bg-fg" />
            {workSteps.map((st, i) => (
              <Step key={st.index} s={st} i={i} active={i === active} onActive={setActive} />
            ))}
          </ol>

          <div className="mt-6 flex flex-col gap-6 rounded-[10px] border border-line bg-surface p-6 sm:flex-row sm:items-center sm:justify-between md:ml-14 md:p-8">
            <div>
              <p className="font-mono text-[10.5px] tracking-[0.2em] text-muted uppercase">Step 00 · Today</p>
              <p className="mt-2 text-[clamp(1.4rem,2.2vw,2rem)] leading-tight font-medium tracking-[-0.035em]">
                It all starts with <span className="font-serif font-normal italic">one message.</span>
              </p>
            </div>
            <Magnetic>
              <a href={whatsappLink()} target="_blank" rel="noreferrer" className="wa-btn group inline-flex shrink-0 items-center gap-3 rounded-full px-6 py-3.5 text-sm font-medium">
                <WhatsApp size={18} /> Message me on WhatsApp
                <ArrowUpRight size={16} className="transition-transform duration-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </Magnetic>
          </div>
        </div>
      </div>
    </section>
  );
}

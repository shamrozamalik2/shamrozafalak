'use client';

import { useEffect } from 'react';
import Link from 'next/link';
import { MotionConfig } from 'framer-motion';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import { initSmoothScroll } from '../lib/scroll';
import { PBC, PBC_ARCHITECTURE, PBC_CONTRIBUTION, PBC_FEATURES, PBC_MOBILE_POINTS, PBC_MODULES, PBC_PROBLEMS, PBC_SHOWCASE } from '../data/probusiness';
import Nav from './Nav';
import PullCord from './PullCord';
import WhatsAppFab from './WhatsAppFab';
import Contact from './Contact';
import SectionLabel from './ui/SectionLabel';
import SplitText from './ui/SplitText';
import Reveal from './ui/Reveal';

const Shot = ({ src, alt }: { src: string; alt: string }) => (
  // eslint-disable-next-line @next/next/no-img-element
  <img src={src} alt={alt} loading="lazy" decoding="async" className="project-shot block h-full w-full object-cover" />
);

/** The full ProBusinessCloud write-up, in the same design language as the home page. */
export default function CaseStudyPage() {
  useEffect(() => initSmoothScroll(), []);

  return (
    <MotionConfig reducedMotion="user">
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <PullCord />
      <Nav ready base="/" />
      <main id="main">
        {/* Intro */}
        <section className="relative px-4 pt-32 pb-16 md:px-8 md:pt-44" aria-labelledby="cs-title">
          <Link href="/#projects" className="group inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.2em] text-muted uppercase hover:text-fg">
            <ArrowLeft size={14} className="transition-transform duration-500 group-hover:-translate-x-1" /> All projects
          </Link>
          <div className="mt-10 font-mono text-[11px] tracking-[0.2em] text-muted uppercase">
            {PBC.category} · {PBC.role}
          </div>
          <h1 id="cs-title" className="mt-4 text-[clamp(3rem,11vw,10rem)] leading-[0.88] font-medium tracking-[-0.06em]">
            <SplitText text={PBC.name} immediate className="block" />
          </h1>
          <SplitText
            as="p"
            text={PBC.tagline}
            immediate
            delay={0.2}
            className="mt-4 block font-serif text-[clamp(1.8rem,3.6vw,3.2rem)] leading-[1.05] tracking-[-0.02em] italic"
          />
          <Reveal delay={0.3}>
            <p className="mt-8 max-w-[60ch] text-[clamp(1.05rem,1.5vw,1.3rem)] leading-[1.5] text-muted">{PBC.description}</p>
          </Reveal>
          <Reveal delay={0.4}>
            <ul className="mt-8 flex flex-wrap gap-2">
              {PBC.tech.map((t) => (
                <li key={t} className="rounded-full border border-line px-3.5 py-1.5 font-mono text-xs text-muted">
                  {t}
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={0.2} className="mt-14 aspect-[16/10] overflow-hidden rounded-[3px] border border-line md:aspect-[21/10]">
            <Shot src={PBC.images.dashboardMonth} alt="ProBusinessCloud dashboard, This Month view (demo data)" />
          </Reveal>
        </section>

        {/* Problems */}
        <section className="px-4 py-24 md:px-8 md:py-32" aria-labelledby="cs-problems">
          <SectionLabel index="01">The problem</SectionLabel>
          <h2 id="cs-problems" className="mt-6 text-[clamp(2rem,4vw,3.6rem)] leading-[0.98] font-medium tracking-[-0.045em]">
            <SplitText text="Running a shop" className="block" />
            <SplitText text="shouldn't take five tools." delay={0.12} className="block font-serif font-normal tracking-[-0.03em] italic" />
          </h2>
          <ul className="mt-14 border-t border-line">
            {PBC_PROBLEMS.map((p, i) => (
              <Reveal as="li" key={p.area} delay={i * 0.05} y={16} className="grid gap-4 border-b border-line py-8 md:grid-cols-12 md:gap-6">
                <span className="font-mono text-[11px] tracking-[0.2em] text-muted uppercase md:col-span-3">{p.area}</span>
                <p className="text-muted md:col-span-4">{p.problem}</p>
                <p className="text-[clamp(1.05rem,1.3vw,1.2rem)] leading-[1.5] md:col-span-5">{p.solution}</p>
              </Reveal>
            ))}
          </ul>
        </section>

        {/* Showcase */}
        <section className="px-4 py-24 md:px-8 md:py-32" aria-labelledby="cs-product">
          <SectionLabel index="02">The product</SectionLabel>
          <h2 id="cs-product" className="mt-6 text-[clamp(2rem,4vw,3.6rem)] leading-[0.98] font-medium tracking-[-0.045em]">
            <SplitText text="One platform," className="block" />
            <SplitText text="every operation." delay={0.12} className="block font-serif font-normal tracking-[-0.03em] italic" />
          </h2>
          <div className="mt-16 space-y-24 md:space-y-32">
            {PBC_SHOWCASE.map((s, i) => (
              <article key={s.id} className="grid items-center gap-10 md:grid-cols-12 md:gap-6">
                <Reveal className={`md:col-span-7 ${i % 2 ? 'md:order-2 md:col-start-6' : ''}`}>
                  <div className="aspect-[16/10] overflow-hidden rounded-[3px] border border-line">
                    <Shot src={s.image} alt={s.caption} />
                  </div>
                  <p className="mt-3 font-mono text-[10.5px] tracking-[0.08em] text-faint">{s.caption}</p>
                </Reveal>
                <Reveal delay={0.1} className={`md:col-span-4 ${i % 2 ? 'md:order-1 md:col-start-1' : 'md:col-start-9'}`}>
                  <span className="font-mono text-xs text-faint">{String(i + 1).padStart(2, '0')}</span>
                  <h3 className="mt-3 text-[clamp(1.6rem,2.4vw,2.2rem)] leading-[1.05] font-medium tracking-[-0.04em]">{s.title}</h3>
                  <p className="mt-4 leading-relaxed text-muted">{s.text}</p>
                  <ul className="mt-6 space-y-2 text-[15px]">
                    {s.points.map((pt) => (
                      <li key={pt} className="flex gap-3">
                        <span className="mt-[0.75em] h-px w-2.5 shrink-0 bg-faint" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </Reveal>
              </article>
            ))}
          </div>
        </section>

        {/* Modules + features */}
        <section className="px-4 py-24 md:px-8 md:py-32" aria-labelledby="cs-features">
          <SectionLabel index="03">Features</SectionLabel>
          <h2 id="cs-features" className="mt-6 text-[clamp(2rem,4vw,3.6rem)] leading-[0.98] font-medium tracking-[-0.045em]">
            <SplitText text="Everything a business" className="block" />
            <SplitText text="runs on, in one sidebar." delay={0.12} className="block font-serif font-normal tracking-[-0.03em] italic" />
          </h2>
          <ul className="mt-14 grid gap-px overflow-hidden rounded-[3px] border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
            {PBC_FEATURES.map((f, i) => (
              <Reveal as="li" key={f.title} delay={(i % 4) * 0.04} y={12} className="h-full bg-bg">
                <div className="group flex h-full flex-col gap-5 p-5 transition-colors duration-300 hover:bg-fg hover:text-bg">
                  <f.icon size={18} strokeWidth={1.5} className="text-muted transition-colors group-hover:text-bg" />
                  <span>
                    <span className="block font-medium tracking-[-0.02em]">{f.title}</span>
                    <span className="mt-1.5 block text-sm leading-relaxed text-muted transition-colors group-hover:text-bg/70">{f.text}</span>
                  </span>
                </div>
              </Reveal>
            ))}
          </ul>
          <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-6">
            {PBC_MODULES.map((m, i) => (
              <Reveal key={m.group} delay={i * 0.04} y={12}>
                <h3 className="border-t border-fg pt-4 font-mono text-[11px] tracking-[0.2em] uppercase">{m.group}</h3>
                <ul className="mt-3 space-y-1.5 text-sm text-muted">
                  {m.items.map((it) => (
                    <li key={it}>{it}</li>
                  ))}
                </ul>
              </Reveal>
            ))}
          </div>
        </section>

        {/* Architecture + mobile */}
        <section className="px-4 py-24 md:px-8 md:py-32" aria-labelledby="cs-arch">
          <SectionLabel index="04">Architecture</SectionLabel>
          <div className="mt-10 grid gap-14 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-6">
              <h2 id="cs-arch" className="text-[clamp(2rem,4vw,3.6rem)] leading-[0.98] font-medium tracking-[-0.045em]">
                <SplitText text="Two clients," className="block" />
                <SplitText text="one API." delay={0.12} className="block font-serif font-normal tracking-[-0.03em] italic" />
              </h2>
              <ol className="mt-12 space-y-4">
                {PBC_ARCHITECTURE.map((l, i) => (
                  <Reveal as="li" key={l.layer} delay={i * 0.08} className="rounded-[3px] border border-line p-5">
                    <span className="font-mono text-[10px] tracking-[0.2em] text-muted uppercase">{l.layer}</span>
                    <div className="mt-3 flex flex-wrap gap-3">
                      {l.items.map((it) => (
                        <span key={it.name} className="inline-flex items-center gap-3 rounded-full border border-line bg-surface px-4 py-2 text-sm">
                          {it.name}
                          <span className="font-mono text-[11px] text-muted">{it.tech}</span>
                        </span>
                      ))}
                    </div>
                  </Reveal>
                ))}
              </ol>
            </div>
            <div className="grid items-center gap-8 sm:grid-cols-2 lg:col-span-6">
              <Reveal className="mx-auto w-full max-w-[280px]">
                <div className="aspect-[9/19] overflow-hidden rounded-[28px] border border-line">
                  <Shot src={PBC.images.mobileHome} alt="ProBusinessCloud Flutter mobile app, home screen (demo data)" />
                </div>
              </Reveal>
              <Reveal delay={0.1}>
                <h3 className="font-mono text-[11px] tracking-[0.2em] text-muted uppercase">{PBC.platforms}</h3>
                <ul className="mt-5 space-y-3">
                  {PBC_MOBILE_POINTS.map((pt) => (
                    <li key={pt} className="flex gap-3 text-[15px] leading-relaxed">
                      <span className="mt-[0.6em] h-1.5 w-1.5 shrink-0 rounded-full bg-fg" />
                      {pt}
                    </li>
                  ))}
                </ul>
              </Reveal>
            </div>
          </div>
        </section>

        {/* Contribution */}
        <section className="px-4 py-24 md:px-8 md:py-32" aria-labelledby="cs-role">
          <SectionLabel index="05">My role</SectionLabel>
          <h2 id="cs-role" className="mt-6 text-[clamp(2rem,4vw,3.6rem)] leading-[0.98] font-medium tracking-[-0.045em]">
            <SplitText text="Founder," className="block" />
            <SplitText text="and the whole stack." delay={0.12} className="block font-serif font-normal tracking-[-0.03em] italic" />
          </h2>
          <ul className="mt-14 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {PBC_CONTRIBUTION.map((c, i) => (
              <Reveal as="li" key={c.title} delay={(i % 3) * 0.06} className="border-t border-line pt-6">
                <c.icon size={18} strokeWidth={1.5} className="text-muted" />
                <h3 className="mt-5 text-xl font-medium tracking-[-0.03em]">{c.title}</h3>
                <p className="mt-2 leading-relaxed text-muted">{c.text}</p>
              </Reveal>
            ))}
          </ul>
          <Link href="/#projects" className="group mt-20 flex w-full items-end justify-between gap-6 border-t border-line pt-8">
            <span>
              <span className="font-mono text-[11px] tracking-[0.2em] text-muted uppercase">Back to</span>
              <span className="mt-3 block text-[clamp(2rem,5vw,4.5rem)] leading-[0.95] font-medium tracking-[-0.05em] transition-transform duration-700 ease-[cubic-bezier(.16,1,.3,1)] group-hover:translate-x-3">
                All projects
              </span>
            </span>
            <span className="grid h-14 w-14 shrink-0 place-items-center rounded-full border border-line transition-colors group-hover:bg-fg group-hover:text-bg">
              <ArrowUpRight size={18} />
            </span>
          </Link>
        </section>

        <Contact index="06" />
      </main>
      <WhatsAppFab />
      <div className="grain" aria-hidden="true" />
    </MotionConfig>
  );
}

'use client';

import { useEffect, useRef, useState } from 'react';
import { motion, useInView, useScroll } from 'framer-motion';
import { ArrowUp, ArrowUpRight, BriefcaseBusiness, Check, CheckCheck, Copy, Mail } from 'lucide-react';
import { Github, Linkedin, WhatsApp } from './ui/BrandIcons';
import { profile, whatsappLink } from '../data/portfolio';
import { scrollToId } from '../lib/scroll';
import SectionLabel from './ui/SectionLabel';
import SplitText from './ui/SplitText';
import Magnetic from './ui/Magnetic';
import Reveal from './ui/Reveal';
import Year from './ui/Year';

const EASE = [0.16, 1, 0.3, 1] as const;

/** Quick-start messages: each opens WhatsApp with that text already typed. */
const STARTERS = [
  'I need a GoHighLevel marketplace app',
  'I want a MERN web app built',
  'I need GHL automations & integrations',
  'I have a SaaS idea',
];

function CopyNumber() {
  const [copied, setCopied] = useState(false);
  const t = useRef(0);
  useEffect(() => () => window.clearTimeout(t.current), []);
  return (
    <button
      type="button"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(profile.whatsapp.display);
          setCopied(true);
          t.current = window.setTimeout(() => setCopied(false), 1800);
        } catch {
          window.open(whatsappLink(), '_blank', 'noreferrer');
        }
      }}
      className="inline-flex items-center gap-2 rounded-full border border-line px-4 py-2 text-sm text-muted transition-colors hover:border-fg hover:text-fg"
      aria-live="polite"
    >
      {copied ? <Check size={14} /> : <Copy size={14} />}
      {copied ? 'Number copied' : profile.whatsapp.display}
    </button>
  );
}

/** A little WhatsApp chat that plays out when it scrolls into view. */
function ChatPreview() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '0px 0px -15% 0px' });
  const bubble = (delay: number) => ({
    initial: { opacity: 0, y: 14, scale: 0.96 },
    animate: inView ? { opacity: 1, y: 0, scale: 1 } : {},
    transition: { duration: 0.6, delay, ease: EASE },
  });
  return (
    <div ref={ref} className="overflow-hidden rounded-[18px] border border-line bg-surface shadow-[var(--shadow)]">
      <div className="flex items-center gap-3 border-b border-line bg-bg/70 px-4 py-3">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={profile.portrait.src} alt="" className="h-10 w-10 rounded-full border border-line object-cover object-top" />
        <div className="min-w-0 flex-1">
          <p className="truncate text-sm font-medium">{profile.name}</p>
          <p className="flex items-center gap-1.5 text-[12px] text-muted">
            <span className="h-1.5 w-1.5 rounded-full bg-[#25d366]" /> Usually replies within 24 hours
          </p>
        </div>
        <WhatsApp size={20} className="text-[#25d366]" />
      </div>
      <div className="wa-wall space-y-3 px-4 py-5">
        <motion.div {...bubble(0.2)} className="max-w-[85%] rounded-2xl rounded-tl-sm border border-line bg-bg px-4 py-2.5 text-[14px] leading-snug">
          Hi! 👋 I&apos;m {profile.first}. Tell me what you want to build: a GHL app, a MERN product, an automation, anything.
          <span className="mt-1 block text-right font-mono text-[10px] text-faint">online</span>
        </motion.div>
        <motion.div {...bubble(0.9)} className="ml-auto max-w-[85%] rounded-2xl rounded-tr-sm bg-[#25d366]/90 px-4 py-2.5 text-[14px] leading-snug text-[#062b15]">
          {profile.whatsapp.message}
          <span className="mt-1 flex items-center justify-end gap-1 font-mono text-[10px] opacity-70">
            you <CheckCheck size={12} />
          </span>
        </motion.div>
        <motion.div {...bubble(1.6)} className="flex w-fit items-center gap-1 rounded-2xl rounded-tl-sm border border-line bg-bg px-4 py-3" aria-hidden="true">
          {[0, 1, 2].map((d) => (
            <span key={d} className="h-1.5 w-1.5 animate-bounce rounded-full bg-muted" style={{ animationDelay: `${d * 0.15}s` }} />
          ))}
        </motion.div>
      </div>
      <div className="border-t border-line p-3">
        <a
          href={whatsappLink()}
          target="_blank"
          rel="noreferrer"
          className="wa-btn group flex w-full items-center justify-center gap-3 rounded-full px-6 py-4 text-[15px] font-medium"
        >
          <WhatsApp size={20} /> Start the chat on WhatsApp
          <ArrowUpRight size={16} className="transition-transform duration-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </a>
      </div>
    </div>
  );
}

function BackToTop() {
  const { scrollYProgress } = useScroll();
  return (
    <Magnetic strength={0.5}>
      <button
        type="button"
        onClick={() => scrollToId('home')}
        aria-label="Back to top"
        className="group relative grid h-16 w-16 place-items-center rounded-full border border-line transition-colors hover:bg-fg hover:text-bg"
      >
        <svg className="absolute inset-0 -rotate-90" viewBox="0 0 64 64" aria-hidden="true">
          <motion.circle cx="32" cy="32" r="31" fill="none" stroke="currentColor" strokeWidth="1" style={{ pathLength: scrollYProgress }} />
        </svg>
        <ArrowUp size={18} className="transition-transform duration-500 group-hover:-translate-y-1" />
      </button>
    </Magnetic>
  );
}

const others = [
  { label: 'Email', href: `mailto:${profile.email}`, icon: Mail, note: profile.email },
  { label: 'LinkedIn', href: profile.links.linkedin, icon: Linkedin, note: 'Connect' },
  { label: 'Upwork', href: profile.links.upwork, icon: BriefcaseBusiness, note: 'Hire me' },
  { label: 'GitHub', href: profile.links.github, icon: Github, note: profile.links.githubHandle },
];

export default function Contact({ index = '05' }: { index?: string }) {
  return (
    <section id="contact" className="relative overflow-hidden px-4 pt-24 md:px-8 md:pt-32" aria-labelledby="contact-title">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-[10vh] right-[-10vw] -z-10 h-[90vh] w-[70vw] opacity-80"
        style={{ background: 'radial-gradient(50% 50% at 60% 40%, rgba(37,211,102,0.10), transparent 70%)' }}
      />
      <SectionLabel index={index}>Contact</SectionLabel>

      <h2 id="contact-title" className="mt-8 text-[clamp(2.6rem,6.4vw,6.8rem)] leading-[0.9] font-medium tracking-[-0.055em] md:mt-10">
        <SplitText text="Have an idea?" className="block" />
        <SplitText text="Let's talk on WhatsApp." delay={0.15} className="block font-serif font-normal tracking-[-0.035em] italic" />
      </h2>

      <div className="mt-12 grid gap-12 md:mt-16 md:grid-cols-12 md:gap-6">
        <div className="md:col-span-6 lg:col-span-6">
          <Reveal>
            <p className="max-w-[44ch] text-[clamp(1.05rem,1.4vw,1.25rem)] leading-relaxed text-muted">
              The fastest way to reach me is a WhatsApp message. Tell me what you need, a deadline if you have one, and I&apos;ll reply with
              questions or a short plan, <span className="text-fg">usually within 24 hours.</span>
            </p>
          </Reveal>

          <Reveal delay={0.1}>
            <p className="mt-10 font-mono text-[11px] tracking-[0.2em] text-muted uppercase">Tap a starter, it opens WhatsApp ready to send</p>
            <ul className="mt-4 flex flex-wrap gap-2">
              {STARTERS.map((s) => (
                <li key={s}>
                  <a
                    href={whatsappLink(`Hi Shamroza! ${s}.`)}
                    target="_blank"
                    rel="noreferrer"
                    className="group inline-flex items-center gap-2 rounded-full border border-line px-4 py-2.5 text-sm transition-colors hover:border-[#25d366] hover:bg-[#25d366]/10"
                  >
                    <WhatsApp size={14} className="text-[#25d366]" />
                    {s}
                  </a>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={0.15}>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <span className="text-sm text-muted">Or save the number:</span>
              <CopyNumber />
            </div>
          </Reveal>

          <Reveal delay={0.2}>
            <p className="mt-14 font-mono text-[11px] tracking-[0.2em] text-muted uppercase">Prefer something else?</p>
            <ul className="mt-3 grid sm:grid-cols-2 sm:gap-x-6">
              {others.map((l) => (
                <li key={l.label}>
                  <a
                    href={l.href}
                    {...(l.href.startsWith('http') ? { target: '_blank', rel: 'noreferrer' } : {})}
                    className="group flex items-center justify-between gap-4 border-t border-line py-3"
                  >
                    <span className="flex items-center gap-3">
                      <l.icon size={15} strokeWidth={1.5} className="text-muted transition-colors group-hover:text-fg" />
                      <span className="tracking-[-0.01em] transition-transform duration-500 ease-[cubic-bezier(.16,1,.3,1)] group-hover:translate-x-1">{l.label}</span>
                    </span>
                    <ArrowUpRight size={13} className="text-muted transition-transform duration-500 group-hover:rotate-45" />
                  </a>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>

        <Reveal delay={0.1} className="md:col-span-5 md:col-start-8 lg:col-span-5 lg:col-start-8">
          <ChatPreview />
        </Reveal>
      </div>

      <footer className="mt-20 border-t border-line md:mt-28">
        <div className="flex flex-col-reverse gap-6 py-8 sm:flex-row sm:items-center sm:justify-between">
          <div className="space-y-1 text-sm text-muted">
            <p>
              © <Year /> {profile.name}. Designed &amp; built by me.
            </p>
            <p className="font-mono text-[11px] tracking-[0.12em] text-faint uppercase">Next.js · TypeScript · GSAP · Framer Motion · Lenis</p>
          </div>
          <div className="flex items-center gap-5">
            <span className="hidden font-mono text-[11px] tracking-[0.2em] text-muted uppercase sm:block">Back to top</span>
            <BackToTop />
          </div>
        </div>
      </footer>
    </section>
  );
}

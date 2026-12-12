'use client';

import { useCallback, useEffect, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { initSmoothScroll, ScrollTrigger } from '../lib/scroll';
import Loader from './Loader';
import Nav from './Nav';
import PullCord from './PullCord';
import WhatsAppFab from './WhatsAppFab';
import Hero from './Hero';
import About from './About';
import Expertise from './Expertise';
import Projects from './Projects';
import Experience from './Experience';
import Process from './Process';
import Contact from './Contact';

export default function App() {
  const [ready, setReady] = useState(false);
  const done = useCallback(() => setReady(true), []);

  useEffect(() => initSmoothScroll(), []);
  useEffect(() => {
    if (ready) window.setTimeout(() => ScrollTrigger.refresh(), 300);
  }, [ready]);

  return (
    <MotionConfig reducedMotion="user">
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <Loader onDone={done} />
      <PullCord />
      <Nav ready={ready} />
      <main id="main">
        <Hero ready={ready} />
        <About />
        <Expertise />
        <Projects />
        <Experience />
        <Process />
        <Contact index="06" />
      </main>
      <WhatsAppFab />
      <div className="grain" aria-hidden="true" />
    </MotionConfig>
  );
}

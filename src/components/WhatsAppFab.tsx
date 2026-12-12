'use client';

import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { profile, whatsappLink } from '../data/portfolio';
import { WhatsApp } from './ui/BrandIcons';

/**
 * Floating WhatsApp button, bottom-right. It slides in once the hero is behind you and steps
 * aside while the contact section (which has its own big WhatsApp button) is on screen.
 */
export default function WhatsAppFab() {
  const [show, setShow] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const contact = document.getElementById('contact');
      const pastHero = window.scrollY > window.innerHeight * 0.7;
      const atContact = contact ? contact.getBoundingClientRect().top < window.innerHeight * 0.6 : false;
      setShow(pastHero && !atContact);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  // A one-time nudge label a few seconds after the button first appears.
  useEffect(() => {
    if (!show) return;
    const t = window.setTimeout(() => setOpen(true), 2500);
    const t2 = window.setTimeout(() => setOpen(false), 9000);
    return () => {
      window.clearTimeout(t);
      window.clearTimeout(t2);
    };
  }, [show]);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          className="fixed right-4 bottom-4 z-[66] flex items-center gap-3 md:right-8 md:bottom-8"
          initial={{ opacity: 0, y: 30, scale: 0.8 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 30, scale: 0.8 }}
          transition={{ type: 'spring', stiffness: 260, damping: 22 }}
          onPointerEnter={() => setOpen(true)}
          onPointerLeave={() => setOpen(false)}
        >
          <AnimatePresence>
            {open && (
              <motion.span
                initial={{ opacity: 0, x: 12 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 12 }}
                className="pointer-events-none hidden rounded-full border border-line bg-bg/90 px-4 py-2 text-sm whitespace-nowrap shadow-[var(--shadow)] backdrop-blur sm:block"
              >
                Have a project? <span className="font-medium">Message me</span>
              </motion.span>
            )}
          </AnimatePresence>
          <a
            href={whatsappLink()}
            target="_blank"
            rel="noreferrer"
            aria-label={`Chat with ${profile.first} on WhatsApp`}
            className="wa-btn relative grid h-14 w-14 place-items-center rounded-full"
          >
            <span aria-hidden="true" className="wa-ping absolute inset-0 rounded-full bg-[#25d366]" />
            <WhatsApp size={26} className="relative" />
          </a>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

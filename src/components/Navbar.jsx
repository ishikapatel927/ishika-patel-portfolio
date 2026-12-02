import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion';
import { FileText, Menu, Sparkles, X } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

const NAV_LINKS = [
  { label: 'About', href: '#about', id: 'about' },
  { label: 'Education', href: '#education', id: 'education' },
  { label: 'Skills', href: '#skills', id: 'skills' },
  { label: 'Projects', href: '#projects', id: 'projects' },
  { label: 'Credentials', href: '#certifications', id: 'certifications' },
  { label: 'Contact', href: '#contact', id: 'contact' },
];

export default function Navbar({ onOpenResume }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('');

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
      const scrollPos = window.scrollY + 150;
      let current = '';
      for (const link of NAV_LINKS) {
        const el = document.getElementById(link.id);
        if (el && el.offsetTop <= scrollPos) {
          current = link.id;
        }
      }
      setActiveSection(current);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className="fixed top-0 right-0 left-0 z-50">
      {/* Top Scrolled Curtain so cards never peek above the oval pill */}
      {isScrolled && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-16 bg-gradient-to-b from-porcelain-100 from-55% to-transparent"
        />
      )}

      {/* Top Scroll Reading Line */}
      <motion.div
        className="h-[3px] w-full origin-left bg-gradient-to-r from-berry-600 via-orchid-500 to-amber-500"
        style={{ scaleX }}
      />

      <div className="section-container pt-3 sm:pt-4">
        <nav
          aria-label="Primary Navigation"
          className={`mx-auto flex items-center justify-between rounded-full px-4 py-2.5 transition-all duration-300 sm:px-5 ${
            isScrolled
              ? 'border border-berry-200/85 bg-white/95 shadow-soft-rose backdrop-blur-xl'
              : 'border border-berry-200/60 bg-white/80 shadow-sm backdrop-blur-md'
          }`}
        >
          {/* Monogram Brand */}
          <a href="#hero" className="group flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-berry-700 to-orchid-600 font-display text-sm font-bold text-white shadow-glow-rose transition-transform duration-300 group-hover:scale-105">
              {portfolioData.personal.initials}
            </span>
            <div className="leading-tight">
              <span className="block font-display text-base font-bold tracking-tight text-plum-900">
                {portfolioData.personal.name}
              </span>
              <span className="hidden font-mono text-[10px] tracking-wider text-berry-700 uppercase sm:block">
                Artificial Intelligence
              </span>
            </div>
          </a>

          {/* Centered Desktop Nav Links */}
          <ul className="hidden items-center gap-1 md:flex">
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <li key={link.id}>
                  <a
                    href={link.href}
                    className={`relative rounded-full px-3.5 py-1.5 text-sm font-medium transition-colors ${
                      isActive ? 'text-berry-800' : 'text-plum-700 hover:text-berry-700'
                    }`}
                  >
                    {link.label}
                    {isActive && (
                      <motion.span
                        layoutId="ishika-nav-pill"
                        transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                        className="absolute inset-0 -z-10 rounded-full border border-berry-200 bg-berry-100/80"
                      />
                    )}
                  </a>
                </li>
              );
            })}
          </ul>

          {/* Actions */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onOpenResume}
              className="hidden items-center gap-1.5 rounded-full bg-plum-900 px-4 py-2 text-xs font-semibold text-white transition-all duration-200 hover:bg-berry-700 hover:shadow-glow-rose sm:inline-flex"
            >
              <FileText className="h-3.5 w-3.5" />
              CV
            </button>

            <a
              href="#contact"
              className="hidden items-center gap-1 rounded-full border border-berry-300 bg-berry-50 px-3.5 py-2 text-xs font-semibold text-berry-800 transition-colors hover:bg-berry-100 lg:inline-flex"
            >
              <Sparkles className="h-3.5 w-3.5 text-berry-600" />
              Hire Me
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-berry-200 bg-white text-plum-900 transition-colors hover:bg-berry-50 md:hidden"
            >
              {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </nav>

        {/* Mobile Drawer */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
              className="mt-2 overflow-hidden rounded-3xl border border-berry-200/80 bg-white/95 p-3 shadow-soft-rose backdrop-blur-xl md:hidden"
            >
              <ul className="flex flex-col gap-1">
                {NAV_LINKS.map((link) => (
                  <li key={link.id}>
                    <a
                      href={link.href}
                      onClick={() => setMobileOpen(false)}
                      className={`block rounded-2xl px-4 py-2.5 text-sm font-medium transition-colors ${
                        activeSection === link.id
                          ? 'bg-berry-100 text-berry-800'
                          : 'text-plum-800 hover:bg-berry-50'
                      }`}
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
                <li className="mt-1 border-t border-berry-100 pt-2">
                  <button
                    type="button"
                    onClick={() => {
                      setMobileOpen(false);
                      onOpenResume();
                    }}
                    className="flex w-full items-center justify-center gap-2 rounded-2xl bg-plum-900 px-4 py-2.5 text-sm font-semibold text-white"
                  >
                    <FileText className="h-4 w-4" />
                    View &amp; Download CV
                  </button>
                </li>
              </ul>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}

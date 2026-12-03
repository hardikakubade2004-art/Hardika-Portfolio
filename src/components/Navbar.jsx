import React, { useEffect, useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Menu,
  X,
  Download,
  Github,
  Linkedin,
  ChevronDown,
  FileText,
} from 'lucide-react';
import HKLogo from './HKLogo';
import { personalInfo } from '../data/portfolioData';

const PRIMARY_LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'education', label: 'Education' },
  { id: 'projects', label: 'Projects' },
  { id: 'designs', label: 'Designs' },
];

const SECONDARY_LINKS = [
  { id: 'achievements', label: 'Achievements' },
  { id: 'certifications', label: 'Certifications' },
];

const ALL_LINKS = [
  ...PRIMARY_LINKS,
  ...SECONDARY_LINKS,
  { id: 'contact', label: 'Contact' },
];

export default function Navbar() {
  const [activeSection, setActiveSection] = useState('home');
  const [scrolled, setScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);
  const moreRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 24);
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(docHeight > 0 ? Math.min(100, (y / docHeight) * 100) : 0);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Track active section with IntersectionObserver
  useEffect(() => {
    const sections = ALL_LINKS.map((l) => document.getElementById(l.id)).filter(Boolean);
    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: '-25% 0px -55% 0px',
        threshold: [0.1, 0.25, 0.5],
      }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  // Close dropdowns on Escape or outside click
  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === 'Escape') {
        setMobileOpen(false);
        setMoreOpen(false);
      }
    };
    const handleClickOutside = (e) => {
      if (moreRef.current && !moreRef.current.contains(e.target)) {
        setMoreOpen(false);
      }
    };

    window.addEventListener('keydown', handleKey);
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      window.removeEventListener('keydown', handleKey);
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const handleLinkClick = () => {
    setMobileOpen(false);
    setMoreOpen(false);
  };

  const hasResume = Boolean(personalInfo.resumePath);
  const isSecondaryActive = SECONDARY_LINKS.some((l) => l.id === activeSection);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-[#080C14]/88 backdrop-blur-xl border-b border-slate-800/80 shadow-lg shadow-black/25'
          : 'bg-[#080C14]/65 backdrop-blur-md border-b border-transparent'
      }`}
    >
      {/* Top Scroll Progress Indicator */}
      <div
        aria-hidden="true"
        className="h-[2px] bg-gradient-to-r from-cyan-400 via-sky-400 to-teal-400 transition-[width] duration-150"
        style={{ width: `${scrollProgress}%` }}
      />

      <nav
        aria-label="Primary Navigation"
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-[70px] flex items-center justify-between gap-4"
      >
        {/* Left: HK Monogram */}
        <a
          href="#home"
          onClick={handleLinkClick}
          className="shrink-0 focus-visible:outline-cyan-400 rounded-lg"
          aria-label="Hardika Kubade Home"
        >
          <HKLogo size={36} showText />
        </a>

        {/* Desktop Nav Links (xl shows all 8 cleanly; lg groups 2 secondary links into "More") */}
        <div className="hidden lg:flex items-center gap-1">
          {PRIMARY_LINKS.map((link) => {
            const active = activeSection === link.id;
            return (
              <a
                key={link.id}
                href={`#${link.id}`}
                className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                  active
                    ? 'text-cyan-300 bg-cyan-500/10'
                    : 'text-slate-300 hover:text-white hover:bg-slate-800/50'
                }`}
              >
                {link.label}
              </a>
            );
          })}

          {/* Secondary links shown inline on xl+ */}
          <div className="hidden xl:flex items-center gap-1">
            {SECONDARY_LINKS.map((link) => {
              const active = activeSection === link.id;
              return (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                    active
                      ? 'text-cyan-300 bg-cyan-500/10'
                      : 'text-slate-300 hover:text-white hover:bg-slate-800/50'
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
          </div>

          {/* Secondary dropdown on lg (1024px–1279px) to prevent overcrowding */}
          <div className="relative xl:hidden" ref={moreRef}>
            <button
              type="button"
              onClick={() => setMoreOpen((prev) => !prev)}
              aria-expanded={moreOpen}
              aria-haspopup="true"
              className={`inline-flex items-center gap-1 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                isSecondaryActive || moreOpen
                  ? 'text-cyan-300 bg-cyan-500/10'
                  : 'text-slate-300 hover:text-white hover:bg-slate-800/50'
              }`}
            >
              More
              <ChevronDown
                className={`w-4 h-4 transition-transform duration-200 ${moreOpen ? 'rotate-180' : ''}`}
              />
            </button>

            <AnimatePresence>
              {moreOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 8 }}
                  transition={{ duration: 0.16 }}
                  className="absolute right-0 mt-2 w-48 rounded-xl bg-[#0B1120] border border-slate-700/80 shadow-xl py-1.5 z-50"
                >
                  {SECONDARY_LINKS.map((link) => {
                    const active = activeSection === link.id;
                    return (
                      <a
                        key={link.id}
                        href={`#${link.id}`}
                        onClick={handleLinkClick}
                        className={`block px-4 py-2 text-sm transition-colors ${
                          active
                            ? 'text-cyan-300 bg-cyan-500/10'
                            : 'text-slate-300 hover:text-white hover:bg-slate-800/70'
                        }`}
                      >
                        {link.label}
                      </a>
                    );
                  })}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <a
            href="#contact"
            className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
              activeSection === 'contact'
                ? 'text-cyan-300 bg-cyan-500/10'
                : 'text-slate-300 hover:text-white hover:bg-slate-800/50'
            }`}
          >
            Contact
          </a>
        </div>

        {/* Right: Social icons + Resume CTA */}
        <div className="hidden lg:flex items-center gap-2.5 shrink-0">
          <a
            href={personalInfo.social.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Hardika Kubade GitHub Profile"
            className="p-2 rounded-lg text-slate-300 hover:text-cyan-300 hover:bg-slate-800/60 transition-colors"
          >
            <Github className="w-4 h-4" />
          </a>
          <a
            href={personalInfo.social.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Hardika Kubade LinkedIn Profile"
            className="p-2 rounded-lg text-slate-300 hover:text-cyan-300 hover:bg-slate-800/60 transition-colors"
          >
            <Linkedin className="w-4 h-4" />
          </a>

          {hasResume && (
            <a
              href={personalInfo.resumePath}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold bg-gradient-to-r from-cyan-400 to-teal-400 text-[#080C14] hover:brightness-110 transition-all shadow-md shadow-cyan-500/15"
            >
              <FileText className="w-4 h-4" />
              Resume
            </a>
          )}
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={mobileOpen}
          className="lg:hidden p-2 rounded-lg text-slate-200 hover:bg-slate-800/70 border border-slate-700/60 transition-colors"
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </nav>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22 }}
            className="lg:hidden overflow-hidden bg-[#0B1120]/98 backdrop-blur-xl border-b border-slate-800"
          >
            <div className="px-4 py-4 space-y-1.5">
              {ALL_LINKS.map((link) => {
                const active = activeSection === link.id;
                return (
                  <a
                    key={link.id}
                    href={`#${link.id}`}
                    onClick={handleLinkClick}
                    className={`block px-3.5 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                      active
                        ? 'text-cyan-300 bg-cyan-500/10 border border-cyan-500/20'
                        : 'text-slate-300 hover:text-white hover:bg-slate-800/60'
                    }`}
                  >
                    {link.label}
                  </a>
                );
              })}

              <div className="pt-3 mt-3 border-t border-slate-800 flex flex-wrap items-center gap-3">
                {hasResume && (
                  <a
                    href={personalInfo.resumePath}
                    download={personalInfo.resumeFileName}
                    onClick={handleLinkClick}
                    className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg text-sm font-semibold bg-gradient-to-r from-cyan-400 to-teal-400 text-[#080C14]"
                  >
                    <Download className="w-4 h-4" />
                    Download Resume
                  </a>
                )}
                <a
                  href={personalInfo.social.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  className="p-2.5 rounded-lg bg-[#141E2E] border border-slate-700/70 text-slate-200 hover:text-cyan-300"
                >
                  <Github className="w-4 h-4" />
                </a>
                <a
                  href={personalInfo.social.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="p-2.5 rounded-lg bg-[#141E2E] border border-slate-700/70 text-slate-200 hover:text-cyan-300"
                >
                  <Linkedin className="w-4 h-4" />
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

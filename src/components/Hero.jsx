import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowRight,
  Download,
  ExternalLink,
  Github,
  Linkedin,
  Mail,
  ChevronDown,
  Code2,
  Figma,
  Sparkles,
} from 'lucide-react';
import { personalInfo } from '../data/portfolioData';

export default function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % personalInfo.rotatingRoles.length);
    }, 3200);
    return () => clearInterval(interval);
  }, []);

  const hasResume = Boolean(personalInfo.resumePath);

  return (
    <section
      id="home"
      className="relative min-h-[calc(100vh-4rem)] pt-24 pb-16 lg:pt-28 lg:pb-20 flex items-center overflow-hidden bg-[#080C14]"
    >
      {/* Subtle Background Grid & Soft Cyan/Teal Glows */}
      <div aria-hidden="true" className="absolute inset-0 bg-grid-pattern opacity-80 pointer-events-none" />
      <div
        aria-hidden="true"
        className="absolute -top-28 -left-24 w-[420px] h-[420px] rounded-full bg-cyan-500/12 blur-[120px] pointer-events-none"
      />
      <div
        aria-hidden="true"
        className="absolute bottom-0 right-0 w-[520px] h-[520px] rounded-full bg-teal-500/10 blur-[140px] pointer-events-none"
      />

      {/* Decorative Floating Code Bracket Accent */}
      <div
        aria-hidden="true"
        className="hidden xl:block absolute top-28 left-10 font-mono text-xs text-cyan-400/25 select-none pointer-events-none"
      >
        &lt;section id=&quot;portfolio&quot;&gt;
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* LEFT COLUMN: Editorial Introduction & CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: 'easeOut' }}
            className="lg:col-span-6 xl:col-span-6 space-y-6 text-left"
          >
            {/* Availability Pill */}
            <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-[#141E2E]/90 border border-cyan-500/30 shadow-sm">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-teal-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-teal-400" />
              </span>
              <span className="text-xs font-medium text-teal-200 tracking-wide">
                {personalInfo.availabilityText}
              </span>
            </div>

            {/* Greeting + Oversized Editorial Name */}
            <div className="space-y-2">
              <p className="font-mono text-xs sm:text-sm uppercase tracking-[0.26em] text-cyan-300">
                {personalInfo.greeting}
              </p>
              <h1 className="font-display font-bold tracking-tight leading-[0.98] text-[2.85rem] sm:text-6xl xl:text-[4.5rem]">
                <span className="block text-[#F8FAFC]">{personalInfo.firstName}</span>
                <span className="block text-gradient-accent">{personalInfo.lastName}</span>
              </h1>
            </div>

            {/* Animated Role Switcher + Static Accessible Headline */}
            <div className="space-y-2">
              <div className="h-8 sm:h-9 flex items-center overflow-hidden" aria-hidden="true">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={personalInfo.rotatingRoles[roleIndex]}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -12 }}
                    transition={{ duration: 0.32 }}
                    className="inline-flex items-center gap-2 text-lg sm:text-xl font-display font-semibold text-sky-300"
                  >
                    <span className="w-2 h-2 rounded-full bg-cyan-400" />
                    {personalInfo.rotatingRoles[roleIndex]}
                  </motion.div>
                </AnimatePresence>
              </div>
              <p className="font-mono text-xs sm:text-[13px] text-slate-400 leading-relaxed">
                {personalInfo.headline}
              </p>
            </div>

            {/* Introduction Paragraphs */}
            <div className="space-y-3 max-w-xl text-slate-300 text-sm sm:text-base leading-relaxed">
              {personalInfo.introParagraphs.map((para, idx) => (
                <p key={idx}>{para}</p>
              ))}
              <p className="font-mono text-xs sm:text-sm text-teal-300/90 pt-1">
                // {personalInfo.tagline}
              </p>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-wrap items-center gap-3.5 pt-2">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-sm bg-gradient-to-r from-cyan-400 via-sky-400 to-teal-400 text-[#080C14] hover:brightness-110 transition-all shadow-lg shadow-cyan-500/20"
              >
                Explore My Work
                <ArrowRight className="w-4 h-4" />
              </a>

              {hasResume && (
                <a
                  href={personalInfo.resumePath}
                  download={personalInfo.resumeFileName}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-xl font-semibold text-sm bg-[#141E2E] text-[#F8FAFC] border border-cyan-500/35 hover:border-cyan-400 hover:bg-[#172033] transition-all"
                >
                  <Download className="w-4 h-4 text-cyan-300" />
                  Download Resume
                </a>
              )}

              <a
                href="#contact"
                className="inline-flex items-center gap-1.5 px-4 py-3 rounded-xl font-medium text-sm text-slate-300 hover:text-cyan-300 border border-slate-700/70 hover:border-cyan-500/40 transition-colors"
              >
                Let&apos;s Connect
              </a>
            </div>

            {/* Quick Socials & View Resume */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <div className="flex items-center gap-2.5">
                <a
                  href={personalInfo.social.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  className="p-2.5 rounded-lg bg-[#141E2E] border border-slate-800 text-slate-300 hover:text-cyan-300 hover:border-cyan-500/40 transition-all"
                >
                  <Github className="w-4 h-4" />
                </a>
                <a
                  href={personalInfo.social.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="p-2.5 rounded-lg bg-[#141E2E] border border-slate-800 text-slate-300 hover:text-cyan-300 hover:border-cyan-500/40 transition-all"
                >
                  <Linkedin className="w-4 h-4" />
                </a>
                <a
                  href={personalInfo.social.email}
                  aria-label="Email Hardika Kubade"
                  className="p-2.5 rounded-lg bg-[#141E2E] border border-slate-800 text-slate-300 hover:text-cyan-300 hover:border-cyan-500/40 transition-all"
                >
                  <Mail className="w-4 h-4" />
                </a>
              </div>

              {hasResume && (
                <a
                  href={personalInfo.resumePath}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-mono text-slate-400 hover:text-cyan-300 transition-colors"
                >
                  View Resume PDF
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              )}
            </div>
          </motion.div>

          {/* RIGHT COLUMN (~45-50% width): Prominent Portrait Showcase */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.65, delay: 0.12, ease: 'easeOut' }}
            className="lg:col-span-6 xl:col-span-6 flex items-center justify-center"
          >
            <div className="relative w-full max-w-[360px] sm:max-w-[430px] lg:max-w-[470px] aspect-[4/4.5] flex items-center justify-center mx-auto">
              {/* Large Soft Cyan/Teal Halo Behind Portrait */}
              <div
                aria-hidden="true"
                className="absolute inset-4 rounded-full bg-gradient-to-tr from-cyan-500/25 via-sky-400/20 to-teal-400/25 blur-3xl animate-pulse-soft"
              />

              {/* Subtle Dotted Matrix Decoration */}
              <div
                aria-hidden="true"
                className="absolute -top-2 -right-2 w-28 h-28 bg-dot-pattern opacity-70 rounded-2xl pointer-events-none"
              />
              <div
                aria-hidden="true"
                className="absolute bottom-6 -left-3 w-24 h-24 bg-dot-pattern opacity-60 rounded-2xl pointer-events-none"
              />

              {/* Outer Slow Orbital Ring */}
              <svg
                aria-hidden="true"
                viewBox="0 0 400 400"
                className="absolute inset-0 w-full h-full animate-spin-slow pointer-events-none"
              >
                <circle
                  cx="200"
                  cy="200"
                  r="188"
                  fill="none"
                  stroke="url(#heroOrbitGrad1)"
                  strokeWidth="1.2"
                  strokeDasharray="10 8"
                />
                <circle cx="200" cy="12" r="4.5" fill="#22D3EE" />
                <circle cx="388" cy="200" r="3.5" fill="#2DD4BF" />
                <defs>
                  <linearGradient id="heroOrbitGrad1" x1="0" y1="0" x2="400" y2="400" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#22D3EE" stopOpacity="0.6" />
                    <stop offset="50%" stopColor="#38BDF8" stopOpacity="0.15" />
                    <stop offset="100%" stopColor="#2DD4BF" stopOpacity="0.6" />
                  </linearGradient>
                </defs>
              </svg>

              {/* Inner Reverse Orbital Ring */}
              <svg
                aria-hidden="true"
                viewBox="0 0 400 400"
                className="absolute inset-4 w-[calc(100%-2rem)] h-[calc(100%-2rem)] animate-spin-reverse-slow pointer-events-none"
              >
                <circle
                  cx="200"
                  cy="200"
                  r="175"
                  fill="none"
                  stroke="#38BDF8"
                  strokeOpacity="0.22"
                  strokeWidth="1"
                  strokeDasharray="4 10"
                />
                <circle cx="76" cy="76" r="3.5" fill="#A7F3D0" />
              </svg>

              {/* Floating Gradient Spheres & Geometric Sparkles */}
              <div
                aria-hidden="true"
                className="absolute top-10 left-3 w-5 h-5 rounded-full bg-gradient-to-br from-cyan-300 to-sky-500 opacity-75 blur-[1px] animate-float-slow"
              />
              <div
                aria-hidden="true"
                className="absolute bottom-14 right-2 w-4 h-4 rounded-full bg-gradient-to-br from-teal-300 to-cyan-500 opacity-75 animate-float-delayed"
              />
              <Sparkles
                aria-hidden="true"
                className="absolute top-6 right-10 w-5 h-5 text-cyan-300/80 animate-pulse-soft"
              />

              {/* Main Prominent Portrait Container */}
              <div className="relative z-10 w-[82%] h-[88%] rounded-[2rem] p-[2px] bg-gradient-to-b from-cyan-400/70 via-sky-400/35 to-teal-400/65 shadow-2xl shadow-cyan-950/50">
                <div className="relative w-full h-full rounded-[calc(2rem-2px)] overflow-hidden bg-gradient-to-b from-[#172033] via-[#111827] to-[#080C14]">
                  {/* Soft Radial Backlight Behind Subject */}
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-[radial-gradient(circle_at_50%_35%,rgba(56,189,248,0.22),transparent_70%)] pointer-events-none"
                  />

                  {!imgError ? (
                    <img
                      src={personalInfo.profileImage}
                      alt={personalInfo.profileAlt}
                      onError={() => setImgError(true)}
                      className="w-full h-full object-cover object-top scale-[1.02] contrast-[1.03] saturate-[0.98]"
                    />
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center text-slate-400 p-6 text-center">
                      <span className="font-display text-3xl font-bold text-cyan-300">HK</span>
                      <span className="text-xs mt-2">Profile portrait</span>
                    </div>
                  )}

                  {/* Bottom Atmospheric Dark Gradient Blend (Never covers face) */}
                  <div
                    aria-hidden="true"
                    className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#080C14] via-[#080C14]/55 to-transparent pointer-events-none"
                  />

                  {/* Subtle Identity Footer Inside Portrait Frame */}
                  <div className="absolute bottom-3.5 inset-x-4 flex items-center justify-between gap-2 z-20">
                    <span className="px-2.5 py-1 rounded-lg bg-[#080C14]/85 backdrop-blur-md border border-cyan-500/30 text-[11px] font-mono text-cyan-200">
                      MCA • Navi Mumbai
                    </span>
                    <span className="px-2.5 py-1 rounded-lg bg-[#080C14]/85 backdrop-blur-md border border-teal-500/30 text-[11px] font-mono text-teal-200">
                      UI/UX &amp; Frontend
                    </span>
                  </div>
                </div>
              </div>

              {/* Floating Design & Code Chips (Positioned outside face region) */}
              <div
                aria-hidden="true"
                className="hidden sm:flex items-center gap-2 px-3 py-2 rounded-xl glass-surface border-cyan-500/30 shadow-lg absolute top-14 -left-4 z-20 animate-float-slow"
              >
                <span className="p-1.5 rounded-lg bg-cyan-500/15 text-cyan-300">
                  <Code2 className="w-4 h-4" />
                </span>
                <div className="leading-tight">
                  <div className="text-[11px] font-semibold text-white">React &amp; CSS</div>
                  <div className="text-[10px] font-mono text-slate-400">Clean Code</div>
                </div>
              </div>

              <div
                aria-hidden="true"
                className="hidden sm:flex items-center gap-2 px-3 py-2 rounded-xl glass-surface border-teal-500/30 shadow-lg absolute bottom-20 -right-4 z-20 animate-float-delayed"
              >
                <span className="p-1.5 rounded-lg bg-teal-500/15 text-teal-300">
                  <Figma className="w-4 h-4" />
                </span>
                <div className="leading-tight">
                  <div className="text-[11px] font-semibold text-white">Figma UI/UX</div>
                  <div className="text-[10px] font-mono text-slate-400">User-Centered</div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Scroll Down Indicator */}
        <div className="mt-10 lg:mt-6 flex justify-center">
          <a
            href="#about"
            aria-label="Scroll down to About section"
            className="inline-flex flex-col items-center gap-1.5 text-slate-400 hover:text-cyan-300 transition-colors group"
          >
            <span className="font-mono text-[11px] uppercase tracking-widest">Scroll</span>
            <ChevronDown className="w-4 h-4 animate-bounce" />
          </a>
        </div>
      </div>
    </section>
  );
}

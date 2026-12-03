import React from 'react';
import { Github, Linkedin, Mail, ArrowUp } from 'lucide-react';
import HKLogo from './HKLogo';
import { footerData, personalInfo } from '../data/portfolioData';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#0B1120] border-t border-slate-800/80 py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Left: HK Monogram & Identity */}
          <div className="flex items-center gap-4 text-center md:text-left">
            <HKLogo size={38} />
            <div>
              <div className="font-display font-semibold text-base text-[#F8FAFC]">
                {personalInfo.displayName}
              </div>
              <div className="text-xs text-slate-400">
                {footerData.roleSummary}
              </div>
            </div>
          </div>

          {/* Center: Tagline */}
          <p className="font-mono text-xs text-cyan-300/90 text-center">
            {footerData.tagline}
          </p>

          {/* Right: Socials + Back to Top */}
          <div className="flex items-center gap-3">
            <a
              href={personalInfo.social.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="p-2 rounded-lg bg-[#141E2E] border border-slate-800 text-slate-300 hover:text-cyan-300 hover:border-cyan-500/40 transition-colors"
            >
              <Github className="w-4 h-4" />
            </a>
            <a
              href={personalInfo.social.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="p-2 rounded-lg bg-[#141E2E] border border-slate-800 text-slate-300 hover:text-cyan-300 hover:border-cyan-500/40 transition-colors"
            >
              <Linkedin className="w-4 h-4" />
            </a>
            <a
              href={personalInfo.social.email}
              aria-label="Email"
              className="p-2 rounded-lg bg-[#141E2E] border border-slate-800 text-slate-300 hover:text-cyan-300 hover:border-cyan-500/40 transition-colors"
            >
              <Mail className="w-4 h-4" />
            </a>

            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Back to top"
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-[#141E2E] border border-slate-700 text-xs font-mono text-slate-200 hover:text-cyan-300 hover:border-cyan-400/50 transition-colors ml-1"
            >
              <ArrowUp className="w-3.5 h-3.5" />
              Top
            </button>
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-slate-800/70 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-500">
          <span>
            &copy; {currentYear} {personalInfo.fullName}. All rights reserved.
          </span>
          <span>{personalInfo.location}</span>
        </div>
      </div>
    </footer>
  );
}

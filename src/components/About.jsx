import React from 'react';
import { motion } from 'framer-motion';
import { Code2, Palette, Lightbulb, Sparkles, MapPin, GraduationCap } from 'lucide-react';
import { aboutData, personalInfo } from '../data/portfolioData';

const ICON_MAP = {
  Code2,
  Palette,
  Lightbulb,
  Sparkles,
};

export default function About() {
  return (
    <section id="about" className="py-20 lg:py-28 bg-[#0B1120] relative overflow-hidden">
      {/* Subtle Top Border Accent */}
      <div
        aria-hidden="true"
        className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-cyan-500/30 to-transparent"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.45 }}
          className="max-w-2xl mb-14"
        >
          <p className="font-mono text-xs uppercase tracking-[0.22em] text-cyan-400 mb-2">
            01 / Introduction
          </p>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-[#F8FAFC] tracking-tight">
            {aboutData.heading}
          </h2>
          <p className="mt-3 text-base sm:text-lg font-medium text-gradient-accent">
            {aboutData.subheading}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          {/* Left: Asymmetric Editorial Framed Portrait */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-5 flex justify-center lg:justify-start"
          >
            <div className="relative w-full max-w-[350px] sm:max-w-[380px]">
              {/* Offset Geometric Back Frame */}
              <div
                aria-hidden="true"
                className="absolute -inset-3 translate-x-3 translate-y-3 rounded-2xl border border-cyan-400/30 bg-gradient-to-br from-cyan-500/5 to-teal-500/5 pointer-events-none"
              />
              {/* Dotted Corner Pattern */}
              <div
                aria-hidden="true"
                className="absolute -bottom-6 -left-6 w-28 h-28 bg-dot-pattern opacity-60 pointer-events-none"
              />

              {/* Framed Portrait Card */}
              <div className="relative rounded-2xl overflow-hidden bg-[#141E2E] border border-slate-700/70 shadow-2xl">
                <div className="aspect-[4/4.6] overflow-hidden relative">
                  <img
                    src={personalInfo.profileImage}
                    alt={personalInfo.profileAlt}
                    loading="lazy"
                    className="w-full h-full object-cover object-top"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#0B1120] via-[#0B1120]/50 to-transparent"
                  />
                </div>

                {/* Metadata Footer */}
                <div className="p-4 sm:p-5 bg-[#141E2E] border-t border-slate-800/80 space-y-2">
                  <div className="flex items-center gap-2 text-xs text-slate-200 font-medium">
                    <GraduationCap className="w-4 h-4 text-cyan-400 shrink-0" />
                    <span>{personalInfo.currentEducationBadge}</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs text-slate-400">
                    <MapPin className="w-4 h-4 text-teal-400 shrink-0" />
                    <span>{personalInfo.location}</span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right: Story + Interest Bento Cards */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.08 }}
            className="lg:col-span-7 space-y-8"
          >
            <div className="space-y-4 text-slate-300 text-sm sm:text-base leading-relaxed">
              {aboutData.paragraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>

            {/* Interest Cards (2x2 Grid) */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              {aboutData.interestCards.map((card) => {
                const Icon = ICON_MAP[card.icon] || Code2;
                return (
                  <div
                    key={card.id}
                    className="gradient-border-card rounded-xl p-5 group hover:-translate-y-1 transition-all duration-300"
                  >
                    <div className="w-10 h-10 rounded-lg bg-cyan-500/10 border border-cyan-500/25 flex items-center justify-center text-cyan-300 mb-3.5 group-hover:scale-105 transition-transform">
                      <Icon className="w-5 h-5" />
                    </div>
                    <h3 className="font-display font-semibold text-base text-[#F8FAFC] mb-1.5">
                      {card.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                      {card.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

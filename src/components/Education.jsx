import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, Calendar, Sparkles } from 'lucide-react';
import { educationData } from '../data/portfolioData';

export default function Education() {
  return (
    <section id="education" className="py-20 lg:py-28 bg-[#111827] relative overflow-hidden">
      <div
        aria-hidden="true"
        className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-teal-500/30 to-transparent"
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
            03 / Education
          </p>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-[#F8FAFC] tracking-tight">
            {educationData.heading}
          </h2>
          <p className="mt-3 text-slate-400 text-sm sm:text-base leading-relaxed">
            {educationData.subheading}
          </p>
        </motion.div>

        {/* Responsive Timeline */}
        <div className="relative max-w-4xl mx-auto">
          {/* Vertical Spine */}
          <div
            aria-hidden="true"
            className="absolute left-5 md:left-1/2 top-2 bottom-2 w-px bg-gradient-to-b from-cyan-400/70 via-sky-400/35 to-slate-700/40 md:-translate-x-1/2"
          />

          <div className="space-y-8 md:space-y-10">
            {educationData.items.map((item, idx) => {
              const isLeft = idx % 2 === 0;
              return (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.45, delay: idx * 0.06 }}
                  className="relative flex items-start md:items-center"
                >
                  {/* Timeline Node Icon */}
                  <div
                    className={`absolute left-5 md:left-1/2 -translate-x-1/2 w-10 h-10 rounded-full flex items-center justify-center z-10 border ${
                      item.isCurrent
                        ? 'bg-[#080C14] border-cyan-400 text-cyan-300 shadow-[0_0_20px_rgba(34,211,238,0.35)]'
                        : 'bg-[#141E2E] border-slate-700 text-slate-300'
                    }`}
                  >
                    <GraduationCap className="w-4 h-4" />
                  </div>

                  {/* Card Wrapper alternating left/right on md+ */}
                  <div
                    className={`w-full pl-14 md:pl-0 md:w-[calc(50%-2rem)] ${
                      isLeft ? 'md:mr-auto md:pr-2' : 'md:ml-auto md:pl-2'
                    }`}
                  >
                    <div
                      className={`rounded-2xl p-6 transition-all duration-300 ${
                        item.isCurrent
                          ? 'bg-[#141E2E] border border-cyan-400/50 shadow-xl shadow-cyan-950/30'
                          : 'gradient-border-card'
                      }`}
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                        <span className="inline-flex items-center gap-1.5 font-mono text-xs text-cyan-300">
                          <Calendar className="w-3.5 h-3.5" />
                          {item.period}
                        </span>

                        {item.isCurrent ? (
                          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-mono bg-teal-500/15 text-teal-300 border border-teal-400/35">
                            <Sparkles className="w-3 h-3" />
                            {item.resultValue}
                          </span>
                        ) : (
                          <span className="px-2.5 py-1 rounded-full text-[11px] font-mono bg-[#0B1120] text-slate-300 border border-slate-700/70">
                            {item.resultLabel}: <strong className="text-sky-300">{item.resultValue}</strong>
                          </span>
                        )}
                      </div>

                      <h3 className="font-display text-lg font-semibold text-[#F8FAFC] leading-snug">
                        {item.degree}
                      </h3>
                      <p className="mt-1.5 text-sm text-slate-300 leading-relaxed">
                        {item.institution}
                      </p>

                      {item.highlights && item.highlights.length > 0 && (
                        <ul className="mt-3 pt-3 border-t border-slate-800/80 space-y-1.5">
                          {item.highlights.map((note, hIdx) => (
                            <li key={hIdx} className="text-xs text-slate-400 leading-relaxed">
                              {note}
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

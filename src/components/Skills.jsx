import React from 'react';
import { motion } from 'framer-motion';
import { Figma, Layers, Code2, Database, Terminal, Users } from 'lucide-react';
import { skillsData } from '../data/portfolioData';

const ICON_MAP = {
  Figma,
  Layers,
  Code2,
  Database,
  Terminal,
  Users,
};

const ACCENT_STYLES = {
  cyan: {
    badge: 'bg-cyan-500/10 text-cyan-300 border-cyan-500/25',
    icon: 'bg-cyan-500/10 text-cyan-300 border-cyan-500/25',
    tagHover: 'hover:border-cyan-400/50 hover:text-cyan-200 hover:bg-cyan-500/10',
  },
  teal: {
    badge: 'bg-teal-500/10 text-teal-300 border-teal-500/25',
    icon: 'bg-teal-500/10 text-teal-300 border-teal-500/25',
    tagHover: 'hover:border-teal-400/50 hover:text-teal-200 hover:bg-teal-500/10',
  },
  sky: {
    badge: 'bg-sky-500/10 text-sky-300 border-sky-500/25',
    icon: 'bg-sky-500/10 text-sky-300 border-sky-500/25',
    tagHover: 'hover:border-sky-400/50 hover:text-sky-200 hover:bg-sky-500/10',
  },
  mint: {
    badge: 'bg-emerald-500/10 text-emerald-200 border-emerald-500/25',
    icon: 'bg-emerald-500/10 text-emerald-200 border-emerald-500/25',
    tagHover: 'hover:border-emerald-400/50 hover:text-emerald-200 hover:bg-emerald-500/10',
  },
};

export default function Skills() {
  return (
    <section id="skills" className="py-20 lg:py-28 bg-[#080C14] relative">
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
            02 / Capabilities
          </p>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-[#F8FAFC] tracking-tight">
            {skillsData.heading}
          </h2>
          <p className="mt-3 text-slate-400 text-sm sm:text-base leading-relaxed">
            {skillsData.subheading}
          </p>
        </motion.div>

        {/* Categorized Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillsData.categories.map((category, index) => {
            const Icon = ICON_MAP[category.icon] || Code2;
            const style = ACCENT_STYLES[category.accent] || ACCENT_STYLES.cyan;

            return (
              <motion.div
                key={category.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                className="gradient-border-card rounded-2xl p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-start justify-between gap-3 mb-4">
                    <div className={`w-11 h-11 rounded-xl border flex items-center justify-center ${style.icon}`}>
                      <Icon className="w-5 h-5" />
                    </div>
                    <span
                      className={`px-2.5 py-1 rounded-full text-[11px] font-mono border ${style.badge}`}
                    >
                      {category.levelLabel}
                    </span>
                  </div>

                  <h3 className="font-display text-lg font-semibold text-[#F8FAFC] mb-2">
                    {category.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-400 leading-relaxed mb-5">
                    {category.description}
                  </p>
                </div>

                {/* Interactive Skill Tags */}
                <div className="flex flex-wrap gap-2 pt-2 border-t border-slate-800/80">
                  {category.items.map((skill) => (
                    <span
                      key={skill}
                      className={`px-3 py-1.5 rounded-lg text-xs font-mono text-slate-200 bg-[#0B1120] border border-slate-700/70 transition-all duration-200 cursor-default hover:-translate-y-0.5 ${style.tagHover}`}
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

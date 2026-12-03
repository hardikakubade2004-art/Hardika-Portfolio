import React from 'react';
import { motion } from 'framer-motion';
import { Award, Handshake, Users, Maximize2 } from 'lucide-react';
import { achievementsData } from '../data/portfolioData';

const ICON_MAP = {
  Award,
  Handshake,
  Users,
};

export default function Achievements({ onOpenLightbox }) {
  return (
    <section id="achievements" className="py-20 lg:py-28 bg-[#080C14] relative">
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
            06 / Leadership &amp; Involvement
          </p>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-[#F8FAFC] tracking-tight">
            {achievementsData.heading}
          </h2>
          <p className="mt-3 text-slate-400 text-sm sm:text-base leading-relaxed">
            {achievementsData.subheading}
          </p>
        </motion.div>

        {/* Three Achievement Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-7">
          {achievementsData.items.map((item, idx) => {
            const Icon = ICON_MAP[item.icon] || Award;
            return (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.06 }}
                className="gradient-border-card rounded-2xl overflow-hidden flex flex-col group"
              >
                {/* Optional Event Photograph or Decorative Emblem Header */}
                {item.image ? (
                  <div className="relative h-48 overflow-hidden bg-[#0B1120] border-b border-slate-800">
                    <img
                      src={item.image}
                      alt={item.title}
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <button
                      type="button"
                      onClick={() =>
                        onOpenLightbox([{ src: item.image, caption: item.title }], 0)
                      }
                      aria-label={`View ${item.title} photo`}
                      className="absolute bottom-3 right-3 p-2 rounded-lg bg-[#080C14]/85 border border-slate-700 text-slate-200 hover:text-cyan-300"
                    >
                      <Maximize2 className="w-4 h-4" />
                    </button>
                  </div>
                ) : (
                  <div className="relative h-36 bg-gradient-to-br from-[#0E1728] via-[#141E2E] to-[#0B1322] border-b border-slate-800/80 p-6 flex items-center justify-between overflow-hidden">
                    <div
                      aria-hidden="true"
                      className="absolute -right-6 -bottom-6 w-28 h-28 rounded-full bg-cyan-500/10 border border-cyan-400/20"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute right-6 top-4 w-16 h-16 bg-dot-pattern opacity-40"
                    />
                    <div className="relative z-10 w-13 h-13 p-3.5 rounded-xl bg-cyan-500/10 border border-cyan-400/30 text-cyan-300 group-hover:scale-105 transition-transform">
                      <Icon className="w-6 h-6" />
                    </div>
                    <span className="relative z-10 font-mono text-xs text-slate-500">
                      0{idx + 1}
                    </span>
                  </div>
                )}

                <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                  <div className="space-y-2.5">
                    <span className="inline-block font-mono text-[11px] uppercase tracking-wider text-teal-300">
                      {item.category}
                    </span>
                    <h3 className="font-display text-xl font-bold text-[#F8FAFC] leading-snug">
                      {item.title}
                    </h3>
                    <p className="text-sm text-slate-300 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

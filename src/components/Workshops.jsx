import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, ShieldCheck, Cpu } from 'lucide-react';
import { workshopsData } from '../data/portfolioData';

const ICON_MAP = {
  Sparkles,
  ShieldCheck,
  Cpu,
};

export default function Workshops() {
  return (
    <div className="mt-16 pt-14 border-t border-slate-800/80">
      <div className="max-w-2xl mb-8">
        <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#F8FAFC]">
          {workshopsData.heading}
        </h3>
        <p className="mt-2 text-sm sm:text-base text-slate-400">
          {workshopsData.subheading}
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {workshopsData.items.map((item, idx) => {
          const Icon = ICON_MAP[item.icon] || Sparkles;
          return (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4, delay: idx * 0.05 }}
              className="rounded-xl bg-[#141E2E] border border-slate-800 hover:border-cyan-500/40 p-5 transition-all duration-300"
            >
              <div className="flex items-center justify-between gap-2 mb-3.5">
                <span className="p-2.5 rounded-lg bg-cyan-500/10 border border-cyan-500/20 text-cyan-300">
                  <Icon className="w-4 h-4" />
                </span>
                <span className="font-mono text-[11px] text-teal-300 uppercase tracking-wider">
                  {item.type}
                </span>
              </div>
              <h4 className="font-display text-base font-semibold text-[#F8FAFC] mb-2">
                {item.title}
              </h4>
              <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
                {item.description}
              </p>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}

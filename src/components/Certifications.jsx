import React from 'react';
import { motion } from 'framer-motion';
import { BadgeCheck, ExternalLink, FileText } from 'lucide-react';
import { certificationsData } from '../data/portfolioData';
import Workshops from './Workshops';

export default function Certifications({ onOpenLightbox }) {
  return (
    <section id="certifications" className="py-20 lg:py-28 bg-[#111827] relative overflow-hidden">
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
            07 / Certifications &amp; Learning
          </p>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-[#F8FAFC] tracking-tight">
            {certificationsData.heading}
          </h2>
          <p className="mt-3 text-slate-400 text-sm sm:text-base leading-relaxed">
            {certificationsData.subheading}
          </p>
        </motion.div>

        {/* Certifications Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {certificationsData.items.map((cert, idx) => {
            const hasFile = Boolean(cert.certificateFile);
            const hasUrl = Boolean(cert.credentialUrl);
            const canView = hasFile || hasUrl;

            return (
              <motion.article
                key={cert.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.06 }}
                className="gradient-border-card rounded-2xl p-6 sm:p-7 flex flex-col justify-between gap-6"
              >
                <div className="space-y-4">
                  <div className="flex items-start justify-between gap-4">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-cyan-500/15 to-teal-500/15 border border-cyan-400/30 flex items-center justify-center text-cyan-300 shrink-0">
                      <BadgeCheck className="w-6 h-6" />
                    </div>
                    <span className="px-3 py-1 rounded-full text-xs font-mono bg-[#0B1120] text-sky-300 border border-slate-700/80">
                      {cert.category}
                    </span>
                  </div>

                  <div>
                    <div className="font-mono text-xs uppercase tracking-wider text-teal-300 mb-1">
                      Issued by {cert.issuer}
                    </div>
                    <h3 className="font-display text-xl sm:text-2xl font-bold text-[#F8FAFC]">
                      {cert.title}
                    </h3>
                  </div>

                  {cert.description && (
                    <p className="text-sm text-slate-300 leading-relaxed">
                      {cert.description}
                    </p>
                  )}
                </div>

                {/* Action Button — Hidden when no certificate file or verification URL is supplied */}
                {canView && (
                  <div className="pt-4 border-t border-slate-800/80 flex flex-wrap gap-3">
                    {hasFile && cert.certificateType === 'image' ? (
                      <button
                        type="button"
                        onClick={() =>
                          onOpenLightbox(
                            [{ src: cert.certificateFile, caption: `${cert.title} — ${cert.issuer}` }],
                            0
                          )
                        }
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold bg-gradient-to-r from-cyan-400 to-teal-400 text-[#080C14]"
                      >
                        <FileText className="w-3.5 h-3.5" />
                        View Certificate
                      </button>
                    ) : hasFile ? (
                      <a
                        href={cert.certificateFile}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold bg-gradient-to-r from-cyan-400 to-teal-400 text-[#080C14]"
                      >
                        <FileText className="w-3.5 h-3.5" />
                        View Certificate
                      </a>
                    ) : null}

                    {hasUrl && (
                      <a
                        href={cert.credentialUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-medium bg-[#0B1120] text-cyan-300 border border-slate-700 hover:border-cyan-400/50 transition-colors"
                      >
                        Verify Credential
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    )}
                  </div>
                )}
              </motion.article>
            );
          })}
        </div>

        {/* Workshops & Seminars Subsection */}
        <Workshops />
      </div>
    </section>
  );
}

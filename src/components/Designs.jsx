import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Eye, ExternalLink, Figma, Sparkles, X, Maximize2 } from 'lucide-react';
import { figmaDesignsData } from '../data/portfolioData';
import { DesignConceptPreview } from './MockupPreviews';

export default function Designs({ onOpenLightbox }) {
  const [activeFilter, setActiveFilter] = useState('All');
  const [selectedDesign, setSelectedDesign] = useState(null);
  const closeRef = useRef(null);

  const filteredDesigns =
    activeFilter === 'All'
      ? figmaDesignsData.items
      : figmaDesignsData.items.filter((item) => item.category === activeFilter);

  useEffect(() => {
    if (!selectedDesign) return;
    closeRef.current?.focus();
    const onKey = (e) => {
      if (e.key === 'Escape') setSelectedDesign(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [selectedDesign]);

  return (
    <section id="designs" className="py-20 lg:py-28 bg-[#0B1120] relative overflow-hidden">
      <div
        aria-hidden="true"
        className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-cyan-500/30 to-transparent"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header + Filter Bar */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-12">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.45 }}
            className="max-w-2xl"
          >
            <p className="font-mono text-xs uppercase tracking-[0.22em] text-cyan-400 mb-2">
              05 / Figma &amp; UI/UX Gallery
            </p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-[#F8FAFC] tracking-tight">
              {figmaDesignsData.heading}
            </h2>
            <p className="mt-3 text-slate-400 text-sm sm:text-base leading-relaxed">
              {figmaDesignsData.subheading}
            </p>
          </motion.div>

          {/* Interactive Filter Tabs */}
          <div
            role="tablist"
            aria-label="Filter UI designs by category"
            className="flex flex-wrap gap-2"
          >
            {figmaDesignsData.filters.map((filter) => {
              const isActive = activeFilter === filter;
              return (
                <button
                  key={filter}
                  role="tab"
                  aria-selected={isActive}
                  type="button"
                  onClick={() => setActiveFilter(filter)}
                  className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-medium transition-all ${
                    isActive
                      ? 'bg-gradient-to-r from-cyan-400 to-teal-400 text-[#080C14] font-semibold shadow-md shadow-cyan-500/15'
                      : 'bg-[#141E2E] text-slate-300 border border-slate-700/70 hover:text-white hover:border-cyan-500/40'
                  }`}
                >
                  {filter}
                </button>
              );
            })}
          </div>
        </div>

        {/* Illustrative Concepts Notice (Shown when placeholder concepts exist) */}
        {filteredDesigns.some((d) => d.isConceptPlaceholder) && (
          <div className="mb-8 rounded-xl bg-[#141E2E]/75 border border-cyan-500/25 px-4 py-3 flex items-start sm:items-center gap-3 text-xs sm:text-sm text-slate-300">
            <Sparkles className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5 sm:mt-0" />
            <span>
              The gallery cards marked <strong className="text-cyan-300">Illustrative Concept</strong> are
              visual UI placeholders prepared to showcase layout structure until direct Figma file links
              and screen exports are added.
            </span>
          </div>
        )}

        {/* Bento Grid Gallery */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          <AnimatePresence mode="popLayout">
            {filteredDesigns.map((design) => (
              <motion.article
                key={design.id}
                layout
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.97 }}
                transition={{ duration: 0.25 }}
                className="gradient-border-card rounded-2xl overflow-hidden flex flex-col group"
              >
                {/* Cover Area */}
                <div className="relative h-60 sm:h-64 bg-[#080C14] overflow-hidden border-b border-slate-800/80">
                  {design.coverImage ? (
                    <img
                      src={design.coverImage}
                      alt={design.title}
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  ) : (
                    <DesignConceptPreview conceptType={design.conceptType} />
                  )}

                  {/* Top Badges */}
                  <div className="absolute top-3.5 left-3.5 right-3.5 flex flex-wrap items-center justify-between gap-2 pointer-events-none">
                    <span className="px-2.5 py-1 rounded-lg bg-[#080C14]/85 backdrop-blur-md border border-slate-700/80 text-[11px] font-mono text-cyan-300">
                      {design.category}
                    </span>
                    {design.isConceptPlaceholder && (
                      <span className="px-2.5 py-1 rounded-lg bg-[#080C14]/85 backdrop-blur-md border border-amber-400/30 text-[11px] font-mono text-amber-200">
                        Illustrative Concept
                      </span>
                    )}
                  </div>

                  {/* Subtle Hover Overlay */}
                  <div className="absolute inset-0 bg-[#080C14]/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-3">
                    <button
                      type="button"
                      onClick={() => setSelectedDesign(design)}
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-cyan-400 text-[#080C14] text-xs font-semibold shadow-lg hover:brightness-110 transition-all"
                    >
                      <Eye className="w-4 h-4" />
                      Preview Design
                    </button>
                  </div>
                </div>

                {/* Card Content */}
                <div className="p-6 flex-1 flex flex-col justify-between space-y-5">
                  <div className="space-y-2.5">
                    <h3 className="font-display text-xl font-bold text-[#F8FAFC] group-hover:text-cyan-300 transition-colors">
                      {design.title}
                    </h3>
                    <p className="text-sm text-slate-300 leading-relaxed">
                      {design.shortDescription}
                    </p>
                  </div>

                  <div className="space-y-4">
                    <div className="flex flex-wrap gap-2">
                      {design.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-2.5 py-1 rounded-md text-[11px] font-mono bg-[#0B1120] text-slate-300 border border-slate-700/70"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    <div className="pt-3 border-t border-slate-800/80 flex flex-wrap items-center gap-3">
                      <button
                        type="button"
                        onClick={() => setSelectedDesign(design)}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-cyan-300 hover:text-cyan-200 transition-colors"
                      >
                        <Eye className="w-3.5 h-3.5" />
                        View Design
                      </button>

                      {Boolean(design.figmaUrl) && (
                        <a
                          href={design.figmaUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-xs font-semibold text-teal-300 hover:text-teal-200 transition-colors"
                        >
                          <Figma className="w-3.5 h-3.5" />
                          View in Figma
                          <ExternalLink className="w-3 h-3" />
                        </a>
                      )}

                      {Boolean(design.prototypeUrl) && (
                        <a
                          href={design.prototypeUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-xs font-semibold text-sky-300 hover:text-sky-200 transition-colors"
                        >
                          Prototype
                          <ExternalLink className="w-3 h-3" />
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Design Detail Modal */}
      <AnimatePresence>
        {selectedDesign && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            role="dialog"
            aria-modal="true"
            aria-labelledby="design-modal-title"
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm"
            onClick={() => setSelectedDesign(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 14 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 14 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-2xl rounded-2xl bg-[#0B1120] border border-slate-700/80 shadow-2xl overflow-hidden"
            >
              <div className="flex items-center justify-between px-6 py-4 border-b border-slate-800">
                <div>
                  <span className="font-mono text-xs text-cyan-400">
                    {selectedDesign.category}
                  </span>
                  <h3
                    id="design-modal-title"
                    className="font-display text-lg sm:text-xl font-bold text-[#F8FAFC]"
                  >
                    {selectedDesign.title}
                  </h3>
                </div>
                <button
                  ref={closeRef}
                  type="button"
                  onClick={() => setSelectedDesign(null)}
                  aria-label="Close design preview"
                  className="p-2 rounded-lg bg-[#141E2E] border border-slate-700 text-slate-300 hover:text-white"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="p-6 space-y-5">
                <div className="relative h-64 sm:h-72 rounded-xl overflow-hidden border border-slate-800 bg-[#080C14]">
                  {selectedDesign.coverImage ? (
                    <>
                      <img
                        src={selectedDesign.coverImage}
                        alt={selectedDesign.title}
                        className="w-full h-full object-cover"
                      />
                      <button
                        type="button"
                        onClick={() =>
                          onOpenLightbox(
                            [{ src: selectedDesign.coverImage, caption: selectedDesign.title }],
                            0
                          )
                        }
                        aria-label="Open full image in lightbox"
                        className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-black/80 text-xs text-white border border-slate-700"
                      >
                        <Maximize2 className="w-3.5 h-3.5" />
                        Full Screen
                      </button>
                    </>
                  ) : (
                    <DesignConceptPreview conceptType={selectedDesign.conceptType} />
                  )}
                </div>

                {selectedDesign.isConceptPlaceholder && (
                  <p className="text-xs font-mono text-amber-200/90 bg-amber-500/10 border border-amber-500/25 rounded-lg px-3.5 py-2">
                    Illustrative Concept Placeholder — Replace with exported Figma screens in src/data/portfolioData.js.
                  </p>
                )}

                <div className="space-y-2">
                  <p className="text-sm text-slate-300 leading-relaxed">
                    {selectedDesign.shortDescription}
                  </p>
                  {selectedDesign.caseStudyNotes && (
                    <p className="text-sm text-slate-400 leading-relaxed">
                      <strong className="text-cyan-300 font-medium">UI/UX Focus: </strong>
                      {selectedDesign.caseStudyNotes}
                    </p>
                  )}
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-slate-800">
                  <div className="flex flex-wrap gap-2">
                    {selectedDesign.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2.5 py-1 rounded-md text-xs font-mono bg-[#141E2E] text-slate-300 border border-slate-700"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {Boolean(selectedDesign.figmaUrl) && (
                    <a
                      href={selectedDesign.figmaUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold bg-gradient-to-r from-cyan-400 to-teal-400 text-[#080C14]"
                    >
                      <Figma className="w-3.5 h-3.5" />
                      View in Figma
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

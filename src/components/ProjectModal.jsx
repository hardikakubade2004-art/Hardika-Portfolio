import React, { useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X,
  Github,
  ExternalLink,
  CheckCircle2,
  Layers,
  Lightbulb,
  Target,
  UserCheck,
  Maximize2,
} from 'lucide-react';
import { ProjectConceptPreview } from './MockupPreviews';

export default function ProjectModal({ project, onClose, onOpenLightbox }) {
  const closeBtnRef = useRef(null);

  useEffect(() => {
    if (!project) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    // Focus close button for keyboard accessibility
    closeBtnRef.current?.focus();

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/75 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 16 }}
            transition={{ duration: 0.22 }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-2xl bg-[#0B1120] border border-slate-700/80 shadow-2xl"
          >
            {/* Sticky Modal Header */}
            <div className="sticky top-0 z-20 flex items-start justify-between gap-4 px-5 sm:px-8 py-5 bg-[#0B1120]/95 backdrop-blur-md border-b border-slate-800">
              <div>
                <div className="flex flex-wrap items-center gap-2 mb-1">
                  <span className="font-mono text-xs text-cyan-400">
                    PROJECT {project.number}
                  </span>
                  <span className="text-slate-600">•</span>
                  <span className="font-mono text-xs text-teal-300">
                    {project.projectType}
                  </span>
                </div>
                <h2
                  id="project-modal-title"
                  className="font-display text-xl sm:text-2xl font-bold text-[#F8FAFC]"
                >
                  {project.fullTitle}
                </h2>
              </div>

              <button
                ref={closeBtnRef}
                type="button"
                onClick={onClose}
                aria-label="Close project details"
                className="p-2 rounded-lg bg-[#141E2E] border border-slate-700 text-slate-300 hover:text-white hover:border-cyan-400/50 transition-colors shrink-0"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-5 sm:p-8 space-y-8">
              {/* Visual Preview or Screenshot Gallery */}
              {Array.isArray(project.screenshots) && project.screenshots.length > 0 ? (
                <div className="space-y-3">
                  <h3 className="font-mono text-xs uppercase tracking-wider text-slate-400">
                    Project Screenshots
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {project.screenshots.map((shot, idx) => (
                      <button
                        key={shot.src}
                        type="button"
                        onClick={() => onOpenLightbox(project.screenshots, idx)}
                        className="group relative rounded-xl overflow-hidden border border-slate-800 hover:border-cyan-400/50 text-left bg-[#141E2E]"
                      >
                        <img
                          src={shot.src}
                          alt={shot.caption || `${project.name} screenshot ${idx + 1}`}
                          className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                        <span className="absolute top-2.5 right-2.5 p-1.5 rounded-lg bg-black/70 text-slate-200 opacity-0 group-hover:opacity-100 transition-opacity">
                          <Maximize2 className="w-4 h-4" />
                        </span>
                        {shot.caption && (
                          <div className="px-3 py-2 text-xs text-slate-300 border-t border-slate-800">
                            {shot.caption}
                          </div>
                        )}
                      </button>
                    ))}
                  </div>
                </div>
              ) : (
                <ProjectConceptPreview
                  type={project.conceptPreviewType}
                  title={project.name}
                />
              )}

              {/* Overview */}
              <div className="space-y-2">
                <h3 className="font-display text-lg font-semibold text-[#F8FAFC]">
                  Project Overview
                </h3>
                <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                  {project.description}
                </p>
              </div>

              {/* Problem & Solution */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div className="rounded-xl bg-[#141E2E] border border-slate-800 p-5 space-y-2">
                  <div className="flex items-center gap-2 font-display font-semibold text-sm text-cyan-300">
                    <Target className="w-4 h-4" />
                    Problem Statement
                  </div>
                  <p className="text-sm text-slate-300 leading-relaxed">
                    {project.problemStatement}
                  </p>
                </div>

                <div className="rounded-xl bg-[#141E2E] border border-slate-800 p-5 space-y-2">
                  <div className="flex items-center gap-2 font-display font-semibold text-sm text-teal-300">
                    <Lightbulb className="w-4 h-4" />
                    Solution Approach
                  </div>
                  <p className="text-sm text-slate-300 leading-relaxed">
                    {project.solution}
                  </p>
                </div>
              </div>

              {/* Features & Design Decisions */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-3">
                  <h3 className="font-display text-base font-semibold text-[#F8FAFC]">
                    Key Features
                  </h3>
                  <ul className="space-y-2">
                    {project.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-2.5 text-sm text-slate-300">
                        <CheckCircle2 className="w-4 h-4 text-teal-400 shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="space-y-3">
                  <h3 className="font-display text-base font-semibold text-[#F8FAFC] flex items-center gap-2">
                    <Layers className="w-4 h-4 text-cyan-400" />
                    Design Decisions
                  </h3>
                  <ul className="space-y-2">
                    {project.designFocus.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-sm text-slate-300">
                        <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 shrink-0 mt-2" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Contribution & Learning Outcomes */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div className="rounded-xl bg-[#141E2E]/80 border border-slate-800 p-5 space-y-2">
                  <div className="flex items-center gap-2 font-display font-semibold text-sm text-sky-300">
                    <UserCheck className="w-4 h-4" />
                    My Contribution
                  </div>
                  <p className="text-sm text-slate-300 leading-relaxed">
                    {project.contribution}
                  </p>
                </div>

                <div className="rounded-xl bg-[#141E2E]/80 border border-slate-800 p-5 space-y-2">
                  <div className="font-display font-semibold text-sm text-teal-300">
                    Learning Outcomes
                  </div>
                  <ul className="space-y-1.5">
                    {project.learningOutcomes.map((outcome, idx) => (
                      <li key={idx} className="text-sm text-slate-300 leading-relaxed flex gap-2">
                        <span className="text-teal-400">•</span>
                        <span>{outcome}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Technologies & Action Links */}
              <div className="pt-4 border-t border-slate-800 flex flex-wrap items-center justify-between gap-4">
                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1 rounded-md text-xs font-mono bg-[#141E2E] text-cyan-200 border border-slate-700"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="flex flex-wrap gap-3">
                  {Boolean(project.githubUrl) && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium bg-[#141E2E] text-white border border-slate-700 hover:border-cyan-400/50 transition-colors"
                    >
                      <Github className="w-4 h-4" />
                      GitHub Repository
                    </a>
                  )}
                  {Boolean(project.liveUrl) && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold bg-gradient-to-r from-cyan-400 to-teal-400 text-[#080C14]"
                    >
                      <ExternalLink className="w-4 h-4" />
                      Live Demo
                    </a>
                  )}
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

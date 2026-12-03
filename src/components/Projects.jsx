import React from 'react';
import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  Github,
  ExternalLink,
  Layers,
  CheckCircle2,
  Maximize2,
} from 'lucide-react';
import { projectsData } from '../data/portfolioData';
import { ProjectConceptPreview } from './MockupPreviews';

export default function Projects({ onSelectProject, onOpenLightbox }) {
  return (
    <section id="projects" className="py-20 lg:py-28 bg-[#080C14] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.45 }}
          className="max-w-2xl mb-16"
        >
          <p className="font-mono text-xs uppercase tracking-[0.22em] text-cyan-400 mb-2">
            04 / Technical Projects
          </p>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-[#F8FAFC] tracking-tight">
            {projectsData.heading}
          </h2>
          <p className="mt-3 text-slate-400 text-sm sm:text-base leading-relaxed">
            {projectsData.subheading}
          </p>
        </motion.div>

        {/* Alternating Large Project Showcases */}
        <div className="space-y-20 lg:space-y-28">
          {projectsData.items.map((project, index) => {
            const isEven = index % 2 === 0;
            const hasScreenshots = Array.isArray(project.screenshots) && project.screenshots.length > 0;

            return (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.5 }}
                className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center"
              >
                {/* Project Visual Preview */}
                <div className={`lg:col-span-7 ${isEven ? 'lg:order-1' : 'lg:order-2'}`}>
                  <div className="group relative rounded-2xl p-2 bg-gradient-to-br from-cyan-500/20 via-slate-800/40 to-teal-500/20 border border-slate-800 hover:border-cyan-500/40 transition-all duration-300">
                    {hasScreenshots ? (
                      <div className="relative rounded-xl overflow-hidden bg-[#0B1120]">
                        <img
                          src={project.screenshots[0].src}
                          alt={project.screenshots[0].caption || project.fullTitle}
                          loading="lazy"
                          className="w-full h-auto object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                        />
                        <button
                          type="button"
                          onClick={() => onOpenLightbox(project.screenshots, 0)}
                          aria-label={`Open ${project.name} screenshot in lightbox`}
                          className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#080C14]/85 backdrop-blur-md border border-slate-700 text-xs font-mono text-slate-200 hover:text-cyan-300 hover:border-cyan-400/50 transition-colors"
                        >
                          <Maximize2 className="w-3.5 h-3.5" />
                          Expand
                        </button>
                      </div>
                    ) : (
                      <ProjectConceptPreview
                        type={project.conceptPreviewType}
                        title={project.name}
                      />
                    )}
                  </div>
                </div>

                {/* Project Information */}
                <div className={`lg:col-span-5 space-y-5 ${isEven ? 'lg:order-2' : 'lg:order-1'}`}>
                  {/* Number & Category Row */}
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="font-mono text-sm font-semibold text-cyan-400">
                      PROJECT {project.number}
                    </span>
                    <span className="text-slate-600">/</span>
                    <span className="px-2.5 py-0.5 rounded-full text-[11px] font-mono bg-[#141E2E] text-teal-300 border border-teal-500/25">
                      {project.projectType}
                    </span>
                  </div>

                  <div>
                    <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#F8FAFC] leading-tight">
                      {project.fullTitle}
                    </h3>
                    <p className="mt-1.5 font-mono text-xs text-sky-300">
                      {project.category}
                    </p>
                  </div>

                  <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                    {project.description}
                  </p>

                  {/* Key Features Preview (Top 4) */}
                  <div className="space-y-2 pt-1">
                    <div className="font-mono text-[11px] uppercase tracking-wider text-slate-400">
                      Key Highlights
                    </div>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-1.5">
                      {project.features.slice(0, 4).map((feat) => (
                        <li
                          key={feat}
                          className="flex items-start gap-2 text-xs sm:text-sm text-slate-300"
                        >
                          <CheckCircle2 className="w-3.5 h-3.5 text-teal-400 shrink-0 mt-0.5" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Design Focus Preview */}
                  <div className="rounded-xl bg-[#141E2E]/85 border border-slate-800 p-3.5">
                    <div className="flex items-center gap-2 text-xs font-mono text-cyan-300 mb-1.5">
                      <Layers className="w-3.5 h-3.5" />
                      Design Focus
                    </div>
                    <p className="text-xs text-slate-300 leading-relaxed">
                      {project.designFocus.slice(0, 3).join(' • ')}
                    </p>
                  </div>

                  {/* Technology Tags */}
                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-1 rounded-md text-xs font-mono bg-[#0B1120] text-slate-200 border border-slate-700/70"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Action Buttons */}
                  <div className="flex flex-wrap items-center gap-3 pt-2">
                    <button
                      type="button"
                      onClick={() => onSelectProject(project)}
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold bg-gradient-to-r from-cyan-400 to-teal-400 text-[#080C14] hover:brightness-110 transition-all shadow-md shadow-cyan-500/15"
                    >
                      View Project Details
                      <ArrowUpRight className="w-4 h-4" />
                    </button>

                    {Boolean(project.githubUrl) && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium bg-[#141E2E] text-slate-200 border border-slate-700 hover:border-cyan-400/50 hover:text-cyan-300 transition-colors"
                      >
                        <Github className="w-4 h-4" />
                        GitHub Repo
                      </a>
                    )}

                    {Boolean(project.liveUrl) && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium bg-[#141E2E] text-slate-200 border border-slate-700 hover:border-teal-400/50 hover:text-teal-300 transition-colors"
                      >
                        <ExternalLink className="w-4 h-4" />
                        Live Demo
                      </a>
                    )}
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

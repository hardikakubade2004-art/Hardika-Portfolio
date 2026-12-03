import React, { useState, useCallback } from 'react';
import { MotionConfig } from 'framer-motion';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Education from './components/Education';
import Projects from './components/Projects';
import ProjectModal from './components/ProjectModal';
import Designs from './components/Designs';
import Achievements from './components/Achievements';
import Certifications from './components/Certifications';
import Contact from './components/Contact';
import Footer from './components/Footer';
import BackToTop from './components/BackToTop';
import ImageLightbox from './components/ImageLightbox';

export default function App() {
  const [selectedProject, setSelectedProject] = useState(null);
  const [lightbox, setLightbox] = useState(null);

  const handleOpenLightbox = useCallback((images, index = 0) => {
    if (!images || images.length === 0) return;
    setLightbox({ images, index });
  }, []);

  const handleCloseLightbox = useCallback(() => {
    setLightbox(null);
  }, []);

  const handleNavigateLightbox = useCallback((direction) => {
    setLightbox((prev) => {
      if (!prev || prev.images.length <= 1) return prev;
      const nextIndex = (prev.index + direction + prev.images.length) % prev.images.length;
      return { ...prev, index: nextIndex };
    });
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#080C14] text-[#F8FAFC] flex flex-col">
        <a
          href="#home"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2 focus:rounded-lg focus:bg-cyan-400 focus:text-[#080C14] focus:font-semibold"
        >
          Skip to main content
        </a>

        <Navbar />

        <main className="flex-1">
          <Hero />
          <About />
          <Skills />
          <Education />
          <Projects
            onSelectProject={setSelectedProject}
            onOpenLightbox={handleOpenLightbox}
          />
          <Designs onOpenLightbox={handleOpenLightbox} />
          <Achievements onOpenLightbox={handleOpenLightbox} />
          <Certifications onOpenLightbox={handleOpenLightbox} />
          <Contact />
        </main>

        <Footer />
        <BackToTop />

        <ProjectModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
          onOpenLightbox={handleOpenLightbox}
        />

        <ImageLightbox
          lightbox={lightbox}
          onClose={handleCloseLightbox}
          onNavigate={handleNavigateLightbox}
        />
      </div>
    </MotionConfig>
  );
}

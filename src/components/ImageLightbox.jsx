import React, { useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';

export default function ImageLightbox({ lightbox, onClose, onNavigate }) {
  const closeBtnRef = useRef(null);

  useEffect(() => {
    if (!lightbox) return;
    closeBtnRef.current?.focus();

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowLeft' && lightbox.images.length > 1) {
        onNavigate(-1);
      } else if (e.key === 'ArrowRight' && lightbox.images.length > 1) {
        onNavigate(1);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightbox, onClose, onNavigate]);

  if (!lightbox || !lightbox.images || lightbox.images.length === 0) {
    return null;
  }

  const current = lightbox.images[lightbox.index] || lightbox.images[0];
  const hasMultiple = lightbox.images.length > 1;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        role="dialog"
        aria-modal="true"
        aria-label="Image preview lightbox"
        onClick={onClose}
        className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/90 backdrop-blur-md"
      >
        <button
          ref={closeBtnRef}
          type="button"
          onClick={onClose}
          aria-label="Close image lightbox"
          className="absolute top-4 right-4 p-2.5 rounded-full bg-slate-900/90 border border-slate-700 text-slate-200 hover:text-white hover:border-cyan-400 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {hasMultiple && (
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onNavigate(-1);
            }}
            aria-label="Previous image"
            className="absolute left-3 sm:left-6 p-2.5 rounded-full bg-slate-900/90 border border-slate-700 text-slate-200 hover:text-cyan-300"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
        )}

        <div
          onClick={(e) => e.stopPropagation()}
          className="max-w-5xl max-h-[85vh] flex flex-col items-center gap-3"
        >
          <img
            src={current.src}
            alt={current.caption || 'Preview'}
            className="max-h-[75vh] w-auto max-w-full rounded-xl border border-slate-700/80 shadow-2xl object-contain"
          />
          {current.caption && (
            <p className="text-xs sm:text-sm text-slate-300 font-mono text-center">
              {current.caption}
            </p>
          )}
        </div>

        {hasMultiple && (
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onNavigate(1);
            }}
            aria-label="Next image"
            className="absolute right-3 sm:right-6 p-2.5 rounded-full bg-slate-900/90 border border-slate-700 text-slate-200 hover:text-cyan-300"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        )}
      </motion.div>
    </AnimatePresence>
  );
}

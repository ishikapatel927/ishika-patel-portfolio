import React from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Download, ExternalLink, FileText, X } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export default function ResumeModal({ isOpen, onClose }) {
  const { personal } = portfolioData;

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-plum-950/65 p-4 backdrop-blur-md"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 14 }}
            transition={{ duration: 0.22 }}
            onClick={(e) => e.stopPropagation()}
            className="flex h-[88vh] w-full max-w-4xl flex-col overflow-hidden rounded-3xl border border-berry-200 bg-white shadow-2xl"
          >
            {/* Header */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-berry-100 bg-porcelain-100 px-5 py-3.5">
              <div className="flex items-center gap-3">
                <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-berry-100 text-berry-700">
                  <FileText className="h-4 w-4" />
                </span>
                <div>
                  <h3 className="font-display text-base font-bold text-plum-950">
                    {personal.name} — CV
                  </h3>
                  <p className="text-xs text-plum-600">
                    B.Tech Artificial Intelligence • Python &amp; Web Developer
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <a
                  href={personal.resumeUrl}
                  download="Ishika_Patel_CV.pdf"
                  className="inline-flex items-center gap-1.5 rounded-full bg-berry-700 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-berry-800"
                >
                  <Download className="h-3.5 w-3.5" />
                  Download CV
                </a>
                <a
                  href={personal.resumeUrl}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="inline-flex items-center gap-1.5 rounded-full border border-berry-200 bg-white px-3.5 py-2 text-xs font-semibold text-plum-900 hover:bg-berry-50"
                >
                  <ExternalLink className="h-3.5 w-3.5" />
                  <span className="hidden sm:inline">Open Tab</span>
                </a>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close CV modal"
                  className="rounded-full border border-berry-200 bg-white p-2 text-plum-700 hover:bg-berry-50 hover:text-berry-800"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Embedded PDF Preview */}
            <div className="flex-1 bg-porcelain-200">
              <iframe
                title="Ishika Patel CV Preview"
                src={personal.resumeUrl}
                className="h-full w-full border-0"
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

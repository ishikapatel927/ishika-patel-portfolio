import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Check,
  ExternalLink,
  Github,
  Play,
  Sparkles,
  X,
} from 'lucide-react';
import SectionHeading from './SectionHeading';
import { portfolioData } from '../data/portfolioData';

const FILTERS = [
  { id: 'all', label: 'All Projects' },
  { id: 'fullstack', label: 'Full-Stack' },
  { id: 'frontend', label: 'Storefront UI' },
  { id: 'interactive', label: 'Interactive JS' },
];

export default function Projects() {
  const { projects } = portfolioData;
  const [filter, setFilter] = useState('all');
  const [activePreview, setActivePreview] = useState(null);

  const filtered =
    filter === 'all' ? projects : projects.filter((p) => p.filterKey === filter);

  const spotlight = filtered.find((p) => p.featured);
  const restProjects = filtered.filter((p) => p.id !== spotlight?.id);

  return (
    <section id="projects" className="py-12 sm:py-16">
      <div className="section-container">
        <SectionHeading
          eyebrow="Portfolio"
          title="Selected"
          italicWord="Projects"
          subtitle="Full-stack web applications, responsive storefronts, and interactive JavaScript creations deployed live on GitHub Pages."
        />

        {/* Filter Pills */}
        <div className="mb-8 flex flex-wrap justify-center gap-2">
          {FILTERS.map((f) => {
            const active = filter === f.id;
            return (
              <button
                key={f.id}
                type="button"
                onClick={() => setFilter(f.id)}
                className={`rounded-full px-4 py-2 text-xs font-semibold transition-all duration-200 sm:text-sm ${
                  active
                    ? 'bg-plum-900 text-white shadow-soft-rose'
                    : 'border border-berry-200 bg-white/85 text-plum-800 hover:border-berry-400 hover:bg-berry-50'
                }`}
              >
                {f.label}
              </button>
            );
          })}
        </div>

        {/* Featured Spotlight Card */}
        {spotlight && (
          <motion.article
            layout
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.5 }}
            className="editorial-card-hover group mb-8 grid overflow-hidden lg:grid-cols-12"
          >
            <div
              onClick={() => setActivePreview(spotlight)}
              className="relative flex cursor-pointer items-center justify-center overflow-hidden border-b border-berry-100 bg-gradient-to-br from-berry-50/85 via-porcelain-100 to-orchid-50/85 p-4 sm:p-6 lg:col-span-6 lg:border-r lg:border-b-0"
            >
              <div className="w-full overflow-hidden rounded-2xl border border-berry-200/80 bg-white shadow-soft-rose">
                <img
                  src={spotlight.image}
                  alt={spotlight.title}
                  className="aspect-[16/9.5] w-full object-contain transition-transform duration-500 group-hover:scale-[1.02]"
                />
              </div>

              <span className="absolute right-6 bottom-6 inline-flex items-center gap-1.5 rounded-full bg-plum-950/90 px-3.5 py-1.5 font-mono text-[11px] font-medium text-white shadow-md backdrop-blur-md transition-transform group-hover:scale-105">
                <Play className="h-3 w-3 fill-current" />
                Live Interactive Preview
              </span>
            </div>

            <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-6">
              <div>
                <div className="mb-3 inline-flex items-center gap-1.5 rounded-full border border-berry-200 bg-berry-50 px-3 py-1 text-xs font-semibold text-berry-700">
                  <Sparkles className="h-3.5 w-3.5 text-berry-600" />
                  Featured • {spotlight.category}
                </div>
                <p className="font-mono text-xs font-semibold tracking-wider text-berry-700 uppercase">
                  {spotlight.subtitle}
                </p>
                <h3 className="mt-1 font-display text-2xl font-bold text-plum-950 sm:text-3xl">
                  {spotlight.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-plum-700">
                  {spotlight.description}
                </p>

                <ul className="mt-4 space-y-2 border-t border-berry-100 pt-4">
                  {spotlight.highlights.map((pt) => (
                    <li
                      key={pt}
                      className="flex items-start gap-2 text-xs font-medium text-plum-800 sm:text-sm"
                    >
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-berry-600" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-5 flex flex-wrap gap-1.5">
                  {spotlight.techStack.map((t) => (
                    <span
                      key={t}
                      className="hover-pill rounded-full border border-berry-200 bg-berry-50/80 px-3 py-1 font-mono text-[11px] font-medium text-berry-800"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-6 flex flex-wrap gap-3 border-t border-berry-100 pt-5">
                <a
                  href={spotlight.liveDemoUrl}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-berry-700 to-orchid-600 px-5 py-2.5 text-xs font-semibold text-white shadow-glow-rose transition-transform hover:-translate-y-0.5"
                >
                  <ExternalLink className="h-3.5 w-3.5" />
                  Open Live Demo
                </a>
                <a
                  href={spotlight.githubUrl}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="inline-flex items-center gap-2 rounded-full border border-berry-300 bg-white px-5 py-2.5 text-xs font-semibold text-plum-900 transition-colors hover:bg-berry-50"
                >
                  <Github className="h-3.5 w-3.5" />
                  Source Code
                </a>
              </div>
            </div>
          </motion.article>
        )}

        {/* Remaining Projects 2-Column Editorial Grid */}
        <div className="grid gap-6 md:grid-cols-2">
          {restProjects.map((project, idx) => (
            <motion.article
              key={project.id}
              layout
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, delay: idx * 0.06 }}
              className="editorial-card-hover group flex flex-col overflow-hidden"
            >
              <div
                onClick={() => setActivePreview(project)}
                className="relative aspect-[16/9.5] cursor-pointer overflow-hidden border-b border-berry-100 bg-porcelain-100"
              >
                <img
                  src={project.image}
                  alt={project.title}
                  className="h-full w-full object-contain transition-transform duration-500 group-hover:scale-[1.03]"
                />
                <span className="absolute top-3 left-3 rounded-full bg-white/90 px-3 py-1 font-mono text-[10px] font-semibold text-berry-800 shadow-sm backdrop-blur-md">
                  {project.category}
                </span>
                <span className="absolute right-3 bottom-3 inline-flex items-center gap-1.5 rounded-full bg-plum-950/85 px-3 py-1 font-mono text-[11px] font-medium text-white backdrop-blur-md transition-transform group-hover:scale-105">
                  <Play className="h-3 w-3 fill-current" />
                  Quick Preview
                </span>
              </div>

              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <p className="font-mono text-[11px] font-semibold text-berry-700 uppercase">
                    {project.subtitle}
                  </p>
                  <h3 className="mt-1 font-display text-xl font-bold text-plum-950">
                    {project.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-plum-700">
                    {project.description}
                  </p>

                  <ul className="mt-4 space-y-1.5 border-t border-berry-100 pt-3.5">
                    {project.highlights.map((pt) => (
                      <li
                        key={pt}
                        className="flex items-start gap-2 text-xs text-plum-800"
                      >
                        <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-berry-600" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {project.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="hover-pill rounded-full border border-berry-100 bg-porcelain-100 px-2.5 py-1 font-mono text-[11px] text-plum-800"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-6 grid grid-cols-2 gap-3 border-t border-berry-100 pt-4">
                  <a
                    href={project.liveDemoUrl}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-berry-700 px-3 py-2.5 text-xs font-semibold text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-berry-800 hover:shadow-glow-rose"
                  >
                    <ExternalLink className="h-3.5 w-3.5" />
                    Live Demo
                  </a>
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="inline-flex items-center justify-center gap-2 rounded-full border border-berry-200 bg-white px-3 py-2.5 text-xs font-semibold text-plum-900 transition-all duration-200 hover:-translate-y-0.5 hover:border-berry-400 hover:bg-berry-50"
                  >
                    <Github className="h-3.5 w-3.5" />
                    GitHub
                  </a>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {/* Live Preview Modal */}
      <AnimatePresence>
        {activePreview && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-plum-950/65 p-4 backdrop-blur-md"
            onClick={() => setActivePreview(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className="flex h-[85vh] w-full max-w-5xl flex-col overflow-hidden rounded-3xl border border-berry-200 bg-white shadow-2xl"
            >
              <div className="flex items-center justify-between gap-4 border-b border-berry-100 bg-porcelain-100 px-5 py-3.5">
                <div className="min-w-0">
                  <span className="font-mono text-[10px] font-semibold tracking-wider text-berry-700 uppercase">
                    Live GitHub Pages • {activePreview.category}
                  </span>
                  <h3 className="truncate font-display text-lg font-bold text-plum-950">
                    {activePreview.title}
                  </h3>
                </div>

                <div className="flex items-center gap-2">
                  <a
                    href={activePreview.githubUrl}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="inline-flex items-center gap-1.5 rounded-full border border-berry-200 bg-white px-3.5 py-1.5 text-xs font-semibold text-plum-900 hover:bg-berry-50"
                  >
                    <Github className="h-3.5 w-3.5" />
                    <span className="hidden sm:inline">Repo</span>
                  </a>
                  <a
                    href={activePreview.liveDemoUrl}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="inline-flex items-center gap-1.5 rounded-full bg-berry-700 px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-berry-800"
                  >
                    <ExternalLink className="h-3.5 w-3.5" />
                    <span className="hidden sm:inline">Open Tab</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => setActivePreview(null)}
                    aria-label="Close preview modal"
                    className="rounded-full border border-berry-200 bg-white p-1.5 text-plum-700 hover:bg-berry-50 hover:text-berry-800"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              </div>

              <div className="flex-1 bg-white">
                <iframe
                  title={`${activePreview.title} Live Preview`}
                  src={activePreview.liveDemoUrl}
                  className="h-full w-full border-0"
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

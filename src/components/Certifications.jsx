import React, { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Award,
  Calendar,
  CheckCircle2,
  Cpu,
  Download,
  Eye,
  ShieldCheck,
  Users,
  X,
} from 'lucide-react';
import SectionHeading from './SectionHeading';
import { portfolioData } from '../data/portfolioData';

const CATEGORY_ICON = {
  'AI & Data Certifications': Cpu,
  'Hackathons & Workshops': Users,
};

export default function Certifications() {
  const { certifications } = portfolioData;
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [activeCertificate, setActiveCertificate] = useState(null);

  const availableCategories = useMemo(() => {
    const unique = Array.from(new Set(certifications.map((c) => c.category)));
    return unique.length > 1 ? ['All', ...unique] : [];
  }, [certifications]);

  const filteredItems =
    selectedCategory === 'All'
      ? certifications
      : certifications.filter((item) => item.category === selectedCategory);

  return (
    <section id="certifications" className="py-12 sm:py-16">
      <div className="section-container">
        <SectionHeading
          eyebrow="Credentials & Hackathons"
          title="Certifications &"
          italicWord="Achievements"
          subtitle="Verified technical course completions and hackathon participation credentials."
        />

        {/* Category Filter Pills */}
        {availableCategories.length > 0 && (
          <div className="mb-8 flex flex-wrap justify-center gap-2">
            {availableCategories.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  className={`rounded-full px-4 py-2 text-xs font-semibold transition-all duration-200 sm:text-sm ${
                    active
                      ? 'bg-gradient-to-r from-berry-700 to-orchid-600 text-white shadow-glow-rose'
                      : 'border border-berry-200 bg-white/85 text-plum-800 hover:border-berry-400 hover:bg-berry-50'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        )}

        {/* Certificates Grid */}
        <div
          className={`grid gap-6 ${
            filteredItems.length === 1 ? 'mx-auto max-w-2xl' : 'md:grid-cols-2'
          }`}
        >
          {filteredItems.map((item, idx) => {
            const Icon = CATEGORY_ICON[item.category] || Award;
            return (
              <motion.article
                key={item.id}
                layout
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                className="editorial-card-hover group flex flex-col overflow-hidden"
              >
                {/* Certificate Preview Image */}
                {item.certificateImage && (
                  <div
                    onClick={() => setActiveCertificate(item)}
                    className="relative aspect-[16/11] cursor-pointer overflow-hidden border-b border-berry-100 bg-porcelain-200"
                  >
                    <img
                      src={item.certificateImage}
                      alt={item.title}
                      className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-plum-950/35 via-transparent to-transparent" />

                    <span className="absolute top-3 left-3 inline-flex items-center gap-1.5 rounded-full bg-white/95 px-3 py-1 font-mono text-[10px] font-semibold text-berry-800 shadow-sm backdrop-blur-md">
                      <Icon className="h-3.5 w-3.5 text-berry-600" />
                      {item.category}
                    </span>

                    <span className="absolute top-3 right-3 inline-flex items-center gap-1 rounded-full bg-emerald-50/95 px-2.5 py-1 font-mono text-[10px] font-semibold text-emerald-800 shadow-sm backdrop-blur-md">
                      <CheckCircle2 className="h-3 w-3 text-emerald-600" />
                      {item.status}
                    </span>

                    <span className="absolute right-3 bottom-3 inline-flex items-center gap-1.5 rounded-full bg-plum-950/85 px-3 py-1 font-mono text-[11px] font-medium text-white backdrop-blur-md transition-transform group-hover:scale-105">
                      <Eye className="h-3 w-3" />
                      View Fullscreen
                    </span>
                  </div>
                )}

                {/* Details */}
                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <h3 className="font-display text-xl font-bold text-plum-950">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-sm font-semibold text-berry-700">
                      {item.issuer}
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-plum-700">
                      {item.description}
                    </p>

                    {item.credentialId && (
                      <div className="mt-3 inline-flex items-center gap-1.5 rounded-xl border border-berry-100 bg-porcelain-100 px-3 py-1.5 font-mono text-[11px] text-plum-700">
                        <ShieldCheck className="h-3.5 w-3.5 shrink-0 text-berry-600" />
                        <span className="truncate">Serial: {item.credentialId}</span>
                      </div>
                    )}
                  </div>

                  <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-berry-100 pt-4">
                    <span className="inline-flex items-center gap-1.5 font-mono text-xs font-medium text-plum-700">
                      <Calendar className="h-3.5 w-3.5 text-berry-600" />
                      {item.date}
                    </span>

                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => setActiveCertificate(item)}
                        className="inline-flex items-center gap-1.5 rounded-full bg-berry-700 px-4 py-2 text-xs font-semibold text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-berry-800 hover:shadow-glow-rose"
                      >
                        <Eye className="h-3.5 w-3.5" />
                        View Certificate
                      </button>

                      {item.certificatePdf && (
                        <a
                          href={item.certificatePdf}
                          download
                          aria-label={`Download ${item.title} PDF`}
                          className="inline-flex items-center gap-1.5 rounded-full border border-berry-200 bg-white px-3.5 py-2 text-xs font-semibold text-plum-900 transition-all duration-200 hover:-translate-y-0.5 hover:border-berry-400 hover:bg-berry-50"
                        >
                          <Download className="h-3.5 w-3.5 text-berry-700" />
                          PDF
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>

      {/* Certificate Lightbox Modal */}
      <AnimatePresence>
        {activeCertificate && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveCertificate(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-plum-950/75 p-4 backdrop-blur-md"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className="flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-3xl border border-berry-200 bg-white shadow-2xl"
            >
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-berry-100 bg-porcelain-100 px-5 py-3.5">
                <div className="min-w-0">
                  <span className="font-mono text-[10px] font-semibold tracking-wider text-berry-700 uppercase">
                    {activeCertificate.category} • {activeCertificate.date}
                  </span>
                  <h3 className="truncate font-display text-base font-bold text-plum-950 sm:text-lg">
                    {activeCertificate.title}
                  </h3>
                </div>

                <div className="flex items-center gap-2">
                  {activeCertificate.certificatePdf && (
                    <a
                      href={activeCertificate.certificatePdf}
                      download
                      className="inline-flex items-center gap-1.5 rounded-full bg-berry-700 px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-berry-800"
                    >
                      <Download className="h-3.5 w-3.5" />
                      Download PDF
                    </a>
                  )}
                  <button
                    type="button"
                    onClick={() => setActiveCertificate(null)}
                    aria-label="Close certificate preview"
                    className="rounded-full border border-berry-200 bg-white p-1.5 text-plum-700 hover:bg-berry-50 hover:text-berry-800"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              </div>

              <div className="overflow-auto bg-porcelain-200 p-4 sm:p-6">
                <img
                  src={activeCertificate.certificateImage}
                  alt={activeCertificate.title}
                  className="mx-auto max-h-[72vh] w-auto rounded-2xl border border-berry-100 object-contain shadow-soft-rose"
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

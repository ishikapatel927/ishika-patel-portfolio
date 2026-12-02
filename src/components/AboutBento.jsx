import React from 'react';
import { motion } from 'framer-motion';
import { BrainCircuit, Code2, Globe, Sparkles } from 'lucide-react';
import SectionHeading from './SectionHeading';
import { portfolioData } from '../data/portfolioData';

const STRENGTH_ICONS = {
  ai: BrainCircuit,
  python: Code2,
  web: Globe,
};

const STRENGTH_COLORS = {
  berry: 'bg-berry-100 text-berry-700 border-berry-200',
  orchid: 'bg-orchid-100 text-orchid-700 border-orchid-200',
  amber: 'bg-amber-100 text-amber-700 border-amber-200',
};

export default function AboutBento() {
  const { about } = portfolioData;

  return (
    <section id="about" className="py-12 sm:py-16">
      <div className="section-container">
        <SectionHeading
          eyebrow="About Me"
          title="Building Foundations in"
          italicWord="Artificial Intelligence"
          subtitle="B.Tech Artificial Intelligence student passionate about turning algorithms and code into practical software."
        />

        <div className="grid gap-6 lg:grid-cols-12">
          {/* Narrative Bento Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
            className="editorial-card-hover flex flex-col justify-between p-6 sm:p-8 lg:col-span-7"
          >
            <div>
              <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-berry-50 px-3 py-1 text-xs font-semibold text-berry-700">
                <Sparkles className="h-3.5 w-3.5" />
                Personal Narrative
              </div>

              <h3 className="font-display text-2xl font-bold leading-snug text-plum-950 sm:text-3xl">
                {about.headline}
              </h3>

              <div className="mt-4 space-y-3.5 text-sm leading-relaxed text-plum-700 sm:text-base">
                {about.paragraphs.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
            </div>

            {/* Quick Facts 2x2 Grid */}
            <div className="mt-7 grid grid-cols-2 gap-3 border-t border-berry-100 pt-6 sm:grid-cols-4">
              {about.quickFacts.map((fact) => (
                <div
                  key={fact.label}
                  className="hover-pill flex flex-col items-start rounded-2xl border border-berry-100 bg-porcelain-100/80 p-3"
                >
                  <p className="font-mono text-[10px] font-semibold tracking-wider text-plum-500 uppercase">
                    {fact.label}
                  </p>
                  <p className="mt-1 text-xs font-semibold text-plum-950 sm:text-sm">
                    {fact.value}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Core Strengths Bento Stack */}
          <div className="flex flex-col gap-4 lg:col-span-5">
            {about.coreStrengths.map((item, idx) => {
              const Icon = STRENGTH_ICONS[item.id] || Sparkles;
              const badgeStyle = STRENGTH_COLORS[item.accent] || STRENGTH_COLORS.berry;
              return (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.45, delay: idx * 0.08 }}
                  className="editorial-card-hover flex flex-1 items-start gap-4 p-5 sm:p-6"
                >
                  <span
                    className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border ${badgeStyle}`}
                  >
                    <Icon className="h-5 w-5" />
                  </span>
                  <div>
                    <h4 className="font-display text-lg font-bold text-plum-950">
                      {item.title}
                    </h4>
                    <p className="mt-1.5 text-xs leading-relaxed text-plum-700 sm:text-sm">
                      {item.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

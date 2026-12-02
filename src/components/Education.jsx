import React from 'react';
import { motion } from 'framer-motion';
import { BookOpen, CheckCircle2, GraduationCap } from 'lucide-react';
import SectionHeading from './SectionHeading';
import { portfolioData } from '../data/portfolioData';

const RING_STROKES = {
  berry: '#BE185D',
  orchid: '#9333EA',
  amber: '#D97706',
};

function RadialScoreCard({ metric, index }) {
  const radius = 38;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (metric.percentage / 100) * circumference;
  const strokeColor = RING_STROKES[metric.accent] || '#BE185D';

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.45, delay: index * 0.08 }}
      className="editorial-card-hover flex flex-col items-center p-6 text-center"
    >
      <div className="relative flex h-24 w-24 items-center justify-center">
        <svg className="h-24 w-24 -rotate-90" viewBox="0 0 96 96">
          <circle
            cx="48"
            cy="48"
            r={radius}
            fill="none"
            stroke="#FCE7F3"
            strokeWidth="8"
          />
          <motion.circle
            cx="48"
            cy="48"
            r={radius}
            fill="none"
            stroke={strokeColor}
            strokeWidth="8"
            strokeLinecap="round"
            strokeDasharray={circumference}
            initial={{ strokeDashoffset: circumference }}
            whileInView={{ strokeDashoffset }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 1.1, ease: 'easeOut', delay: 0.15 + index * 0.08 }}
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="font-display text-xl font-bold text-plum-950">
            {metric.valueText}
          </span>
        </div>
      </div>

      <h3 className="mt-3 font-display text-base font-bold text-plum-950">
        {metric.label}
      </h3>
      <p className="mt-0.5 font-mono text-[11px] font-medium text-berry-700">
        {metric.scaleText}
      </p>
      <p className="mt-1.5 text-xs text-plum-600">{metric.subtext}</p>
    </motion.div>
  );
}

export default function Education() {
  const { education } = portfolioData;

  return (
    <section id="education" className="py-12 sm:py-16">
      <div className="section-container">
        <SectionHeading
          eyebrow="Academics"
          title="Academic"
          italicWord="Milestones"
          subtitle="Consistent performance across secondary board examinations and undergraduate B.Tech semesters."
        />

        {/* Radial Score Rings */}
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {education.metrics.map((metric, idx) => (
            <RadialScoreCard key={metric.id} metric={metric} index={idx} />
          ))}
        </div>

        {/* Stepped Academic Cards */}
        <div className="mt-8 grid gap-5 lg:grid-cols-3">
          {education.timeline.map((item, idx) => (
            <motion.article
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
              className="editorial-card-hover flex flex-col justify-between p-6"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-berry-50 px-3 py-1 font-mono text-[11px] font-semibold text-berry-800">
                    {item.id === 'btech' ? (
                      <GraduationCap className="h-3.5 w-3.5" />
                    ) : (
                      <BookOpen className="h-3.5 w-3.5" />
                    )}
                    {item.period}
                  </span>

                  <span
                    className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                      item.status === 'Pursuing'
                        ? 'bg-orchid-100 text-orchid-700'
                        : 'bg-emerald-100 text-emerald-800'
                    }`}
                  >
                    {item.status}
                  </span>
                </div>

                <h3 className="mt-4 font-display text-lg font-bold text-plum-950">
                  {item.level}
                </h3>
                <p className="mt-1 text-sm font-medium text-berry-700">
                  {item.institution}
                </p>
                <p className="mt-3 text-xs leading-relaxed text-plum-700 sm:text-sm">
                  {item.summary}
                </p>
              </div>

              <div className="mt-5 space-y-2 border-t border-berry-100 pt-4">
                {item.highlights.map((h) => (
                  <div
                    key={h}
                    className="flex items-center gap-2 text-xs font-semibold text-plum-900"
                  >
                    <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-berry-600" />
                    <span>{h}</span>
                  </div>
                ))}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

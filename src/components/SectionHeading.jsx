import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';

export default function SectionHeading({ eyebrow, title, italicWord, subtitle }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.5 }}
      className="mb-10 text-center sm:mb-12"
    >
      <div className="rose-pill mb-3">
        <Sparkles className="h-3.5 w-3.5 text-berry-600" />
        <span className="font-mono text-[11px] font-semibold tracking-wider uppercase">
          {eyebrow}
        </span>
      </div>

      <h2 className="font-display text-3xl font-bold tracking-tight text-plum-950 sm:text-4xl lg:text-[2.6rem]">
        {title}{' '}
        {italicWord && (
          <span className="gradient-berry italic font-semibold">{italicWord}</span>
        )}
      </h2>

      {subtitle && (
        <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-plum-700 sm:text-base">
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}

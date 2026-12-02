import React from 'react';
import { ArrowUp, Github, Linkedin, Mail } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export default function Footer() {
  const { personal, socials } = portfolioData;

  return (
    <footer className="mt-8 border-t border-berry-200/70 bg-white/75 backdrop-blur-md">
      <div className="section-container flex flex-col items-center justify-between gap-4 py-8 sm:flex-row">
        <div className="flex items-center gap-3">
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-berry-700 to-orchid-600 font-display text-xs font-bold text-white">
            {personal.initials}
          </span>
          <div>
            <p className="font-display text-sm font-bold text-plum-950">
              {personal.name}
            </p>
            <p className="text-xs text-plum-600">
              Crafted with React, Tailwind CSS &amp; Framer Motion
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {socials.map((s) => {
            const Icon =
              s.id === 'linkedin' ? Linkedin : s.id === 'github' ? Github : Mail;
            return (
              <a
                key={s.id}
                href={s.url}
                target={s.id !== 'email' ? '_blank' : undefined}
                rel={s.id !== 'email' ? 'noreferrer noopener' : undefined}
                aria-label={s.name}
                className="flex h-9 w-9 items-center justify-center rounded-full border border-berry-200 bg-porcelain-100 text-plum-800 transition-colors hover:border-berry-400 hover:bg-berry-50 hover:text-berry-800"
              >
                <Icon className="h-4 w-4" />
              </a>
            );
          })}

          <a
            href="#hero"
            aria-label="Back to top"
            className="ml-2 inline-flex items-center gap-1 rounded-full bg-plum-900 px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-berry-700"
          >
            Top
            <ArrowUp className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </footer>
  );
}

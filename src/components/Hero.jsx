import React from 'react';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Award,
  Download,
  Eye,
  Github,
  GraduationCap,
  Layers,
  Linkedin,
  Mail,
  Sparkles,
} from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export default function Hero({ onOpenResume }) {
  const { personal, socials } = portfolioData;

  return (
    <section
      id="hero"
      className="relative flex items-center pt-28 pb-12 sm:pt-32 sm:pb-16"
    >
      <div className="section-container w-full">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Editorial Column */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className="lg:col-span-7"
          >
            {/* Availability Status Pill */}
            <div className="hover-pill mb-5 inline-flex items-center gap-2.5 rounded-full border border-berry-200 bg-white/85 px-4 py-1.5 text-xs font-medium text-plum-800 shadow-sm backdrop-blur-md">
              <span className="relative flex h-2.5 w-2.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-berry-400 opacity-75" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-berry-600" />
              </span>
              <span>B.Tech Artificial Intelligence • {personal.availability}</span>
            </div>

            {/* Editorial Greeting & Name */}
            <h1 className="font-display text-4xl font-bold tracking-tight text-plum-950 sm:text-5xl lg:text-6xl lg:leading-[1.08]">
              <span className="block text-xl font-medium italic text-berry-700 sm:text-2xl">
                Hello, I&apos;m
              </span>
              <span className="mt-1 block">
                {personal.firstName}{' '}
                <span className="gradient-berry italic">{personal.lastName}</span>
              </span>
            </h1>

            {/* Role Ribbon */}
            <div className="mt-4 flex flex-wrap items-center gap-2">
              {['Artificial Intelligence Student', 'Aspiring AI Engineer', 'Python Developer'].map(
                (badge) => (
                  <span
                    key={badge}
                    className="hover-pill rounded-full border border-orchid-200/80 bg-orchid-50/90 px-3 py-1 font-mono text-[11px] font-medium text-orchid-700"
                  >
                    {badge}
                  </span>
                )
              )}
            </div>

            {/* Tagline Quote */}
            <p className="mt-5 max-w-2xl border-l-2 border-berry-400 pl-4 font-display text-lg italic leading-relaxed text-plum-800 sm:text-xl">
              &ldquo;{personal.tagline}&rdquo;
            </p>

            {/* Concise Intro */}
            <p className="mt-4 max-w-xl text-sm leading-relaxed text-plum-700 sm:text-base">
              {personal.shortIntro}
            </p>

            {/* Primary CTA Buttons */}
            <div className="mt-7 flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={onOpenResume}
                className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-berry-700 via-orchid-600 to-berry-600 px-6 py-3.5 text-sm font-semibold text-white shadow-glow-rose transition-all duration-300 hover:scale-[1.02] hover:brightness-105"
              >
                <Eye className="h-4 w-4" />
                View CV
              </button>

              <a
                href={personal.resumeUrl}
                download="Ishika_Patel_CV.pdf"
                className="inline-flex items-center gap-2 rounded-full border border-berry-300 bg-white/90 px-5 py-3.5 text-sm font-semibold text-plum-900 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-berry-500 hover:bg-berry-50"
              >
                <Download className="h-4 w-4 text-berry-700" />
                Download CV
              </a>

              <a
                href="#projects"
                className="group inline-flex items-center gap-1.5 px-3 py-3 text-sm font-semibold text-berry-700 transition-colors hover:text-plum-950"
              >
                Explore Work
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </a>
            </div>

            {/* Social Links Strip */}
            <div className="mt-8 flex flex-wrap items-center gap-2.5 border-t border-berry-200/70 pt-6">
              <span className="mr-1 font-mono text-[11px] font-semibold tracking-wider text-plum-500 uppercase">
                Connect
              </span>
              {socials.map((s) => {
                const Icon =
                  s.id === 'linkedin' ? Linkedin : s.id === 'github' ? Github : Mail;
                return (
                  <a
                    key={s.id}
                    href={s.url}
                    target={s.id !== 'email' ? '_blank' : undefined}
                    rel={s.id !== 'email' ? 'noreferrer noopener' : undefined}
                    className="inline-flex items-center gap-2 rounded-full border border-berry-200/80 bg-white/85 px-3.5 py-2 text-xs font-medium text-plum-800 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-berry-400 hover:bg-berry-50 hover:text-berry-800"
                  >
                    <Icon className="h-3.5 w-3.5 text-berry-600" />
                    <span>{s.name}</span>
                  </a>
                );
              })}
            </div>
          </motion.div>

          {/* Right Studio Portrait Column */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.65, delay: 0.1, ease: 'easeOut' }}
            className="relative flex justify-center lg:col-span-5 lg:justify-end"
          >
            <div className="relative w-full max-w-sm">
              {/* Soft Decorative Aura Ring */}
              <div className="absolute -inset-3 rounded-[2.5rem] bg-gradient-to-tr from-berry-200/65 via-orchid-200/50 to-amber-100/65 blur-2xl" />

              {/* Main Editorial Portrait Card */}
              <div className="editorial-card-hover group relative overflow-hidden p-4 sm:p-5">
                <div className="relative overflow-hidden rounded-[1.5rem] border border-berry-100 bg-white">
                  <img
                    src={personal.avatarImage}
                    alt="Ishika Patel portrait"
                    className="aspect-square w-full object-cover object-top transition-transform duration-500 hover:scale-[1.03]"
                  />
                  <div className="pointer-events-none absolute top-3 right-3 inline-flex items-center gap-1 rounded-full bg-white/90 px-2.5 py-1 text-[10px] font-semibold text-berry-700 shadow-sm backdrop-blur-md">
                    <Sparkles className="h-3 w-3 text-berry-500" />
                    B.Tech AI
                  </div>
                </div>

                {/* Institution Footer Strip */}
                <div className="mt-4 flex items-center justify-between gap-3 rounded-2xl border border-berry-100 bg-porcelain-100/90 px-4 py-3">
                  <div className="flex min-w-0 items-center gap-3">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-berry-600 to-orchid-600 text-white shadow-sm">
                      <GraduationCap className="h-5 w-5" />
                    </span>
                    <div className="min-w-0">
                      <p className="truncate font-display text-sm font-bold text-plum-950">
                        {personal.degreeLabel}
                      </p>
                      <p className="truncate text-xs text-plum-600">
                        SR Group of Institutions
                      </p>
                    </div>
                  </div>
                  <span className="shrink-0 rounded-full bg-berry-100 px-2.5 py-1 font-mono text-[10px] font-semibold text-berry-800">
                    B.Tech AI
                  </span>
                </div>
              </div>

              {/* Floating Stat Badge — Top Left */}
              <motion.div
                animate={{ y: [0, -6, 0] }}
                transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute -top-4 -left-3 hidden items-center gap-2.5 rounded-2xl border border-berry-200 bg-white/95 px-3.5 py-2.5 shadow-soft-rose backdrop-blur-md sm:flex"
              >
                <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-berry-100 text-berry-700">
                  <Award className="h-4 w-4" />
                </span>
                <div>
                  <p className="font-mono text-[10px] font-semibold text-plum-500 uppercase">
                    Sem 1 SGPA
                  </p>
                  <p className="font-display text-sm font-bold text-plum-950">8.77 / 10</p>
                </div>
              </motion.div>

              {/* Floating Stat Badge — Bottom Right */}
              <motion.div
                animate={{ y: [0, 6, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 0.6 }}
                className="absolute -right-3 bottom-24 hidden items-center gap-2.5 rounded-2xl border border-orchid-200 bg-white/95 px-3.5 py-2.5 shadow-soft-rose backdrop-blur-md sm:flex"
              >
                <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-orchid-100 text-orchid-700">
                  <Layers className="h-4 w-4" />
                </span>
                <div>
                  <p className="font-mono text-[10px] font-semibold text-plum-500 uppercase">
                    Deployed
                  </p>
                  <p className="font-display text-sm font-bold text-plum-950">5 Live Websites</p>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { BrainCircuit, Code, Layers, Sparkles, Wrench } from 'lucide-react';
import SectionHeading from './SectionHeading';
import { portfolioData } from '../data/portfolioData';

const TAB_ICONS = {
  all: Layers,
  programming: Code,
  ai: BrainCircuit,
  libraries: Sparkles,
  tools: Wrench,
};

export default function Skills() {
  const { skillGroups } = portfolioData;
  const [activeTab, setActiveTab] = useState('all');

  const tabs = [
    { id: 'all', label: 'All Capabilities' },
    ...skillGroups.map((g) => ({ id: g.id, label: g.label })),
  ];

  const displayedGroups =
    activeTab === 'all'
      ? skillGroups
      : skillGroups.filter((g) => g.id === activeTab);

  return (
    <section id="skills" className="py-12 sm:py-16">
      <div className="section-container">
        <SectionHeading
          eyebrow="Technical Stack"
          title="Core Skills &"
          italicWord="Technologies"
          subtitle="Languages, Artificial Intelligence foundations, Python libraries, and developer tools applied across coursework and projects."
        />

        {/* Interactive Category Tabs */}
        <div className="mb-8 flex flex-wrap justify-center gap-2">
          {tabs.map((tab) => {
            const Icon = TAB_ICONS[tab.id] || Layers;
            const selected = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold transition-all duration-200 sm:text-sm ${
                  selected
                    ? 'bg-gradient-to-r from-berry-700 to-orchid-600 text-white shadow-glow-rose'
                    : 'border border-berry-200 bg-white/85 text-plum-800 hover:border-berry-400 hover:bg-berry-50'
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Skill Cards */}
        <div
          className={`grid gap-6 ${
            displayedGroups.length === 1 ? 'mx-auto max-w-3xl' : 'md:grid-cols-2'
          }`}
        >
          {displayedGroups.map((group) => (
            <motion.div
              key={group.id}
              layout
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35 }}
              className="editorial-card-hover p-6"
            >
              <div className="border-b border-berry-100 pb-4">
                <h3 className="font-display text-xl font-bold text-plum-950">
                  {group.label}
                </h3>
                <p className="mt-1 text-xs text-plum-600">{group.tagline}</p>
              </div>

              <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
                {group.items.map((skill) => (
                  <div
                    key={skill.name}
                    className="hover-pill group flex items-center justify-between gap-3 rounded-2xl border border-berry-100/90 bg-porcelain-100/75 px-4 py-3"
                  >
                    <div>
                      <p className="text-sm font-semibold text-plum-950 group-hover:text-berry-800">
                        {skill.name}
                      </p>
                      <p className="text-[11px] text-plum-600">{skill.level}</p>
                    </div>
                    <span className="h-2 w-2 rounded-full bg-berry-400 transition-transform group-hover:scale-125 group-hover:bg-berry-600" />
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

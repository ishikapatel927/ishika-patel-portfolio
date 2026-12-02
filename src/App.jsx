import React, { useState } from 'react';
import BackgroundAura from './components/BackgroundAura';
import CustomCursor from './components/CustomCursor';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import AboutBento from './components/AboutBento';
import Education from './components/Education';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Certifications from './components/Certifications';
import Contact from './components/Contact';
import Footer from './components/Footer';
import ResumeModal from './components/ResumeModal';

export default function App() {
  const [resumeModalOpen, setResumeModalOpen] = useState(false);

  return (
    <div className="relative min-h-screen text-plum-900">
      <CustomCursor />
      <BackgroundAura />
      <Navbar onOpenResume={() => setResumeModalOpen(true)} />

      <main>
        <Hero onOpenResume={() => setResumeModalOpen(true)} />
        <AboutBento />
        <Education />
        <Skills />
        <Projects />
        <Certifications />
        <Contact />
      </main>

      <Footer />

      <ResumeModal
        isOpen={resumeModalOpen}
        onClose={() => setResumeModalOpen(false)}
      />
    </div>
  );
}

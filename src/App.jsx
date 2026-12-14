import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Check, Copy } from 'lucide-react';
import { portfolioData } from './data/portfolioData';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import SkillsSection from './components/SkillsSection';
import ProjectsSection from './components/ProjectsSection';
import TimelineSection from './components/TimelineSection';
import ConnectSection from './components/ConnectSection';
import ProjectModal from './components/ProjectModal';
import Footer from './components/Footer';

export default function App() {
  const [activeSection, setActiveSection] = useState('home');
  const [selectedProject, setSelectedProject] = useState(null);
  const [toast, setToast] = useState('');

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) setActiveSection(entry.target.id);
      });
    }, { rootMargin: '-35% 0px -55% 0px' });

    portfolioData.navLinks.forEach(({ id }) => {
      const section = document.getElementById(id);
      if (section) observer.observe(section);
    });

    return () => observer.disconnect();
  }, []);

  const showToast = (message) => {
    setToast(message);
    window.setTimeout(() => setToast(''), 2600);
  };

  return (
    <div className="site-shell">
      <Navbar
        brand={portfolioData.profile.brand}
        navLinks={portfolioData.navLinks}
        activeSection={activeSection}
        onSelectSection={setActiveSection}
        resumeUrl={portfolioData.profile.resumePath}
      />

      <main>
        <Hero profile={portfolioData.profile} stats={portfolioData.heroStats} />
        <ProjectsSection
          projects={portfolioData.projects}
          gallery={portfolioData.ntpcGallery}
          deliverables={portfolioData.ntpcDeliverables}
          provenanceNote={portfolioData.dataProvenanceNote}
          onOpenModal={setSelectedProject}
        />
        <SkillsSection categories={portfolioData.skillsCategories} />
        <TimelineSection timeline={portfolioData.timeline} certifications={portfolioData.certifications} />
        <ConnectSection profile={portfolioData.profile} onNotify={showToast} />
      </main>

      <Footer
        brand={portfolioData.profile.brand}
        fullName={portfolioData.profile.fullName}
        socials={portfolioData.profile.socials}
      />

      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />

      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            role="status"
            className="toast-message"
          >
            {toast.startsWith('Email') ? <Copy size={16} /> : <Check size={16} />}
            <span>{toast}</span>
            <ArrowUpRight size={14} aria-hidden="true" />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

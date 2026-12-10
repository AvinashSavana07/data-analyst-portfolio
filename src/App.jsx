import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle2 } from 'lucide-react';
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

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(''), 3400);
  };

  useEffect(() => {
    const ids = portfolioData.navLinks.map((n) => n.id);
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: '-40% 0px -45% 0px' }
    );

    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const handleDownloadResume = async () => {
    const resumeUrl = portfolioData.profile.resumePath;
    try {
      const res = await fetch(resumeUrl, { method: 'HEAD' });
      const contentType = res.headers.get('content-type') || '';
      if (res.ok && contentType.includes('pdf')) {
        const a = document.createElement('a');
        a.href = resumeUrl;
        a.download = 'Avinash_Savana_Resume.pdf';
        document.body.appendChild(a);
        a.click();
        a.remove();
        showToast('Downloading Resume PDF...');
        return;
      }
    } catch {
      // Fallback to guiding message below
    }

    const connectEl = document.getElementById('connect');
    if (connectEl) connectEl.scrollIntoView({ behavior: 'smooth' });
    showToast('Drop your PDF at public/resume.pdf to enable 1-click download.');
  };

  return (
    <div className="min-h-screen bg-[#0A0F14] text-[#F3F6F8]">
      <Navbar
        brand={portfolioData.profile.brand}
        navLinks={portfolioData.navLinks}
        activeSection={activeSection}
        onSelectSection={setActiveSection}
        onDownloadResume={handleDownloadResume}
      />

      <main>
        <Hero
          profile={portfolioData.profile}
          highlight={portfolioData.heroHighlight}
          orbitalTechStack={portfolioData.orbitalTechStack}
          onInspectProject={() => setSelectedProject(portfolioData.projects[0])}
        />

        <SkillsSection categories={portfolioData.skillsCategories} />

        <ProjectsSection
          projects={portfolioData.projects}
          onOpenModal={setSelectedProject}
        />

        <TimelineSection
          timeline={portfolioData.timeline}
          certifications={portfolioData.certifications}
        />

        <ConnectSection profile={portfolioData.profile} onNotify={showToast} />
      </main>

      <Footer
        brand={portfolioData.profile.brand}
        fullName={portfolioData.profile.fullName}
        socials={portfolioData.profile.socials}
      />

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />

      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 14 }}
            role="status"
            className="fixed bottom-6 right-6 z-50 inline-flex items-center gap-2.5 px-5 py-3 rounded-full glass-surface border-[#6BA4BF]/40 text-xs sm:text-sm font-medium text-[#F3F6F8] shadow-2xl"
          >
            <CheckCircle2 className="w-4 h-4 text-[#6BA4BF]" />
            <span>{toast}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

import React, { useState } from 'react';
import { FileDown, Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Navbar({
  brand,
  navLinks,
  activeSection,
  onSelectSection,
  resumeUrl,
  onDownloadResume,
}) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLinkClick = (id) => {
    onSelectSection(id);
    setMobileOpen(false);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 px-4 sm:px-6 lg:px-8 pt-4 pb-3 transition-colors duration-300 ${
        activeSection !== 'home'
          ? 'bg-gradient-to-b from-[#080F16]/90 via-[#080F16]/60 to-transparent backdrop-blur-[3px]'
          : ''
      }`}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
        {/* Playful Rounded Lowercase Logo with Glowing Period Dot */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleLinkClick('home');
          }}
          className="font-display text-2xl sm:text-[1.7rem] font-black tracking-tight text-[#F1F5F9] select-none flex items-baseline"
        >
          <span>{brand}</span>
          <span className="text-[#5693AF] drop-shadow-[0_0_12px_rgba(86,147,175,0.85)]">.</span>
        </a>

        {/* Translucent Pill Glassmorphic Bar */}
        <nav
          aria-label="Primary Navigation"
          className="hidden md:flex items-center gap-1 px-2.5 py-1.5 rounded-full glass-surface"
        >
          {navLinks.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(link.id);
                }}
                className={`relative px-4 py-1.5 text-sm font-semibold rounded-full transition-colors duration-200 ${
                  isActive
                    ? 'text-[#5693AF] drop-shadow-[0_0_10px_rgba(86,147,175,0.5)]'
                    : 'text-[#94A7B5] hover:text-[#F1F5F9]'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="nav-active-pill"
                    transition={{ type: 'spring', stiffness: 360, damping: 28 }}
                    className="absolute inset-0 rounded-full bg-[#5693AF]/15 border border-[#5693AF]/35 shadow-[0_0_18px_rgba(86,147,175,0.25)] -z-10"
                  />
                )}
                {link.label}
              </a>
            );
          })}
        </nav>

        {/* Rounded 3D-Styled Resume Pill Button */}
        <div className="flex items-center gap-3">
          <motion.a
            whileHover={{ scale: 1.04, y: -1 }}
            whileTap={{ scale: 0.96 }}
            transition={{ type: 'spring', stiffness: 400, damping: 22 }}
            href={resumeUrl}
            download="Avinash_Savana_Resume.pdf"
            onClick={onDownloadResume}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs sm:text-sm font-semibold text-[#F1F5F9] pixar-pill-outline-3d hover:border-[#5693AF]/60 hover:text-[#5693AF] transition-colors backdrop-blur-md"
          >
            <FileDown className="w-4 h-4 text-[#5693AF]" />
            <span>Download Resume</span>
          </motion.a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle navigation menu"
            className="md:hidden w-10 h-10 rounded-full glass-surface flex items-center justify-center text-[#F1F5F9]"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="md:hidden max-w-7xl mx-auto mt-3 p-3 rounded-3xl glass-surface flex flex-col gap-1"
          >
            {navLinks.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick(link.id);
                  }}
                  className={`px-4 py-2.5 rounded-2xl text-sm font-semibold transition-colors ${
                    isActive
                      ? 'bg-[#5693AF]/15 text-[#5693AF]'
                      : 'text-[#94A7B5] hover:text-[#F1F5F9] hover:bg-white/[0.04]'
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

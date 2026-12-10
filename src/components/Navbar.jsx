import React, { useState } from 'react';
import { Download, Menu, X } from 'lucide-react';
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
          ? 'bg-gradient-to-b from-[#091016]/90 via-[#091016]/60 to-transparent backdrop-blur-[2px]'
          : ''
      }`}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
        {/* Left: Lowercase Bold Brand Logo */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleLinkClick('home');
          }}
          className="text-xl sm:text-2xl font-extrabold tracking-tight text-[#F1F5F9] select-none"
        >
          {brand}
          <span className="text-[#5895B0]">.</span>
        </a>

        {/* Center: Pill-Shaped Dark Glassmorphic Container */}
        <nav
          aria-label="Primary Navigation"
          className="hidden md:flex items-center gap-1 px-2.5 py-1.5 rounded-full glass-surface shadow-lg shadow-black/35"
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
                className={`relative px-4 py-1.5 text-sm font-medium rounded-full transition-colors duration-200 ${
                  isActive
                    ? 'text-[#5895B0]'
                    : 'text-[#94A7B5] hover:text-[#F1F5F9]'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="nav-active-pill"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    className="absolute inset-0 rounded-full bg-[#5895B0]/12 border border-[#5895B0]/30 -z-10"
                  />
                )}
                {link.label}
              </a>
            );
          })}
        </nav>

        {/* Right: Pill-Shaped Outline Resume Download Link + Mobile Toggle */}
        <div className="flex items-center gap-3">
          <a
            href={resumeUrl}
            download="Avinash_Savana_Resume.pdf"
            onClick={onDownloadResume}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs sm:text-sm font-semibold text-[#F1F5F9] border border-white/15 bg-white/[0.03] hover:bg-white/[0.08] hover:border-[#5895B0]/60 hover:text-[#5895B0] transition-all duration-200 backdrop-blur-md"
          >
            <Download className="w-4 h-4 text-[#5895B0]" />
            <span>Download Resume</span>
          </a>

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
            className="md:hidden max-w-7xl mx-auto mt-3 p-3 rounded-2xl glass-surface flex flex-col gap-1"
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
                  className={`px-4 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-[#5895B0]/15 text-[#5895B0]'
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

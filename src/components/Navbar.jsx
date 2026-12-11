import React, { useState } from 'react';
import { ArrowDownToLine, Menu, X } from 'lucide-react';

export default function Navbar({ brand, navLinks, activeSection, onSelectSection, resumeUrl }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleClick = (id) => {
    onSelectSection(id);
    setMobileOpen(false);
  };

  return (
    <header className="site-header">
      <div className="container nav-inner">
        <a className="brand-mark" href="#home" onClick={() => handleClick('home')} aria-label="Avinash, home">
          {brand}<span>.</span>
        </a>
        <nav className="desktop-nav" aria-label="Main navigation">
          {navLinks.map((link) => (
            <a key={link.id} href={`#${link.id}`} className={activeSection === link.id ? 'nav-link is-active' : 'nav-link'} onClick={() => handleClick(link.id)}>
              {link.label}
            </a>
          ))}
        </nav>
        <div className="nav-actions">
          <a className="resume-link" href={resumeUrl} download="Avinash_Savana_Resume.pdf"><ArrowDownToLine size={15} /> Resume</a>
          <button className="menu-toggle" type="button" aria-expanded={mobileOpen} aria-label={mobileOpen ? 'Close navigation' : 'Open navigation'} onClick={() => setMobileOpen((open) => !open)}>
            {mobileOpen ? <X size={21} /> : <Menu size={21} />}
          </button>
        </div>
      </div>
      {mobileOpen && (
        <nav className="mobile-nav container" aria-label="Mobile navigation">
          {navLinks.map((link) => (
            <a key={link.id} href={`#${link.id}`} className={activeSection === link.id ? 'mobile-nav-link is-active' : 'mobile-nav-link'} onClick={() => handleClick(link.id)}>
              {link.label}<span>↗</span>
            </a>
          ))}
          <a href={resumeUrl} download="Avinash_Savana_Resume.pdf" className="mobile-resume">Download resume <ArrowDownToLine size={15} /></a>
        </nav>
      )}
    </header>
  );
}

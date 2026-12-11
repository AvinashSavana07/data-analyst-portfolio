import React from 'react';
import { ArrowUp } from 'lucide-react';

export default function Footer({ brand, fullName, socials }) {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <div className="footer-brand"><strong>{brand}<span>.</span></strong><span>© {new Date().getFullYear()} {fullName}</span></div>
        <span className="footer-note">Built with curiosity and care.</span>
        <div className="footer-end"><a href={socials.github} target="_blank" rel="noreferrer">GitHub</a><a href={socials.linkedin} target="_blank" rel="noreferrer">LinkedIn</a><a className="back-top" href="#home">Back to top <ArrowUp size={14} /></a></div>
      </div>
    </footer>
  );
}

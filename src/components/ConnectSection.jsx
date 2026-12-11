import React, { useState } from 'react';
import { ArrowUpRight, Check, Copy, Github, Linkedin, Mail, MapPin } from 'lucide-react';

export default function ConnectSection({ profile, onNotify }) {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      onNotify('Email copied to clipboard');
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      onNotify(`Email: ${profile.email}`);
    }
  };

  return (
    <section id="connect" className="contact-section">
      <div className="container contact-panel">
        <div className="contact-copy">
          <p className="eyebrow">Have a question or a role in mind?</p>
          <h2>Let’s make the<br />next decision <span>clear.</span></h2>
          <a className="button button-light" href={`mailto:${profile.email}?subject=Hello%20Avinash`}>Get in touch <ArrowUpRight size={16} /></a>
        </div>
        <div className="contact-details">
          <span className="contact-label">REACH ME DIRECTLY</span>
          <div className="email-card">
            <a href={`mailto:${profile.email}`}><Mail size={17} />{profile.email}</a>
            <button type="button" onClick={copyEmail} aria-label="Copy email address">{copied ? <Check size={17} /> : <Copy size={17} />}</button>
          </div>
          <div className="contact-location"><MapPin size={15} />{profile.location}</div>
          <div className="social-links">
            <a href={profile.socials.github} target="_blank" rel="noreferrer"><Github size={16} /> GitHub <ArrowUpRight size={13} /></a>
            <a href={profile.socials.linkedin} target="_blank" rel="noreferrer"><Linkedin size={16} /> LinkedIn <ArrowUpRight size={13} /></a>
          </div>
        </div>
      </div>
    </section>
  );
}

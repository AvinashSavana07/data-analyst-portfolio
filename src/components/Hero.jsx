import React from 'react';
import { ArrowDown, ArrowUpRight, MapPin } from 'lucide-react';

export default function Hero({ profile }) {
  return (
    <section id="home" className="hero-section">
      <div className="container hero-layout">
        <div className="hero-copy">
          <p className="eyebrow"><span className="status-dot" /> Data analyst · Tirupati, India</p>
          <h1>Turning data<br />into <span className="headline-mark">decisions.</span></h1>
          <p className="hero-description">{profile.subtitle}</p>
          <div className="hero-meta">
            <span><MapPin size={15} /> {profile.location}</span>
            <span className="meta-divider" aria-hidden="true" />
            <span>Open to entry-level roles</span>
          </div>
          <div className="hero-actions">
            <a className="button button-primary" href="#projects">Explore my work <ArrowDown size={16} /></a>
            <a className="button button-quiet" href={profile.socials.github} target="_blank" rel="noreferrer">GitHub <ArrowUpRight size={16} /></a>
          </div>
        </div>

        <div className="hero-visual">
          <div className="visual-topline"><span>ANALYTICS / 01</span><span>PORTFOLIO · 2026</span></div>
          <div className="visual-orbit orbit-one" aria-hidden="true" />
          <div className="visual-orbit orbit-two" aria-hidden="true" />
          <div className="visual-grid" aria-hidden="true" />
          <div className="visual-chart" aria-hidden="true">
            <span className="chart-caption">FROM RAW DATA</span>
            <div className="chart-bars"><i /><i /><i /><i /><i /><i /><i /></div>
            <span className="chart-caption">TO CLEAR SIGNAL</span>
          </div>
          <img src={profile.avatarPath} alt={`${profile.firstName}, data analyst`} className="hero-portrait" />
          <div className="portrait-tag"><span className="tag-index">01</span><span>{profile.firstName} Savana<br /><small>DATA ANALYST</small></span></div>
          <span className="visual-note">Make the numbers<br />mean something.</span>
        </div>
      </div>

      <div className="container proof-strip" aria-label="NTPC project at a glance">
        <div className="proof-intro"><span>FEATURED CASE STUDY</span><strong>NTPC analytics</strong></div>
        <div className="proof-stat"><strong>11</strong><span>fiscal years</span></div>
        <div className="proof-stat"><strong>9</strong><span>database tables</span></div>
        <div className="proof-stat"><strong>27</strong><span>SQL queries</span></div>
        <div className="proof-stat"><strong>28</strong><span>DAX measures</span></div>
        <a href="#projects" className="proof-link" aria-label="Jump to featured project"><ArrowUpRight size={20} /></a>
      </div>
    </section>
  );
}

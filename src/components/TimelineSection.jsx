import React from 'react';
import { ArrowUpRight, Award, GraduationCap, MapPin } from 'lucide-react';

export default function TimelineSection({ timeline, certifications }) {
  const education = timeline[0];
  const currentScore = education.tags.find((tag) => tag.startsWith('CGPA:'))?.replace('CGPA: ', '') || '—';

  return (
    <section id="education" className="section about-section">
      <div className="container">
        <div className="section-heading heading-row">
          <div>
            <p className="eyebrow section-eyebrow">A little context <span>— 03 / 03</span></p>
            <h2>Learning by<br /><span className="headline-mark">doing.</span></h2>
          </div>
          <p className="section-summary">Grounded in data science, sharpened through hands-on analytics projects.</p>
        </div>

        <div className="about-grid">
          <article className="education-card">
            <div className="education-icon"><GraduationCap size={22} /></div>
            <p className="eyebrow">Education · {education.period}</p>
            <h3>{education.role}</h3>
            <p className="education-school">{education.organization}</p>
            <p className="education-location"><MapPin size={15} />{education.location}</p>
            <div className="education-score"><span>Current CGPA</span><strong>{currentScore}</strong></div>
            <ul>{education.highlights.map((item) => <li key={item}>{item}</li>)}</ul>
            <div className="project-stack">{education.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
          </article>

          <div className="certification-panel">
            <div className="cert-heading"><div><Award size={18} /><h3>Recent learning</h3></div><span>LinkedIn Learning</span></div>
            <p className="cert-intro">Short courses completed in September 2026.</p>
            <div className="cert-list">
              {certifications.map((cert) => (
                <div className="cert-row" key={cert.name}>
                  <span className="cert-track">{cert.track}</span>
                  <strong>{cert.name}</strong>
                  <span className="cert-date">{cert.date}</span>
                </div>
              ))}
            </div>
            <a href="#connect" className="text-link cert-link">Talk about analytics <ArrowUpRight size={15} /></a>
          </div>
        </div>
      </div>
    </section>
  );
}

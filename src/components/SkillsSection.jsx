import React from 'react';
import { SKILL_CATEGORIES } from '../data/portfolioData';

export default function SkillsSection({ onSpotlightMove }) {
  return (
    <section id="skills" className="section-pad" style={{ paddingTop: '20px' }}>
      <div className="container">
        <div className="section-head reveal">
          <div style={{ flex: 1, minWidth: '240px' }}>
            <span className="eyebrow">TECHNICAL ARSENAL</span>
            <span className="heading-mask">
              <h2 className="section-title">SKILLS</h2>
            </span>
            <div className="section-hairline" />
          </div>
          <p className="section-sub">
            Core engineering skills spanning Spring Boot &amp; Laravel backend APIs, Flutter mobile development, and database systems.
          </p>
        </div>

        <div className="skills-grid">
          {SKILL_CATEGORIES.map((cat) => (
            <div
              key={cat.code}
              className="ed-card bracket-box spotlight-card skill-card reveal"
              onPointerMove={onSpotlightMove}
            >
              <div className="bento-label" style={{ marginBottom: '5px' }}>{cat.code}</div>
              <div className="skill-card-title">{cat.title}</div>
              <p className="skill-card-desc">{cat.desc}</p>
              <div className="skill-tags">
                {cat.tags.map((tag) => (
                  <span key={tag} className="skill-chip">{tag}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

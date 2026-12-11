import React from 'react';
import { ABOUT_CARDS } from '../data/portfolioData';

export default function AboutSection({ onSpotlightMove }) {
  return (
    <section id="about" className="about-section section-pad">
      <div className="container">
        <div className="about-grid">
          <div className="reveal">
            <span className="eyebrow">WHO I AM</span>
            <span className="heading-mask">
              <h2 className="section-title" style={{ color: '#F8FAFC' }}>ABOUT</h2>
            </span>
            <div className="section-hairline" />
            <p className="about-bio">
              I am currently working as a Backend Developer at{' '}
              <a
                href="https://www.lurnlurn.com/"
                target="_blank"
                rel="noopener noreferrer"
                style={{ color: '#F59E0B', fontWeight: 600, textDecoration: 'underline', textUnderlineOffset: '3px' }}
              >
                LurnLurn.com
              </a>{' '}
              while pursuing Year 2 in Information Technology Engineering (ITE) at the Royal University of Phnom Penh (RUPP). I specialize in Backend Development with Spring Boot and Laravel alongside cross-platform Flutter Mobile Apps,focusing on clean API architecture, reliable databases, and smooth user experiences.
            </p>
          </div>

          <div className="about-cards reveal">
            {ABOUT_CARDS.map((card) => (
              <div
                key={card.label}
                className="about-card bracket-box spotlight-card"
                onPointerMove={onSpotlightMove}
              >
                <div className="about-card-label">{card.label}</div>
                <div className="about-card-val">{card.val}</div>
                <div className="about-card-sub">{card.sub}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

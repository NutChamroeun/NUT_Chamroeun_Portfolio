import React from 'react';
import { MARQUEE_ITEMS, MARQUEE_STACK_PILLS } from '../data/portfolioData';

export default function KineticMarquee() {
  const renderHeadlineGroup = (keyPrefix) => (
    <div className="ribbon-group" key={keyPrefix}>
      {MARQUEE_ITEMS.map((item, idx) => (
        <React.Fragment key={`${keyPrefix}-${idx}`}>
          <span className="ribbon-item">
            <span className="ribbon-index">{String(idx + 1).padStart(2, '0')}</span>
            <span className={`ribbon-word${idx % 2 === 1 ? ' is-outline' : ''}`}>
              {item}
            </span>
          </span>
          <svg
            className="ribbon-spark"
            width="14"
            height="14"
            viewBox="0 0 14 14"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M7 0.5L8.4 5.6L13.5 7L8.4 8.4L7 13.5L5.6 8.4L0.5 7L5.6 5.6L7 0.5Z"
              fill="currentColor"
            />
          </svg>
        </React.Fragment>
      ))}
    </div>
  );

  const renderPillGroup = (keyPrefix) => (
    <div className="ribbon-pill-group" key={keyPrefix}>
      {MARQUEE_STACK_PILLS.map((pill, idx) => (
        <span className="ribbon-chip" key={`${keyPrefix}-${idx}`}>
          <span className="ribbon-chip-dot" aria-hidden="true" />
          <span>{pill}</span>
        </span>
      ))}
    </div>
  );

  return (
    <div className="editorial-ribbon" aria-hidden="true">
      <div className="ribbon-accent-rule" />

      <div className="ribbon-row ribbon-row-primary">
        <div className="ribbon-track ribbon-track-primary">
          {renderHeadlineGroup('h1')}
          {renderHeadlineGroup('h2')}
        </div>
      </div>

      <div className="ribbon-divider" />

      <div className="ribbon-row ribbon-row-secondary">
        <div className="ribbon-track ribbon-track-reverse">
          {renderPillGroup('p1')}
          {renderPillGroup('p2')}
        </div>
      </div>
    </div>
  );
}

import React, { useEffect, useState } from 'react';
import {
  BATCH_COHORTS,
  COHORT_URGENCY_LABEL,
  type CountdownTime,
  DATA_PROGRAMS_BATCH_TARGET,
  FDE_BATCH_TARGET,
  calculateCountdownTime,
} from '../data/batchSchedule';
import './BatchCountdownSection.css';

export interface BatchCountdownSectionProps {
  variant?: 'home' | 'landing';
}

export const BatchCountdownSection: React.FC<BatchCountdownSectionProps> = ({
  variant = 'home',
}) => {
  const [timers, setTimers] = useState<Record<'data-programs' | 'fde', CountdownTime>>(() => ({
    'data-programs': calculateCountdownTime(DATA_PROGRAMS_BATCH_TARGET),
    fde: calculateCountdownTime(FDE_BATCH_TARGET),
  }));

  useEffect(() => {
    const updateTimers = () => {
      setTimers({
        'data-programs': calculateCountdownTime(DATA_PROGRAMS_BATCH_TARGET),
        fde: calculateCountdownTime(FDE_BATCH_TARGET),
      });
    };

    updateTimers();
    const interval = window.setInterval(updateTimers, 1000);
    return () => window.clearInterval(interval);
  }, []);

  const renderCalendarIcon = () => (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
      <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
      <line x1="16" y1="2" x2="16" y2="6" />
      <line x1="8" y1="2" x2="8" y2="6" />
      <line x1="3" y1="10" x2="21" y2="10" />
    </svg>
  );

  return (
    <section
      className={`home-batch-countdown-section ${variant === 'landing' ? 'is-landing' : ''}`}
      aria-label="Upcoming Flagship Cohort Countdowns"
    >
      <div className="home-batch-countdown-overlay" aria-hidden="true" />
      <div className="home-batch-countdown-inner">
        <div className="home-bc-urgency-badge">
          <span className="home-bc-pulse-dot" aria-hidden="true" />
          <span>{COHORT_URGENCY_LABEL}</span>
        </div>

        <div className="home-bc-dual-grid">
          {BATCH_COHORTS.map((cohort) => {
            const timeLeft = timers[cohort.id];
            return (
              <div className="home-bc-card" key={cohort.id}>
                <div className="home-bc-card-header">
                  <div className="home-bc-tags">
                    {cohort.tags.map((tag) => (
                      <span
                        key={tag.label}
                        className={`home-bc-tag home-bc-tag-${tag.tone}`}
                      >
                        {tag.label}
                      </span>
                    ))}
                  </div>
                  <div className="home-bc-date-badge">
                    {renderCalendarIcon()}
                    <span>{cohort.startDateLabel}</span>
                  </div>
                </div>
                <h2 className="home-bc-title">{cohort.title}</h2>
                <div className="home-bc-subtitle">{cohort.subtitle}</div>

                <div className="home-bc-timer-grid">
                  <div className="home-bc-timer-box">
                    <div className="home-bc-timer-number">
                      {String(timeLeft.days).padStart(2, '0')}
                    </div>
                    <div className="home-bc-timer-unit">Days</div>
                  </div>
                  <div className="home-bc-timer-box">
                    <div className="home-bc-timer-number">
                      {String(timeLeft.hours).padStart(2, '0')}
                    </div>
                    <div className="home-bc-timer-unit">Hours</div>
                  </div>
                  <div className="home-bc-timer-box">
                    <div className="home-bc-timer-number">
                      {String(timeLeft.minutes).padStart(2, '0')}
                    </div>
                    <div className="home-bc-timer-unit">Mins</div>
                  </div>
                  <div className="home-bc-timer-box">
                    <div className="home-bc-timer-number">
                      {String(timeLeft.seconds).padStart(2, '0')}
                    </div>
                    <div className="home-bc-timer-unit">Secs</div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

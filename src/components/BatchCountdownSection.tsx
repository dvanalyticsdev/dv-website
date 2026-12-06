import React, { useEffect, useState } from 'react';
import {
  BATCH_COHORTS,
  COHORT_URGENCY_LABEL,
  DATA_PROGRAM_OPTIONS,
  type CountdownTime,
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
  const [selectedDataProgram, setSelectedDataProgram] = useState<'apids' | 'apida'>('apids');

  const activeDataProgram = DATA_PROGRAM_OPTIONS[selectedDataProgram];
  const activeDataTarget = new Date(activeDataProgram.startDateIso).getTime();

  const [timers, setTimers] = useState<Record<'data-programs' | 'fde', CountdownTime>>(() => ({
    'data-programs': calculateCountdownTime(activeDataTarget),
    fde: calculateCountdownTime(FDE_BATCH_TARGET),
  }));

  useEffect(() => {
    const updateTimers = () => {
      setTimers({
        'data-programs': calculateCountdownTime(activeDataTarget),
        fde: calculateCountdownTime(FDE_BATCH_TARGET),
      });
    };

    updateTimers();
    const interval = window.setInterval(updateTimers, 1000);
    return () => window.clearInterval(interval);
  }, [activeDataTarget]);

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
            const isDataProgramsCard = cohort.id === 'data-programs';
            const cardTitle = isDataProgramsCard ? activeDataProgram.title : cohort.title;
            const cardSubtitle = isDataProgramsCard ? activeDataProgram.subtitle : cohort.subtitle;
            const cardDateLabel = isDataProgramsCard ? activeDataProgram.startDateLabel : cohort.startDateLabel;

            return (
              <div className="home-bc-card" key={cohort.id}>
                <div className="home-bc-card-header">
                  <div className="home-bc-tags" role={isDataProgramsCard ? 'tablist' : undefined} aria-label={isDataProgramsCard ? 'Select Data Program' : undefined}>
                    {isDataProgramsCard ? (
                      (['apids', 'apida'] as const).map((programKey) => {
                        const option = DATA_PROGRAM_OPTIONS[programKey];
                        const isActive = selectedDataProgram === programKey;
                        return (
                          <button
                            key={option.id}
                            type="button"
                            role="tab"
                            aria-selected={isActive}
                            onClick={() => setSelectedDataProgram(programKey)}
                            className={`home-bc-tag home-bc-tag-btn home-bc-tag-${option.tone} ${isActive ? 'is-active' : 'is-inactive'}`}
                          >
                            {option.label}
                          </button>
                        );
                      })
                    ) : (
                      cohort.tags.map((tag) => (
                        <span
                          key={tag.label}
                          className={`home-bc-tag home-bc-tag-${tag.tone}`}
                        >
                          {tag.label}
                        </span>
                      ))
                    )}
                  </div>
                  <div className="home-bc-date-badge">
                    {renderCalendarIcon()}
                    <span>{cardDateLabel}</span>
                  </div>
                </div>
                <h2 className="home-bc-title">{cardTitle}</h2>
                <div className="home-bc-subtitle">{cardSubtitle}</div>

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

        <div className="home-bc-counsellor-cta-wrap">
          <a
            href="tel:+918095881188"
            className="home-bc-counsellor-cta"
            aria-label="Talk to Our Counsellor at +91 8095 881 188"
          >
            <span className="home-bc-counsellor-label">
              <svg
                className="home-bc-counsellor-phone-icon"
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
              </svg>
              <span>Talk to Our Counsellor</span>
            </span>
            <span className="home-bc-counsellor-sep" aria-hidden="true">|</span>
            <span className="home-bc-counsellor-number">+91 8095 881 188</span>
          </a>
        </div>
      </div>
    </section>
  );
};

import React from 'react';
import './StudentBenefitsAndGlance.css';

interface GlanceHighlightCard {
  headline: string;
  isTextHeadline?: boolean;
  label: string;
  subtext: string;
  tone: 'blue' | 'pink';
  illustration: React.ReactNode;
}

const GLANCE_HIGHLIGHTS: GlanceHighlightCard[] = [
  {
    headline: '16+',
    label: 'Years of Excellence',
    subtext: 'Training & Consulting',
    tone: 'blue',
    illustration: (
      <svg viewBox="0 0 88 76" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="10" y="48" width="12" height="22" rx="3" fill="#93c5fd" />
        <rect x="26" y="36" width="12" height="34" rx="3" fill="#60a5fa" />
        <rect x="42" y="24" width="12" height="46" rx="3" fill="#2563eb" />
        <path d="M12 36L32 22L48 28L72 10" stroke="#1d4ed8" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M62 10H72V20" stroke="#1d4ed8" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M55 40H77V49C77 55 72 59 66 59C60 59 55 55 55 49V40Z" fill="#f59e0b" stroke="#b45309" strokeWidth="2" />
        <path d="M66 59V66M59 66H73" stroke="#b45309" strokeWidth="2.5" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    headline: 'AI-Integrated Learning Platform',
    isTextHeadline: true,
    label: 'Best Data Science & AI',
    subtext: 'Training Excellence Across Industries',
    tone: 'pink',
    illustration: (
      <svg viewBox="0 0 88 76" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="16" y="14" width="56" height="38" rx="7" fill="#051f40" />
        <rect x="21" y="19" width="46" height="28" rx="4" fill="#1e3a8a" />
        <circle cx="44" cy="33" r="9" fill="#ef5323" fillOpacity="0.22" stroke="#fb923c" strokeWidth="2" />
        <circle cx="44" cy="33" r="3.5" fill="#fbbf24" />
        <path d="M44 20V24M44 42V46M31 33H35M53 33H57" stroke="#fbbf24" strokeWidth="2" strokeLinecap="round" />
        <path d="M10 56H78L72 64H16L10 56Z" fill="#cbd5e1" stroke="#64748b" strokeWidth="1.8" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    headline: '10,300+',
    label: 'Professionals Trained',
    subtext: 'Across industries',
    tone: 'blue',
    illustration: (
      <svg viewBox="0 0 88 76" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="24" cy="28" r="8" fill="#60a5fa" />
        <path d="M12 56C12 46 17 41 24 41C31 41 36 46 36 56" fill="#2563eb" />
        <circle cx="64" cy="28" r="8" fill="#60a5fa" />
        <path d="M52 56C52 46 57 41 64 41C71 41 76 46 76 56" fill="#2563eb" />
        <circle cx="44" cy="24" r="10" fill="#051f40" />
        <path d="M29 62C29 49 35 43 44 43C53 43 59 49 59 62" fill="#0d3266" />
        <path d="M33 15L44 10L55 15L44 20L33 15Z" fill="#ef5323" />
      </svg>
    ),
  },
  {
    headline: '300+',
    label: 'Training Batches',
    subtext: 'Industry-oriented learning',
    tone: 'pink',
    illustration: (
      <svg viewBox="0 0 88 76" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="14" y="16" width="54" height="48" rx="9" fill="#ffffff" stroke="#cbd5e1" strokeWidth="2" />
        <path d="M14 25C14 20 18 16 23 16H59C64 16 68 20 68 25V30H14V25Z" fill="#2563eb" />
        <rect x="24" y="10" width="5" height="11" rx="2.5" fill="#051f40" />
        <rect x="53" y="10" width="5" height="11" rx="2.5" fill="#051f40" />
        <rect x="23" y="38" width="9" height="7" rx="2" fill="#dbeafe" />
        <rect x="36" y="38" width="9" height="7" rx="2" fill="#dbeafe" />
        <rect x="49" y="38" width="9" height="7" rx="2" fill="#dbeafe" />
        <rect x="23" y="49" width="9" height="7" rx="2" fill="#dbeafe" />
        <rect x="36" y="49" width="9" height="7" rx="2" fill="#dbeafe" />
        <circle cx="64" cy="56" r="11" fill="#ef5323" />
        <path d="M59 56L62.5 59.5L69.5 52.5" stroke="#ffffff" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    headline: '95%+',
    label: 'Career Success Rate',
    subtext: 'Career transformation',
    tone: 'blue',
    illustration: (
      <svg viewBox="0 0 88 76" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="12" y="50" width="11" height="18" rx="3" fill="#a78bfa" />
        <rect x="27" y="40" width="11" height="28" rx="3" fill="#8b5cf6" />
        <rect x="42" y="28" width="11" height="40" rx="3" fill="#7c3aed" />
        <rect x="57" y="18" width="11" height="50" rx="3" fill="#5b21b6" />
        <path d="M12 40C28 36 44 26 68 10" stroke="#ef5323" strokeWidth="3.5" strokeLinecap="round" />
        <path d="M59 10H68V19" stroke="#ef5323" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    headline: '250+',
    label: 'Corporate Connections',
    subtext: 'Industry network',
    tone: 'pink',
    illustration: (
      <svg viewBox="0 0 88 76" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="12" y="22" width="24" height="44" rx="4" fill="#051f40" />
        <rect x="40" y="12" width="28" height="54" rx="4" fill="#1d4ed8" />
        <rect x="18" y="30" width="5" height="5" rx="1" fill="#93c5fd" />
        <rect x="26" y="30" width="5" height="5" rx="1" fill="#93c5fd" />
        <rect x="18" y="40" width="5" height="5" rx="1" fill="#93c5fd" />
        <rect x="26" y="40" width="5" height="5" rx="1" fill="#93c5fd" />
        <rect x="47" y="21" width="5" height="5" rx="1" fill="#ffffff" />
        <rect x="56" y="21" width="5" height="5" rx="1" fill="#ffffff" />
        <rect x="47" y="31" width="5" height="5" rx="1" fill="#ffffff" />
        <rect x="56" y="31" width="5" height="5" rx="1" fill="#ffffff" />
        <rect x="47" y="41" width="5" height="5" rx="1" fill="#ffffff" />
        <rect x="56" y="41" width="5" height="5" rx="1" fill="#ffffff" />
        <circle cx="67" cy="56" r="10" fill="#ef5323" />
        <path d="M62 56H72M67 51V61" stroke="#ffffff" strokeWidth="2.2" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    headline: 'India & Dubai',
    isTextHeadline: true,
    label: 'Global Presence',
    subtext: 'Online & classroom learning',
    tone: 'blue',
    illustration: (
      <svg viewBox="0 0 88 76" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="46" cy="40" r="24" fill="#dbeafe" stroke="#1d4ed8" strokeWidth="2.2" />
        <ellipse cx="46" cy="40" rx="11" ry="24" stroke="#1d4ed8" strokeWidth="2" />
        <path d="M22 40H70M26 28H66M26 52H66" stroke="#1d4ed8" strokeWidth="1.8" />
        <path d="M35 28C35 22 40 18 45 18C50 18 55 22 55 28C55 34 45 43 45 43C45 43 35 34 35 28Z" fill="#ef5323" />
        <circle cx="45" cy="27" r="3.5" fill="#ffffff" />
      </svg>
    ),
  },
  {
    headline: 'IIT & IIM',
    isTextHeadline: true,
    label: 'Expert Faculties',
    subtext: 'Experienced industry leaders',
    tone: 'pink',
    illustration: (
      <svg viewBox="0 0 88 76" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M44 12L74 26L44 40L14 26L44 12Z" fill="#051f40" />
        <path d="M26 32V48C26 54 34 59 44 59C54 59 62 54 62 48V32" fill="#1d4ed8" />
        <path d="M74 26V44" stroke="#ef5323" strokeWidth="3" strokeLinecap="round" />
        <circle cx="74" cy="47" r="4" fill="#f59e0b" />
        <circle cx="44" cy="46" r="6" fill="#fbbf24" />
      </svg>
    ),
  },
  {
    headline: '24/7',
    label: 'Advanced LMS',
    subtext: 'Flexible learning access',
    tone: 'blue',
    illustration: (
      <svg viewBox="0 0 88 76" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="16" y="16" width="56" height="36" rx="6" fill="#ffffff" stroke="#1d4ed8" strokeWidth="2.2" />
        <circle cx="44" cy="34" r="11" fill="#ef5323" />
        <polygon points="41,29 50,34 41,39" fill="#ffffff" />
        <path d="M10 56H78L73 63H15L10 56Z" fill="#051f40" />
      </svg>
    ),
  },
  {
    headline: '100%',
    label: 'Placement Assistance',
    subtext: 'Dedicated career support',
    tone: 'pink',
    illustration: (
      <svg viewBox="0 0 88 76" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="16" y="24" width="54" height="38" rx="8" fill="#051f40" />
        <path d="M33 24V19C33 16 35 14 38 14H48C51 14 53 16 53 19V24" stroke="#051f40" strokeWidth="3" />
        <path d="M16 38H70" stroke="#3b82f6" strokeWidth="2.2" />
        <rect x="38" y="34" width="10" height="8" rx="2" fill="#fbbf24" />
        <circle cx="66" cy="56" r="11" fill="#16a34a" />
        <path d="M61 56L64.5 59.5L71.5 52.5" stroke="#ffffff" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
];

export const StudentBenefitsAndGlance: React.FC = () => {
  return (
    <section className="dv-glance-section" aria-label="DV Analytics at a Glance">
      <div className="dv-glance-header">
        <h2 className="dv-glance-title">DV Analytics at a Glance</h2>
        <div className="dv-glance-title-accent" aria-hidden="true" />
        <p className="dv-glance-intro">
          DV Analytics is an industry-focused Data Science, Artificial Intelligence and AI Deployment Engineering training and consulting organisation, empowering professionals and graduates with advanced technology skills, real-world industry projects, expert mentorship and career transformation opportunities.
        </p>
      </div>

      <div className="dv-glance-grid">
        {GLANCE_HIGHLIGHTS.map((card) => (
          <article
            key={`${card.headline}-${card.label}`}
            className={`dv-glance-card tone-${card.tone}`}
          >
            <div className="dv-glance-card-copy">
              <div
                className={`dv-glance-card-headline ${card.isTextHeadline ? 'is-text-headline' : ''}`}
              >
                {card.headline}
              </div>
              <h3 className="dv-glance-card-label">{card.label}</h3>
              <div className="dv-glance-card-line" aria-hidden="true" />
              <p className="dv-glance-card-subtext">{card.subtext}</p>
            </div>

            <div className="dv-glance-card-visual" aria-hidden="true">
              {card.illustration}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};

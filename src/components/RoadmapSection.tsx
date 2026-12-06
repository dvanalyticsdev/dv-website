import React from 'react';
import './WhyDvAnalyticsSection.css';

interface WhyDvBenefit {
  number: string;
  title: string;
  description: string;
  tone: 'navy' | 'orange';
  icon: React.ReactNode;
}

const WHY_DV_BENEFITS: WhyDvBenefit[] = [
  {
    number: '1',
    title: 'Live Online/Offline Classes',
    description: 'Learn from Industry Experts with Real-world Experience',
    tone: 'navy',
    icon: (
      <svg viewBox="0 0 64 52" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="6" y="4" width="52" height="34" rx="5" fill="#EFF6FF" stroke="#051F40" strokeWidth="2.4" />
        <path d="M22 44H42M32 38V44" stroke="#051F40" strokeWidth="2.4" strokeLinecap="round" />
        <circle cx="21" cy="17" r="4.5" fill="#051F40" />
        <path d="M13 33C13 27.5 16.5 24 21 24C25.5 24 29 27.5 29 33" fill="#1D4ED8" />
        <rect x="34" y="13" width="18" height="14" rx="2.5" fill="#FFFFFF" stroke="#93C5FD" strokeWidth="1.6" />
        <path d="M37 23L41 19L44 21L49 16" stroke="#EF5323" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    number: '2',
    title: 'LMS Access',
    description: '24/7 Access to Recorded Sessions, Notes & Resources',
    tone: 'orange',
    icon: (
      <svg viewBox="0 0 64 52" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="10" y="10" width="44" height="28" rx="4.5" fill="#FFFFFF" stroke="#051F40" strokeWidth="2.4" />
        <path d="M4 42H60L56 46H8L4 42Z" fill="#051F40" />
        <text x="32" y="23" textAnchor="middle" fontSize="9.5" fontWeight="900" fill="#1D4ED8" fontFamily="Inter, sans-serif">LMS</text>
        <rect x="17" y="27" width="12" height="7" rx="1.8" fill="#EF5323" />
        <polygon points="21.5,28.8 25.5,30.5 21.5,32.2" fill="#FFFFFF" />
        <rect x="33" y="27" width="14" height="7" rx="1.8" fill="#DBEAFE" />
        <path d="M44 5L58 10L44 15L30 10L44 5Z" fill="#051F40" />
      </svg>
    ),
  },
  {
    number: '3',
    title: '1:1 Doubt Clearing & Assignment Support',
    description: 'Personalized Support to Clear Doubts & Excel',
    tone: 'navy',
    icon: (
      <svg viewBox="0 0 64 52" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="17" cy="20" r="5.5" fill="#1D4ED8" />
        <path d="M8 42C8 34 12 30 17 30C22 30 26 34 26 42" fill="#051F40" />
        <circle cx="47" cy="20" r="5.5" fill="#EF5323" />
        <path d="M38 42C38 34 42 30 47 30C52 30 56 34 56 42" fill="#FB923C" />
        <rect x="20" y="4" width="14" height="10" rx="3" fill="#051F40" />
        <path d="M23 8.5H31M23 11H28" stroke="#FFFFFF" strokeWidth="1.5" strokeLinecap="round" />
        <rect x="36" y="4" width="12" height="10" rx="3" fill="#EFF6FF" stroke="#93C5FD" strokeWidth="1.5" />
        <text x="42" y="12" textAnchor="middle" fontSize="8.5" fontWeight="800" fill="#051F40" fontFamily="Inter, sans-serif">?</text>
      </svg>
    ),
  },
  {
    number: '4',
    title: 'Hands-on Industry Projects',
    description: 'Work on Real-time Projects & Build Job-ready Skills',
    tone: 'orange',
    icon: (
      <svg viewBox="0 0 64 52" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="12" y="7" width="32" height="39" rx="5" fill="#FFFFFF" stroke="#051F40" strokeWidth="2.4" />
        <rect x="21" y="3" width="14" height="7" rx="2.5" fill="#051F40" />
        <path d="M18 18L20.5 20.5L24.5 16.5M28 19H38" stroke="#1D4ED8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M18 27L20.5 29.5L24.5 25.5M28 28H38" stroke="#1D4ED8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M18 36L20.5 38.5L24.5 34.5M28 37H35" stroke="#1D4ED8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="47" cy="36" r="9.5" fill="#EF5323" stroke="#FFFFFF" strokeWidth="2" />
        <circle cx="47" cy="36" r="3.5" fill="#FFFFFF" />
      </svg>
    ),
  },
  {
    number: '5',
    title: 'Resume Building',
    description: 'Create a Professional Resume that Gets You Noticed',
    tone: 'navy',
    icon: (
      <svg viewBox="0 0 64 52" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="13" y="5" width="32" height="42" rx="4.5" fill="#FFFFFF" stroke="#051F40" strokeWidth="2.2" />
        <text x="29" y="14" textAnchor="middle" fontSize="6.5" fontWeight="800" fill="#051F40" fontFamily="Inter, sans-serif">RESUME</text>
        <circle cx="22" cy="23" r="3.5" fill="#1D4ED8" />
        <path d="M17.5 31C17.5 28.5 19.5 27 22 27C24.5 27 26.5 28.5 26.5 31" fill="#1D4ED8" />
        <path d="M30 22H40M30 27H40M18 36H38M18 41H34" stroke="#94A3B8" strokeWidth="2" strokeLinecap="round" />
        <path d="M40 38L51 27L55 31L44 42L39 43L40 38Z" fill="#EF5323" stroke="#051F40" strokeWidth="1.6" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    number: '6',
    title: 'Industry Mentorship',
    description: 'Learn, Grow & Get Guidance from Industry Mentors',
    tone: 'orange',
    icon: (
      <svg viewBox="0 0 64 52" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="27" cy="16" r="8" fill="#FDBA74" stroke="#051F40" strokeWidth="2" />
        <path d="M13 45C13 35 19 30 27 30C35 30 41 35 41 45" fill="#051F40" />
        <path d="M27 30L24 38L27 42L30 38L27 30Z" fill="#EF5323" />
        <circle cx="46" cy="29" r="10" fill="#1D4ED8" stroke="#FFFFFF" strokeWidth="2" />
        <path d="M46 23L47.8 26.8L52 27.3L48.9 30.2L49.7 34.4L46 32.3L42.3 34.4L43.1 30.2L40 27.3L44.2 26.8L46 23Z" fill="#FFFFFF" />
      </svg>
    ),
  },
  {
    number: '7',
    title: 'Tests & Mock Interviews by Industry Experts',
    description: 'Regular Assessments & Mock Interviews to Boost Your Confidence',
    tone: 'navy',
    icon: (
      <svg viewBox="0 0 64 52" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="8" y="8" width="26" height="36" rx="4" fill="#FFFFFF" stroke="#051F40" strokeWidth="2.2" />
        <rect x="15" y="4" width="12" height="6" rx="2" fill="#051F40" />
        <path d="M13 18L15 20L18.5 16.5M21 19H29" stroke="#1D4ED8" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M13 26L15 28L18.5 24.5M21 27H29" stroke="#1D4ED8" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M13 34L15 36L18.5 32.5M21 35H29" stroke="#1D4ED8" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
        <rect x="38" y="10" width="16" height="11" rx="3" fill="#EF5323" />
        <path d="M42 15H50M42 18H47" stroke="#FFFFFF" strokeWidth="1.6" strokeLinecap="round" />
        <circle cx="48" cy="31" r="4.5" fill="#051F40" />
        <path d="M40 44C40 39 43.5 36.5 48 36.5C52.5 36.5 56 39 56 44" fill="#1D4ED8" />
      </svg>
    ),
  },
  {
    number: '8',
    title: '100% Placement Support',
    description: 'End-to-End Placement Support Till You Get Placed',
    tone: 'orange',
    icon: (
      <svg viewBox="0 0 64 52" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="17" cy="21" r="5" fill="#1D4ED8" />
        <path d="M9 39C9 33 12.5 30 17 30C21.5 30 25 33 25 39" fill="#1D4ED8" />
        <circle cx="43" cy="21" r="5" fill="#1D4ED8" />
        <path d="M35 39C35 33 38.5 30 43 30C47.5 30 51 33 51 39" fill="#1D4ED8" />
        <circle cx="30" cy="17" r="6.5" fill="#051F40" />
        <path d="M20 42C20 34 24.5 30 30 30C35.5 30 40 34 40 42" fill="#051F40" />
        <circle cx="51" cy="36" r="8.5" fill="#EF5323" stroke="#FFFFFF" strokeWidth="2" />
        <path d="M51 31.5L52.4 34.4L55.6 34.8L53.3 37L53.8 40.2L51 38.6L48.2 40.2L48.7 37L46.4 34.8L49.6 34.4L51 31.5Z" fill="#FFFFFF" />
      </svg>
    ),
  },
];

export const WhyDvBenefitsGrid: React.FC = () => (
  <div className="why-dv-grid">
    {WHY_DV_BENEFITS.map((item) => (
      <article
        key={item.number}
        className={`why-dv-card tone-${item.tone}`}
      >
        <span className="why-dv-badge">{item.number}</span>
        <div className="why-dv-icon" aria-hidden="true">
          {item.icon}
        </div>
        <h3 className="why-dv-card-title">{item.title}</h3>
        <p className="why-dv-card-desc">{item.description}</p>
      </article>
    ))}
  </div>
);

export const RoadmapSection: React.FC = () => {
  return (
    <section
      className="why-dv-section"
      id="why-dv-analytics"
      aria-label="Why DV Analytics?"
    >
      <div className="why-dv-header">
        <h2 className="why-dv-title">Why DV Analytics?</h2>
        <div className="why-dv-title-accent" aria-hidden="true" />
      </div>

      <WhyDvBenefitsGrid />
    </section>
  );
};

import React from 'react';
import './KeyHighlightsSection.css';

interface HighlightItem {
  title: string;
  subtitle: string;
  icon: React.ReactNode;
}

export const LEFT_HIGHLIGHTS: HighlightItem[] = [
  {
    title: 'Industry-Aligned Curriculum',
    subtitle: 'Acquire in-demand, future-ready AI skills',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M2 4h6a4 4 0 0 1 4 4v12a3 3 0 0 0-3-3H2z" />
        <path d="M22 4h-6a4 4 0 0 0-4 4v12a3 3 0 0 1 3-3h7z" />
      </svg>
    ),
  },
  {
    title: 'Industry Experts & IIT/IIM Faculty',
    subtitle: 'Learn from experienced professionals',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
        <path d="M6 12v5c3 3 9 3 12 0v-5" />
      </svg>
    ),
  },
  {
    title: 'End-to-End Data Science & AI Training',
    subtitle: 'Build, deploy and monitor enterprise AI solutions',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <polygon points="12 2 2 7 12 12 22 7 12 2" />
        <polyline points="2 12 12 17 22 12" />
        <polyline points="2 17 12 22 22 17" />
      </svg>
    ),
  },
  {
    title: 'Generative AI & Agentic AI',
    subtitle: 'Master advanced AI technologies',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9L12 3z" />
        <path d="M19 15l.9 2.1L22 18l-2.1.9L19 21l-.9-2.1L16 18l2.1-.9L19 15z" />
      </svg>
    ),
  },
  {
    title: 'Real-World Industry Projects',
    subtitle: 'Gain practical business experience',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
        <path d="m10 12-2 2 2 2" />
        <path d="m14 12 2 2-2 2" />
      </svg>
    ),
  },
  {
    title: 'Dedicated Personal Mentorship',
    subtitle: 'Receive personalized learning and career guidance',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
        <circle cx="8.5" cy="7" r="4" />
        <polyline points="17 11 19 13 23 9" />
      </svg>
    ),
  },
  {
    title: 'Live Classroom & Online Training',
    subtitle: 'Learn with flexibility and convenience',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="3" width="20" height="14" rx="2" />
        <line x1="8" y1="21" x2="16" y2="21" />
        <line x1="12" y1="17" x2="12" y2="21" />
        <polygon points="10 8 15 10.5 10 13 10 8" />
      </svg>
    ),
  },
];

export const RIGHT_HIGHLIGHTS: HighlightItem[] = [
  {
    title: '24/7 Advanced LMS Access',
    subtitle: 'Practice and learn at your own pace',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="4" width="16" height="11" rx="2" />
        <path d="M1 18h14" />
        <circle cx="18" cy="16" r="4" />
        <path d="M18 14.3V16l1.2.8" />
      </svg>
    ),
  },
  {
    title: 'DV Elite Skill Assessments',
    subtitle: 'Validate technical competency and interview readiness',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M9 5H7a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-2" />
        <rect x="9" y="3" width="6" height="4" rx="1" />
        <path d="m9 14 2 2 4-4" />
      </svg>
    ),
  },
  {
    title: 'Business Consulting & Domain Expertise',
    subtitle: 'Develop business problem-solving capabilities',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="22 7 13.5 15.5 8.5 10.5 2 17" />
        <polyline points="16 7 22 7 22 13" />
      </svg>
    ),
  },
  {
    title: 'Resume Building & Mock Interviews',
    subtitle: 'Strengthen your professional profile',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
        <polyline points="14 2 14 8 20 8" />
        <line x1="8" y1="13" x2="16" y2="13" />
        <line x1="8" y1="17" x2="13" y2="17" />
      </svg>
    ),
  },
  {
    title: 'Dedicated Placement Assistance',
    subtitle: 'Access relevant career opportunities',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="7" width="20" height="14" rx="2" />
        <path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2" />
        <path d="M2 13h20" />
      </svg>
    ),
  },
  {
    title: 'Corporate & Alumni Network',
    subtitle: 'Expand professional connections',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
        <path d="M16 3.13a4 4 0 0 1 0 7.75" />
      </svg>
    ),
  },
  {
    title: 'Continuous Learning Support',
    subtitle: 'Stay competitive with evolving technologies',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 12a9 9 0 1 1-2.64-6.36" />
        <polyline points="21 3 21 9 15 9" />
      </svg>
    ),
  },
];

export function StudentBenefitsDisclosure({ children }: { children: React.ReactNode }) {
  const [isExpanded, setIsExpanded] = React.useState(false);
  const panelId = React.useId();

  return (
    <>
      <button
        type="button"
        className="khb-toggle"
        aria-expanded={isExpanded}
        aria-controls={panelId}
        onClick={() => setIsExpanded(expanded => !expanded)}
      >
        Student Benefits
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="m6 9 6 6 6-6" />
        </svg>
      </button>
      <div id={panelId} className="khb-panel">
        {children}
      </div>
    </>
  );
}

export const KeyHighlightsSection: React.FC = () => {
  return (
    <section
      className="khb-section"
      id="key-highlights-benefits"
      data-section="key-highlights"
      aria-label="Key Highlights and Benefits"
    >
      <div className="khb-header">
        <h2 className="khb-title">Key Highlights &amp; Benefits</h2>
        <div className="khb-title-accent" aria-hidden="true" />
        <p className="khb-intro">
          Experience industry-leading Data Science &amp; AI Deployment Engineering training at DV Analytics with expert faculty, industry-aligned curriculum, real-world projects, personalised mentorship, advanced LMS access, and flexible learning. Master Machine Learning, Generative AI, Agentic AI, and enterprise deployment while benefiting from professional skill assessments, interview preparation, dedicated placement assistance, and career guidance.
        </p>
      </div>

      <StudentBenefitsDisclosure>
        <div className="khb-columns">
          <ul className="khb-list">
            {LEFT_HIGHLIGHTS.map((item) => (
              <li key={item.title} className="khb-item">
                <div className="khb-item-text">
                  <h3 className="khb-item-title">{item.title}</h3>
                  <p className="khb-item-subtitle">{item.subtitle}</p>
                </div>
                <div className="khb-item-icon" aria-hidden="true">
                  {item.icon}
                </div>
              </li>
            ))}
          </ul>

          <ul className="khb-list">
            {RIGHT_HIGHLIGHTS.map((item) => (
              <li key={item.title} className="khb-item">
                <div className="khb-item-text">
                  <h3 className="khb-item-title">{item.title}</h3>
                  <p className="khb-item-subtitle">{item.subtitle}</p>
                </div>
                <div className="khb-item-icon" aria-hidden="true">
                  {item.icon}
                </div>
              </li>
            ))}
          </ul>
        </div>
      </StudentBenefitsDisclosure>
    </section>
  );
};

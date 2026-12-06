import React, { useState } from 'react';
import { useScrollReveal } from '../hooks/useScrollReveal';
import './BenefitsContent.css';

interface BenefitItem {
  id: string;
  badge: string;
  title: string;
  description: string;
  icon: React.ReactNode;
}

const lmsBenefits: BenefitItem[] = [
  {
    id: 'lms-recordings',
    badge: '01',
    title: 'Recorded Classes & Study Materials',
    description: 'Revisit recorded training sessions, lecture videos, presentations and study materials anytime. Review important topics and strengthen your understanding at your own pace.',
    icon: (
      <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
        {/* Laptop */}
        <rect x="12" y="16" width="36" height="24" rx="2" fill="#0f172a" stroke="#0f172a" strokeWidth="1.8" />
        <rect x="15" y="19" width="30" height="18" fill="#1e293b" />
        <path d="M6 40h48a2 2 0 0 1 2 2v2H4v-2a2 2 0 0 1 2-2z" fill="#cbd5e1" stroke="#0f172a" strokeWidth="1.5" />
        {/* Red Play Button */}
        <circle cx="30" cy="28" r="6" fill="#ef4444" />
        <polygon points="28,25 34,28 28,31" fill="#ffffff" />
        {/* Video Timeline */}
        <rect x="18" y="33" width="24" height="2" rx="1" fill="#334155" />
        <rect x="18" y="33" width="14" height="2" rx="1" fill="#38bdf8" />
        {/* Potted Green Plant on Left */}
        <rect x="6" y="28" width="6" height="6" rx="1" fill="#f97316" />
        <path d="M9 28c-2-4 0-8 3-8s1 4-3 8z" fill="#10b981" />
        <path d="M9 28c2-4 0-8-3-8s-1 4 3 8z" fill="#34d399" />
        {/* Colorful Notes Stack */}
        <rect x="46" y="32" width="12" height="10" rx="1.5" fill="#fef08a" stroke="#0f172a" strokeWidth="1.2" />
        <line x1="49" y1="35" x2="55" y2="35" stroke="#0f172a" strokeWidth="1" />
        <line x1="49" y1="38" x2="53" y2="38" stroke="#0f172a" strokeWidth="1" />
      </svg>
    ),
  },
  {
    id: 'lms-assignments',
    badge: '02',
    title: 'Assignments & Expert Feedback',
    description: 'Access course-wise assignments, complete practical exercises and submit your work through the LMS. Receive feedback from trainers to identify areas for improvement and strengthen your technical skills.',
    icon: (
      <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
        {/* Assignments Clipboard */}
        <rect x="14" y="10" width="32" height="42" rx="3" fill="#ffffff" stroke="#0284c7" strokeWidth="2.2" />
        <rect x="23" y="7" width="14" height="6" rx="2" fill="#0f172a" />
        <text x="30" y="19" textAnchor="middle" fill="#0284c7" fontSize="4.2" fontWeight="900" fontFamily="sans-serif">ASSIGNMENTS</text>
        {/* Check items */}
        <path d="M19 25l2 2 4-4" stroke="#10b981" strokeWidth="1.8" strokeLinecap="round" />
        <line x1="28" y1="26" x2="40" y2="26" stroke="#64748b" strokeWidth="1.5" strokeLinecap="round" />
        <path d="M19 32l2 2 4-4" stroke="#10b981" strokeWidth="1.8" strokeLinecap="round" />
        <line x1="28" y1="33" x2="38" y2="33" stroke="#64748b" strokeWidth="1.5" strokeLinecap="round" />
        <path d="M19 39l2 2 4-4" stroke="#10b981" strokeWidth="1.8" strokeLinecap="round" />
        <line x1="28" y1="40" x2="36" y2="40" stroke="#64748b" strokeWidth="1.5" strokeLinecap="round" />
        {/* Download Button Circle */}
        <circle cx="44" cy="44" r="10" fill="#10b981" stroke="#ffffff" strokeWidth="2.5" />
        <path d="M44 38v8m-3-3l3 3 3-3" stroke="#ffffff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    id: 'lms-mcq',
    badge: '03',
    title: 'Online Tests & Assessments',
    description: 'Test your knowledge through MCQ-based assessments and practical exercises. Review your performance, identify learning gaps and improve your understanding of important concepts.',
    icon: (
      <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
        {/* Computer Screen */}
        <rect x="10" y="12" width="38" height="28" rx="3" fill="#ffffff" stroke="#0f172a" strokeWidth="2" />
        <rect x="12" y="14" width="34" height="24" fill="#f8fafc" />
        <path d="M25 40v6h8v-6" stroke="#0f172a" strokeWidth="2" />
        <rect x="20" y="46" width="18" height="3" rx="1.5" fill="#0f172a" />
        <rect x="14" y="16" width="18" height="4" rx="1" fill="#0284c7" />
        <text x="23" y="19" textAnchor="middle" fill="#ffffff" fontSize="3.5" fontWeight="bold">MCQ TEST</text>
        {/* Radio choices */}
        <circle cx="17" cy="24" r="2" fill="#e2e8f0" stroke="#64748b" strokeWidth="1" />
        <line x1="22" y1="24" x2="38" y2="24" stroke="#64748b" strokeWidth="1.5" strokeLinecap="round" />
        <circle cx="17" cy="29" r="2" fill="#10b981" stroke="#10b981" strokeWidth="1" />
        <line x1="22" y1="29" x2="35" y2="29" stroke="#0f172a" strokeWidth="1.8" strokeLinecap="round" />
        <circle cx="17" cy="34" r="2" fill="#e2e8f0" stroke="#64748b" strokeWidth="1" />
        <line x1="22" y1="34" x2="32" y2="34" stroke="#64748b" strokeWidth="1.5" strokeLinecap="round" />
        {/* Bright Orange Question Balloon */}
        <circle cx="46" cy="36" r="9" fill="#f97316" stroke="#ffffff" strokeWidth="2" />
        <text x="46" y="40.5" textAnchor="middle" fill="#ffffff" fontSize="12" fontWeight="900" fontFamily="sans-serif">?</text>
      </svg>
    ),
  },
  {
    id: 'lms-resume',
    badge: '04',
    title: 'Professional Resume Preparation',
    description: 'Complete your resume details through our LMS and get guidance on creating a professional resume that highlights your technical skills, project experience and learning achievements.',
    icon: (
      <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
        {/* Laptop */}
        <rect x="12" y="14" width="38" height="26" rx="2" fill="#0f172a" stroke="#0f172a" strokeWidth="1.8" />
        <rect x="15" y="17" width="32" height="20" fill="#ffffff" />
        <path d="M8 40h46a2 2 0 0 1 2 2v2H6v-2a2 2 0 0 1 2-2z" fill="#94a3b8" stroke="#0f172a" strokeWidth="1.5" />
        {/* Resume Layout on Screen */}
        <text x="24" y="23" fill="#2563eb" fontSize="4.5" fontWeight="900">RESUME</text>
        <circle cx="20" cy="30" r="3" fill="#fbcfe8" stroke="#0f172a" strokeWidth="1" />
        <line x1="26" y1="28" x2="42" y2="28" stroke="#0f172a" strokeWidth="1.5" strokeLinecap="round" />
        <line x1="26" y1="32" x2="38" y2="32" stroke="#64748b" strokeWidth="1.2" strokeLinecap="round" />
        {/* Purple Stylus Pen */}
        <g transform="rotate(-30 46 36)">
          <rect x="44" y="18" width="5" height="22" rx="1.5" fill="#8b5cf6" stroke="#0f172a" strokeWidth="1.2" />
          <path d="M44 40l2.5 5 2.5-5h-5z" fill="#fbbf24" stroke="#0f172a" strokeWidth="1" />
        </g>
      </svg>
    ),
  },
  {
    id: 'lms-interview-kit',
    badge: '05',
    title: 'Technical & HR Interview Preparation',
    description: 'Access interview preparation resources covering technical questions, behavioural interviews and project-related discussions. Build confidence and prepare for different stages of the recruitment process.',
    icon: (
      <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
        {/* Candidate at laptop */}
        <circle cx="22" cy="24" r="6" fill="#fed7aa" stroke="#0f172a" strokeWidth="1.5" />
        <path d="M12 48c0-6 4.5-10 10-10s10 4 10 10" fill="#0284c7" stroke="#0f172a" strokeWidth="1.5" />
        {/* Laptop */}
        <rect x="24" y="40" width="16" height="10" rx="1.5" fill="#0f172a" />
        <path d="M20 50h24v2H20z" fill="#94a3b8" />
        {/* Cyan Q&A Bubble "?" */}
        <circle cx="38" cy="18" r="7" fill="#06b6d4" stroke="#0f172a" strokeWidth="1.5" />
        <text x="38" y="22" textAnchor="middle" fill="#ffffff" fontSize="10" fontWeight="900">?</text>
        {/* Emerald Answer Bubble "!" */}
        <circle cx="50" cy="22" r="7" fill="#10b981" stroke="#0f172a" strokeWidth="1.5" />
        <text x="50" y="26" textAnchor="middle" fill="#ffffff" fontSize="10" fontWeight="900">!</text>
      </svg>
    ),
  },
  {
    id: 'lms-mentor-mock',
    badge: '06',
    title: 'Mock Interviews with Industry Mentors',
    description: 'Practise your interview skills through mock interview sessions with industry mentors. Receive constructive feedback and improve your technical knowledge, communication and presentation skills.',
    icon: (
      <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
        {/* Video Call Monitor */}
        <rect x="10" y="10" width="44" height="34" rx="3" fill="#0f172a" stroke="#0f172a" strokeWidth="2" />
        <rect x="13" y="13" width="38" height="28" fill="#1e293b" />
        <path d="M28 44v6h8v-6" stroke="#0f172a" strokeWidth="2" />
        <rect x="22" y="50" width="20" height="3" rx="1.5" fill="#0f172a" />
        {/* Mentor in suit */}
        <circle cx="28" cy="23" r="5" fill="#fed7aa" />
        <path d="M21 37c0-4 3.5-7 7-7s7 3 7 7" fill="#1e3a8a" />
        <path d="M27 30l1 4-1 1-1-1 1-4z" fill="#ef4444" />
        {/* Student thumbnail in corner */}
        <rect x="36" y="26" width="13" height="13" rx="1.5" fill="#0369a1" stroke="#ffffff" strokeWidth="1.5" />
        <circle cx="42.5" cy="31" r="2.5" fill="#fed7aa" />
        <path d="M39 39c0-2 1.5-3 3.5-3s3.5 1 3.5 3" fill="#ffffff" />
      </svg>
    ),
  },
  {
    id: 'lms-elite-test',
    badge: '07',
    title: 'DV Elite Test & Placement Eligibility',
    description: 'Attempt the DV Elite assessment to evaluate your technical knowledge and programme readiness. Eligible learners can access additional placement assistance and relevant hiring opportunities, subject to programme requirements.',
    icon: (
      <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
        {/* Clipboard */}
        <rect x="14" y="8" width="32" height="44" rx="3" fill="#ffffff" stroke="#0284c7" strokeWidth="2.2" />
        <rect x="23" y="5" width="14" height="6" rx="2" fill="#0f172a" />
        <text x="30" y="18" textAnchor="middle" fill="#0284c7" fontSize="4" fontWeight="900">DV ELITE TEST</text>
        {/* Checkmarks */}
        <path d="M19 24l2 2 4-4" stroke="#10b981" strokeWidth="2" strokeLinecap="round" />
        <line x1="28" y1="24" x2="38" y2="24" stroke="#64748b" strokeWidth="1.5" strokeLinecap="round" />
        <path d="M19 31l2 2 4-4" stroke="#10b981" strokeWidth="2" strokeLinecap="round" />
        <line x1="28" y1="31" x2="38" y2="31" stroke="#64748b" strokeWidth="1.5" strokeLinecap="round" />
        <path d="M19 38l2 2 4-4" stroke="#10b981" strokeWidth="2" strokeLinecap="round" />
        <line x1="28" y1="38" x2="38" y2="38" stroke="#64748b" strokeWidth="1.5" strokeLinecap="round" />
        {/* Magenta Elite Rosette Badge with Ribbons */}
        <path d="M46 48l3 10-5-3-5 3 3-10" fill="#ec4899" stroke="#be185d" strokeWidth="1" />
        <circle cx="44" cy="46" r="8" fill="#ec4899" stroke="#ffffff" strokeWidth="2" />
        <path d="M41 46l2 2 4-4" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
  {
    id: 'lms-certifications',
    badge: '08',
    title: 'Training & Industry Data Science Certificates',
    description: 'Access your training and industry-related Data Science and AI certificates after meeting the respective programme requirements. Showcase your learning achievements and technical skills to potential employers.',
    icon: (
      <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
        {/* Certificate 1 (Training - Gold) */}
        <rect x="8" y="14" width="24" height="34" rx="2" fill="#ffffff" stroke="#f59e0b" strokeWidth="2" />
        <rect x="11" y="17" width="18" height="5" fill="#f59e0b" />
        <text x="20" y="21" textAnchor="middle" fill="#ffffff" fontSize="3" fontWeight="bold">TRAINING</text>
        <line x1="12" y1="26" x2="28" y2="26" stroke="#94a3b8" strokeWidth="1" />
        <line x1="14" y1="30" x2="26" y2="30" stroke="#94a3b8" strokeWidth="1" />
        <circle cx="20" cy="38" r="4" fill="#fbbf24" stroke="#d97706" strokeWidth="1" />
        <path d="M20 42l2 5-3-1.5-3 1.5 1.5-5" fill="#d97706" />

        {/* Certificate 2 (Industry - Teal/Cyan) */}
        <rect x="32" y="14" width="24" height="34" rx="2" fill="#ffffff" stroke="#06b6d4" strokeWidth="2" />
        <rect x="35" y="17" width="18" height="5" fill="#06b6d4" />
        <text x="44" y="21" textAnchor="middle" fill="#ffffff" fontSize="3" fontWeight="bold">INDUSTRY</text>
        <line x1="36" y1="26" x2="52" y2="26" stroke="#94a3b8" strokeWidth="1" />
        <line x1="38" y1="30" x2="50" y2="30" stroke="#94a3b8" strokeWidth="1" />
        <circle cx="44" cy="38" r="4" fill="#22d3ee" stroke="#0891b2" strokeWidth="1" />
        <path d="M44 42l2 5-3-1.5-3 1.5 1.5-5" fill="#0891b2" />
      </svg>
    ),
  },
];

export const BenefitsSection: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'lms' | 'certificate'>('lms');
  const revealRef = useScrollReveal(activeTab);

  return (
    <section className="benefits-section" id="benefits">
      <div className="benefits-container">
        {/* Title Header */}
        <div className="benefits-header reveal-on-scroll">
          <span className="benefits-subtitle">MAXIMIZE YOUR CAREER POTENTIAL</span>
          <h2 className="benefits-title">Benefits of Learning with DV Analytics</h2>

          {/* Decorative Divider */}
          <div className="benefits-title-divider">
            <div className="divider-line"></div>
            <div className="divider-diamond">
              <svg viewBox="0 0 24 24" width="16" height="16">
                <path d="M12 2L15 9L22 12L15 15L12 22L9 15L2 12L9 9Z" fill="#051f40" />
              </svg>
            </div>
            <div className="divider-line"></div>
          </div>
        </div>

        {/* Tab Switcher */}
        <div className="benefits-tab-switcher reveal-on-scroll delay-1">
          <button
            className={`tab-btn ${activeTab === 'lms' ? 'active' : ''}`}
            onClick={() => setActiveTab('lms')}
          >
            LMS Platform Benefits
          </button>
          <button
            className={`tab-btn ${activeTab === 'certificate' ? 'active' : ''}`}
            onClick={() => setActiveTab('certificate')}
          >
            Certificates
          </button>
        </div>

        {/* Benefits Display Area */}
        <div className="benefits-image-container" ref={revealRef}>
          {activeTab === 'lms' ? (
            <div className="benefits-interactive-wrapper" key="lms-interactive">
              <div className="benefits-inner-banner">
                <h3 className="benefits-inner-title">
                  <span className="title-primary">LMS PLATFORM</span>
                  <span className="title-highlight">BENEFITS</span>
                </h3>
                <p style={{ margin: '0.6rem auto 0', color: '#475569', fontSize: '0.95rem', lineHeight: 1.6, maxWidth: '820px', textAlign: 'center' }}>
                  Our Learning Management System (LMS) makes learning more flexible, organised and accessible. Learners can revisit recorded classes, access study materials, complete assignments, track their progress and prepare for interviews through a single learning platform.
                </p>
                <div className="benefits-inner-divider" style={{ marginTop: '0.85rem' }}>
                  <div className="line"></div>
                  <div className="diamond" aria-hidden="true">
                    <svg viewBox="0 0 24 24" width="16" height="16">
                      <path d="M12 2L15 9L22 12L15 15L12 22L9 15L2 12L9 9Z" fill="currentColor" />
                    </svg>
                  </div>
                  <div className="line"></div>
                </div>
              </div>

              <div className="benefits-content-grid benefits-grid-lms">
                {lmsBenefits.map((item) => (
                  <div key={item.id} className="benefit-card-interactive">
                    <span className="benefit-card-badge">{item.badge}</span>
                    <h4 className="benefit-card-heading">{item.title}</h4>
                    <div className="benefit-card-icon-frame" aria-hidden="true">
                      {item.icon}
                    </div>
                    <p className="benefit-card-description">{item.description}</p>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <div className="benefits-certificates-grid" key="certificate-grid">
              <img
                src="/benefits-certificates/certificate-1.jpeg"
                alt="DV Analytics certificate sample 1"
                className="benefits-display-image benefits-certificate-image"
                loading="lazy"
              />
              <img
                src="/benefits-certificates/certificate-2.jpeg"
                alt="DV Analytics certificate sample 2"
                className="benefits-display-image benefits-certificate-image"
                loading="lazy"
              />
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

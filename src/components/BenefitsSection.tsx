import React, { useState } from 'react';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { WhyDvBenefitsGrid } from './RoadmapSection';
import './BenefitsContent.css';

export const BenefitsSection: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'why' | 'certificate'>('why');
  const revealRef = useScrollReveal(activeTab);

  return (
    <section className="benefits-section" id="benefits">
      <div className="benefits-container">
        {/* Title Header */}
        <div className="benefits-header reveal-on-scroll">
          <span className="benefits-subtitle">MAXIMIZE YOUR CAREER POTENTIAL</span>
          <h2 className="benefits-title">Success at DV Analytics</h2>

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
            className={`tab-btn ${activeTab === 'why' ? 'active' : ''}`}
            onClick={() => setActiveTab('why')}
          >
            Why Choose DV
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
          {activeTab === 'why' ? (
            <div className="benefits-interactive-wrapper" key="why-choose-dv">
              <WhyDvBenefitsGrid />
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

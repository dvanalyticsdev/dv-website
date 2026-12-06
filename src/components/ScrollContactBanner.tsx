import React from 'react';
import './ScrollContactBanner.css';

interface ScrollContactBannerProps {
  onRequestCall: () => void;
}

export const ScrollContactBanner: React.FC<ScrollContactBannerProps> = ({ onRequestCall }) => {
  return (
    <div
      className="scroll-contact-banner"
      role="region"
      aria-label="Quick contact banner"
    >
      <div className="scroll-contact-banner-inner">
        <span className="scroll-contact-text">Talk to us at</span>
        <a
          href="tel:+918095881188"
          className="scroll-contact-phone"
        >
          +91 8095 881 188
        </a>
        <span className="scroll-contact-text">or</span>
        <button
          type="button"
          className="scroll-contact-cta"
          onClick={onRequestCall}
        >
          <span className="scroll-contact-cta-label">Request a Call</span>
          <svg
            className="scroll-contact-arrow"
            width="15"
            height="15"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <line x1="7" y1="17" x2="17" y2="7" />
            <polyline points="7 7 17 7 17 17" />
          </svg>
        </button>
      </div>
    </div>
  );
};

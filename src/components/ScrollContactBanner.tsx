import React, { useEffect, useRef } from 'react';
import './ScrollContactBanner.css';

interface ScrollContactBannerProps {
  onRequestCall: () => void;
  landingActions?: React.ReactNode;
}

export const ScrollContactBanner: React.FC<ScrollContactBannerProps> = ({ onRequestCall, landingActions }) => {
  const dockRef = useRef<HTMLDivElement | null>(null);
  const isLanding = Boolean(landingActions);
  const [hidden, setHidden] = React.useState(false);

  useEffect(() => {
    if (!isLanding) return;
    let lastY = Math.max(0, window.scrollY);
    const handleScroll = () => {
      const y = Math.max(0, window.scrollY);
      if (y > 0 && Math.abs(y - lastY) < 6) return;
      setHidden(y > lastY && y > 0);
      lastY = y;
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [isLanding]);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const dockEl = dockRef.current;
    if (!dockEl) return;

    const syncDockHeight = () => {
      const h = Math.ceil(dockEl.getBoundingClientRect().height);
      if (h > 0) {
        document.documentElement.style.setProperty('--mobile-bottom-dock-h', `${h + 12}px`);
      }
    };

    syncDockHeight();
    let ro: ResizeObserver | null = null;
    if (typeof ResizeObserver !== 'undefined') {
      ro = new ResizeObserver(syncDockHeight);
      ro.observe(dockEl);
    }
    window.addEventListener('resize', syncDockHeight, { passive: true });

    return () => {
      ro?.disconnect();
      window.removeEventListener('resize', syncDockHeight);
      document.documentElement.style.removeProperty('--mobile-bottom-dock-h');
    };
  }, []);

  const handleOpenCounselling = () => {
    window.dispatchEvent(new CustomEvent('dv:open-callback-modal'));
  };

  return (
    <div ref={dockRef} className={`mobile-bottom-dock${isLanding ? ' landing-contact-dock' : ''}`} inert={hidden}>
      {/* Mobile-only grouped action buttons row directly above the contact bar */}
      {landingActions ?? <div className="mobile-bottom-actions-row">
        <button
          type="button"
          className="mobile-dock-counselling-btn"
          onClick={handleOpenCounselling}
          aria-label="Book Free Counselling"
        >
          <svg
            width="17"
            height="17"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
            <line x1="16" y1="2" x2="16" y2="6" />
            <line x1="8" y1="2" x2="8" y2="6" />
            <line x1="3" y1="10" x2="21" y2="10" />
            <path d="M9 16l2 2 4-4" />
          </svg>
          <span>Book Free Counselling</span>
        </button>

        <a
          href="tel:+918095881188"
          className="mobile-dock-phone-btn"
          aria-label="Call +91 8095 881 188"
          title="Call +91 8095 881 188"
        >
          <svg
            width="20"
            height="20"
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
        </a>
      </div>}

      {/* Persistent Sticky Contact Bar */}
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
    </div>
  );
};

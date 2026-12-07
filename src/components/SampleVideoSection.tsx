import React, { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import './SampleVideoSection.css';

interface SampleVideoSectionProps {
  onEnroll?: () => void;
  modalOnly?: boolean;
}

export const SampleVideoSection: React.FC<SampleVideoSectionProps> = ({ modalOnly = false }) => {
  const [isLmsModalOpen, setIsLmsModalOpen] = useState(false);
  const [isVideoModalOpen, setIsVideoModalOpen] = useState(false);
  const [copiedText, setCopiedText] = useState<string | null>(null);

  useEffect(() => {
    const handleOpenSampleVideos = () => {
      setIsLmsModalOpen(true);
    };

    window.addEventListener('dv:open-sample-videos-modal', handleOpenSampleVideos);
    return () => {
      window.removeEventListener('dv:open-sample-videos-modal', handleOpenSampleVideos);
    };
  }, []);

  useEffect(() => {
    if (!isLmsModalOpen && !isVideoModalOpen) return;

    const previousOverflow = document.body.style.overflow;
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsLmsModalOpen(false);
        setIsVideoModalOpen(false);
      }
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleEscape);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleEscape);
    };
  }, [isLmsModalOpen, isVideoModalOpen]);

  const handleCopy = (text: string, type: 'email' | 'password') => {
    navigator.clipboard.writeText(text)
      .then(() => {
        setCopiedText(type);
        setTimeout(() => setCopiedText(null), 2000);
      })
      .catch((err) => {
        console.error('Failed to copy text: ', err);
      });
  };

  return (
    <>
      {!modalOnly && (
      <div className="glimpse-standalone-wrap">
        <button
          type="button"
          className="glimpse-standalone-trigger"
          onClick={() => setIsVideoModalOpen(true)}
          aria-label="Play Glimpse of DV Analytics Video"
        >
          <span className="promo-play-btn" aria-hidden="true">
            <span className="pulse-ring ring-1"></span>
            <span className="pulse-ring ring-2"></span>
            <span className="pulse-ring ring-3"></span>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" className="play-triangle">
              <polygon points="6 3 20 12 6 21 6 3" />
            </svg>
          </span>
          <span className="glimpse-standalone-label">Glimpse of DV Analytics</span>
        </button>
      </div>
      )}

      {/* Free Demo LMS Access Modal (triggered from Hero "Sample Class Videos" button) */}
      {isLmsModalOpen && createPortal(
        <div className="promo-local-overlay" onClick={() => setIsLmsModalOpen(false)}>
          <div className="aau-modal-box promo-modal-box" onClick={(e) => e.stopPropagation()}>
            <button className="promo-modal-close" onClick={() => setIsLmsModalOpen(false)} aria-label="Close modal">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <line x1="18" y1="6" x2="6" y2="18"></line>
                <line x1="6" y1="6" x2="18" y2="18"></line>
              </svg>
            </button>

            <div className="promo-modal-content">
              <div className="modal-header-icon">🎓</div>
              <h2 className="promo-modal-title">Free Demo LMS Access</h2>

              <div className="credentials-container">
                <div className="credential-field">
                  <div className="credential-label">User ID:</div>
                  <div
                    className="credential-value copyable"
                    onClick={() => handleCopy('learner@dvanalyticsmds.com', 'email')}
                    title="Click to copy"
                  >
                    learner@dvanalyticsmds.com
                    <span className="copy-badge">
                      {copiedText === 'email' ? 'Copied!' : 'Copy'}
                    </span>
                  </div>
                </div>

                <div className="credential-field">
                  <div className="credential-label">Password:</div>
                  <div
                    className="credential-value copyable"
                    onClick={() => handleCopy('learner@1', 'password')}
                    title="Click to copy"
                  >
                    learner@1
                    <span className="copy-badge">
                      {copiedText === 'password' ? 'Copied!' : 'Copy'}
                    </span>
                  </div>
                </div>
              </div>

              <p className="copy-hint">Click on User ID or Password to copy</p>

              <a
                href="https://edu.dvanalyticsmds.com/"
                target="_blank"
                rel="noreferrer"
                className="btn btn-go-lms"
              >
                Go to LMS Login
              </a>
            </div>
          </div>
        </div>,
        document.body
      )}

      {/* Video Player Modal (Rendered in Portal at the body level for true viewport centering) */}
      {isVideoModalOpen && createPortal(
        <div
          className="aau-modal-overlay video-modal-overlay"
          role="dialog"
          aria-modal="true"
          aria-label="DV Analytics glimpse video"
          onClick={() => setIsVideoModalOpen(false)}
        >
          <div className="video-modal-box" onClick={(e) => e.stopPropagation()}>
            <button className="aau-modal-close video-modal-close" onClick={() => setIsVideoModalOpen(false)} aria-label="Close video">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <line x1="18" y1="6" x2="6" y2="18"></line>
                <line x1="6" y1="6" x2="18" y2="18"></line>
              </svg>
            </button>
            <div className="video-player-container">
              <video
                className="sample-class-video"
                controls
                autoPlay
                playsInline
                preload="metadata"
                controlsList="nodownload"
                disablePictureInPicture
                aria-label="DV Analytics glimpse video"
                onEnded={() => setIsVideoModalOpen(false)}
              >
                <source src="/sample-class.mp4" type="video/mp4" />
                Your browser does not support HTML video.
              </video>
            </div>
          </div>
        </div>,
        document.body
      )}
    </>
  );
};

import { lazy, Suspense, useEffect, useId, useState } from 'react';
import { createPortal } from 'react-dom';
import type { CourseRoadmapKey } from './landing/CourseRoadmapFlowchart';

const CourseRoadmapFlowchart = lazy(() =>
  import('./landing/CourseRoadmapFlowchart').then((module) => ({
    default: module.CourseRoadmapFlowchart,
  }))
);

const HomeLearningRoadmap = lazy(() =>
  import('./HomeLearningRoadmap').then((module) => ({
    default: module.HomeLearningRoadmap,
  }))
);

const COURSE_META: Record<
  CourseRoadmapKey,
  { badge: string; hint: string; ariaLabel: string }
> = {
  apids: {
    badge: '14 Modules • 4 Phases',
    hint: 'Explore the complete Data Science & AI Deployment learning roadmap',
    ariaLabel: 'Data Science and AI Deployment Program Learning Path',
  },
  apida: {
    badge: '9 Modules • 4 Phases',
    hint: 'Explore the complete Data Analytics & AI learning roadmap',
    ariaLabel: 'Data Analytics and AI Program Learning Path',
  },
  fde: {
    badge: '25 Modules • 6 Phases',
    hint: 'Explore the complete AI Forward Deployment Engineering learning roadmap',
    ariaLabel: 'AI Forward Deployment Engineering Learning Path',
  },
};

interface LearningPathExplorerProps {
  course?: CourseRoadmapKey;
  showDetailCards?: boolean;
  className?: string;
}

export const LearningPathExplorer = ({
  course = 'apids',
  showDetailCards = false,
  className = '',
}: LearningPathExplorerProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const panelId = useId();
  const canUsePortal = typeof document !== 'undefined';
  const meta = COURSE_META[course];

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsOpen(false);
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen]);

  const modalContent = (
    <div
      className="learning-path-modal"
      role="presentation"
      onClick={() => setIsOpen(false)}
    >
      <div
        className="learning-path-panel"
        id={panelId}
        role="dialog"
        aria-modal="true"
        aria-label={meta.ariaLabel}
        onClick={(event) => event.stopPropagation()}
      >
        <div className="learning-path-modal-header">
          <div className="learning-path-modal-title-group">
            <span className="learning-path-modal-badge">{meta.badge}</span>
            <p className="learning-path-modal-hint">{meta.hint}</p>
          </div>
          <button
            type="button"
            className="skill-package-close learning-path-close"
            aria-label="Close learning path popup"
            onClick={() => setIsOpen(false)}
          >
            X
          </button>
        </div>

        <div className="learning-path-modal-body">
          <Suspense
            fallback={
              <div className="learning-path-loading">Loading learning roadmap...</div>
            }
          >
            {course === 'apids' ? (
              <HomeLearningRoadmap inModal={true} />
            ) : (
              <CourseRoadmapFlowchart
                course={course}
                showDetailCards={showDetailCards}
                sectionId=""
              />
            )}
          </Suspense>
        </div>
      </div>
    </div>
  );

  return (
    <div className={`learning-path-explorer ${className}`}>
      <div className="learning-path-cta-wrap">
        <button
          type="button"
          className="learning-path-trigger"
          aria-haspopup="dialog"
          aria-expanded={isOpen}
          aria-controls={panelId}
          onClick={() => setIsOpen((current) => !current)}
        >
          Learning Path
          <span className="learning-path-trigger-icon" aria-hidden="true">
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M5 12h14" />
              <path d="m12 5 7 7-7 7" />
            </svg>
          </span>
        </button>
      </div>

      {isOpen && canUsePortal && createPortal(modalContent, document.body)}
    </div>
  );
};

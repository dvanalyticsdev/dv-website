import { useEffect, useRef } from 'react';
import { DATA_PROGRAM_OPTIONS, FDE_BATCH_TARGET } from '../../data/batchSchedule';

type Course = keyof typeof DATA_PROGRAM_OPTIONS | 'fde';

export function CourseBatchRegistration({ course, onRegister }: { course: Course; onRegister: () => void }) {
  const registration = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const element = registration.current;
    if (!element || !('IntersectionObserver' in window)) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      element.classList.add('is-revealed');
      observer.disconnect();
    }, { threshold: 0.4 });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  const start = new Date(course === 'fde' ? FDE_BATCH_TARGET : DATA_PROGRAM_OPTIONS[course].startDateIso);
  const dateLabel = start.toLocaleDateString('en-IN', {
    day: 'numeric', month: 'short', year: 'numeric', timeZone: 'Asia/Kolkata',
  });

  return (
    <div className="af-batch-registration" data-course={course} ref={registration}>
      <div className="af-batch-date">
        <svg width="34" height="36" viewBox="0 0 32 34" fill="none" aria-hidden="true">
          <rect x="2" y="6" width="28" height="26" rx="4" stroke="currentColor" strokeWidth="2.8" />
          <path d="M3 12h26M10 3v6m12-6v6" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
          <path fill="currentColor" d="M7 16h4v4H7zm7 0h4v4h-4zm7 0h4v4h-4zM7 23h4v4H7zm7 0h4v4h-4z" />
        </svg>
        <p><span>{course.toUpperCase()} Batch Starts From</span><time dateTime={start.toISOString()}>{dateLabel}</time></p>
      </div>
      <button type="button" className="af-batch-register" onClick={onRegister}>
        Register now
      </button>
      <svg className="af-batch-rays" viewBox="0 0 28 28" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round">
        <path d="m4 16 5-11m2 14 10-10m-5 17 10-4" />
      </svg>
    </div>
  );
}

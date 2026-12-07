import React, { useEffect, useRef, useState } from 'react';
import './ClassroomGallery.css';

interface ClassroomPhoto {
  src: string;
  alt: string;
  width: number;
  height: number;
  /** Keeps instructors and students in frame when the photo is cropped. */
  position: string;
}

const PHOTOS: ClassroomPhoto[] = [
  {
    src: '/classrooms/apids-classroom-1.jpg',
    alt: 'Instructor explaining a concept to a full APIDS classroom of learners at their laptops',
    width: 1024,
    height: 576,
    position: '32% 55%',
  },
  {
    src: '/classrooms/apids-classroom-2.jpg',
    alt: 'Packed classroom of learners listening attentively during a live session',
    width: 680,
    height: 510,
    position: '50% 58%',
  },
  {
    src: '/classrooms/apids-classroom-3.jpg',
    alt: 'Instructor pointing to the screen while learners follow along on their laptops',
    width: 1024,
    height: 768,
    position: '30% 72%',
  },
  {
    src: '/classrooms/apids-classroom-4.jpg',
    alt: 'Instructor leading a hands-on lab session from the front desk as learners work on laptops',
    width: 1024,
    height: 768,
    position: '50% 76%',
  },
  {
    src: '/classrooms/apids-classroom-5.jpg',
    alt: 'Instructor walking learners through an exercise in a bright, full classroom',
    width: 1024,
    height: 768,
    position: '45% 74%',
  },
  {
    src: '/classrooms/apids-classroom-6.jpg',
    alt: 'Mentor assisting learners between desks during a practical session',
    width: 1024,
    height: 768,
    position: '50% 74%',
  },
];

const AUTOPLAY_MS = 5000;
const MOBILE_QUERY = '(max-width: 768px)';
const REDUCED_MOTION_QUERY = '(prefers-reduced-motion: reduce)';
const PAIRS = [0, 2, 4].map((start) => PHOTOS.slice(start, start + 2));

const getMatch = (query: string) =>
  typeof window !== 'undefined' && typeof window.matchMedia === 'function'
    ? window.matchMedia(query).matches
    : false;

const useMediaQuery = (query: string) => {
  const [matches, setMatches] = useState(() => getMatch(query));
  useEffect(() => {
    const mql = window.matchMedia(query);
    const onChange = () => setMatches(mql.matches);
    onChange();
    mql.addEventListener('change', onChange);
    return () => mql.removeEventListener('change', onChange);
  }, [query]);
  return matches;
};

export const ClassroomGallery: React.FC = () => {
  const isMobile = useMediaQuery(MOBILE_QUERY);
  const prefersReducedMotion = useMediaQuery(REDUCED_MOTION_QUERY);

  // Index is a pair index (0–2) on desktop and a photo index (0–5) on mobile.
  const [index, setIndex] = useState(0);
  const trackRef = useRef<HTMLDivElement>(null);
  const scrollIdleRef = useRef<number | undefined>(undefined);
  const prevIsMobileRef = useRef(isMobile);

  const count = isMobile ? PHOTOS.length : PAIRS.length;

  // Keep roughly the same photos in view when crossing the breakpoint.
  useEffect(() => {
    if (prevIsMobileRef.current === isMobile) return;
    prevIsMobileRef.current = isMobile;
    setIndex((i) => (isMobile ? i * 2 : Math.floor(i / 2)));
  }, [isMobile]);

  // Autoplay: the timer restarts whenever the slide changes (by any means).
  const isAutoplaying = !prefersReducedMotion;
  useEffect(() => {
    if (!isAutoplaying) return undefined;
    const id = window.setTimeout(() => setIndex((index + 1) % count), AUTOPLAY_MS);
    return () => window.clearTimeout(id);
  }, [index, isAutoplaying, count]);

  // Mobile: bring the active photo into view when it changes programmatically.
  useEffect(() => {
    const track = trackRef.current;
    if (!isMobile || !track) return;
    const width = track.clientWidth;
    if (!width || Math.round(track.scrollLeft / width) === index) return;
    track.scrollTo({ left: index * width, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
  }, [index, isMobile, prefersReducedMotion]);

  // Mobile: sync the index after the visitor finishes swiping.
  const handleTrackScroll = () => {
    window.clearTimeout(scrollIdleRef.current);
    scrollIdleRef.current = window.setTimeout(() => {
      const track = trackRef.current;
      if (!track || !track.clientWidth) return;
      const settled = Math.round(track.scrollLeft / track.clientWidth);
      setIndex((current) => (current === settled ? current : settled));
    }, 120);
  };

  useEffect(() => () => window.clearTimeout(scrollIdleRef.current), []);

  const renderPhoto = (photo: ClassroomPhoto, eager: boolean) => (
    <img
      src={photo.src}
      alt={photo.alt}
      width={photo.width}
      height={photo.height}
      className="cg-photo"
      style={{ objectPosition: photo.position }}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
      draggable={false}
    />
  );

  return (
    <section
      className="cg-section container reveal-on-scroll"
      aria-roledescription="carousel"
      aria-label="Inside Our Classrooms"
    >
      <div className="text-center cg-header">
        <h2 className="section-title">Inside Our Classrooms</h2>
        <div className="title-underline center"></div>
      </div>

      {isMobile ? (
        <div
          ref={trackRef}
          className="cg-track"
          onScroll={handleTrackScroll}
          aria-live={isAutoplaying ? 'off' : 'polite'}
        >
          {PHOTOS.map((photo, i) => (
            <figure
              key={photo.src}
              className="cg-slide"
              role="group"
              aria-roledescription="slide"
              aria-label={`${i + 1} of ${PHOTOS.length}`}
              aria-hidden={i !== index}
            >
              <div className="cg-frame">{renderPhoto(photo, i === 0)}</div>
            </figure>
          ))}
        </div>
      ) : (
        <div className="cg-stage" aria-live={isAutoplaying ? 'off' : 'polite'}>
          {PAIRS.map((pair, i) => {
            const isActive = i === index;
            return (
              <div
                key={pair[0].src}
                className={`cg-pair${isActive ? ' is-active' : ''}`}
                role="group"
                aria-roledescription="slide"
                aria-label={`${i + 1} of ${PAIRS.length}`}
                aria-hidden={!isActive}
              >
                {pair.map((photo) => (
                  <figure key={photo.src} className="cg-frame">
                    {renderPhoto(photo, i === 0)}
                  </figure>
                ))}
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
};

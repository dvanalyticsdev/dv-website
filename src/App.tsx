import { useMediaQuery } from './hooks/useMediaQuery';
import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import { Header } from './components/Header';
import { AnimatedHeroGraphic } from './components/AnimatedHeroGraphic';
import { Footer } from './components/Footer';
import { useScrollReveal } from './hooks/useScrollReveal';
import { AauModal } from './components/AauModal';
import { BrochureLeadModal } from './components/BrochureLeadModal';
import { GetACallButton } from './components/GetACallButton';
import { ScrollContactBanner } from './components/ScrollContactBanner';
import { DemandSalaryExplorer } from './components/DemandSalaryExplorer';
import { StudentBenefitsAndGlance } from './components/StudentBenefitsAndGlance';
import { KeyHighlightsSection } from './components/KeyHighlightsSection';
import { HomeLearningRoadmap } from './components/HomeLearningRoadmap';
import { InsideClassroomsSection } from './components/InsideClassroomsSection';
import { FacultyVeteransSection } from './components/FacultyVeteransSection';
import { LearningPathExplorer } from './components/LearningPathExplorer';
import { getPageFromPath, seoLandingPageRedirects } from './utils/routes';
import { applySeoForPage, routePathByPageId } from './utils/seo';
import { initAnalytics, trackEvent, trackPageView, ensureGoogleTagLoaded } from './utils/analytics';

const ProgramsSection = lazy(() => import('./components/ProgramsSection').then((module) => ({ default: module.ProgramsSection })));
const BenefitsSection = lazy(() => import('./components/BenefitsSection').then((module) => ({ default: module.BenefitsSection })));
const SuccessStories = lazy(() => import('./components/SuccessStories').then((module) => ({ default: module.SuccessStories })));
const GoogleReviewsSection = lazy(() => import('./components/GoogleReviewsSection').then((module) => ({ default: module.GoogleReviewsSection })));
const CourseDetailPage = lazy(() => import('./components/CourseDetailPage').then((module) => ({ default: module.CourseDetailPage })));
const ServicesPage = lazy(() => import('./components/ServicesPage').then((module) => ({ default: module.ServicesPage })));
const ServiceDetailPage = lazy(() => import('./components/ServiceDetailPage').then((module) => ({ default: module.ServiceDetailPage })));
const FaqsPage = lazy(() => import('./components/FaqsPage').then((module) => ({ default: module.FaqsPage })));
const EnrollmentPage = lazy(() => import('./components/EnrollmentPage').then((module) => ({ default: module.EnrollmentPage })));
const AboutPage = lazy(() => import('./components/AboutPage').then((module) => ({ default: module.AboutPage })));
const BlogsPage = lazy(() => import('./components/BlogsPage').then((module) => ({ default: module.BlogsPage })));
const AlumniPage = lazy(() => import('./components/AlumniPage').then((module) => ({ default: module.AlumniPage })));
const CompaniesSection = lazy(() => import('./components/CompaniesSection').then((module) => ({ default: module.CompaniesSection })));
const SampleVideoSection = lazy(() => import('./components/SampleVideoSection').then((module) => ({ default: module.SampleVideoSection })));
const SeoLandingPage = lazy(() => import('./components/SeoLandingPage').then((module) => ({ default: module.SeoLandingPage })));
const UpcomingBatchesPage = lazy(() => import('./components/UpcomingBatchesPage').then((module) => ({ default: module.UpcomingBatchesPage })));
const ApplyJobPage = lazy(() => import('./components/jobs/ApplyJobPage').then((module) => ({ default: module.ApplyJobPage })));
const FdeWorkshopPage = lazy(() => import('./components/FdeWorkshopPage').then((module) => ({ default: module.FdeWorkshopPage })));
const ApidsStoryLandingPage = lazy(() => import('./components/landing/ApidsStoryLandingPage').then((module) => ({ default: module.ApidsStoryLandingPage })));
const ApidaStoryLandingPage = lazy(() => import('./components/landing/ApidaStoryLandingPage').then((module) => ({ default: module.ApidaStoryLandingPage })));
const FdeStoryLandingPage = lazy(() => import('./components/landing/FdeStoryLandingPage').then((module) => ({ default: module.FdeStoryLandingPage })));
const InboundApidsLandingPage = lazy(() => import('./components/inbound/InboundApidsLandingPage').then((module) => ({ default: module.InboundApidsLandingPage })));
const InboundApidaLandingPage = lazy(() => import('./components/inbound/InboundApidaLandingPage').then((module) => ({ default: module.InboundApidaLandingPage })));
import { LandingThankYouPage } from './components/landing/LandingThankYouPage';
const TrackingDashboard = lazy(() => import('./components/dashboard/TrackingDashboard').then((module) => ({ default: module.TrackingDashboard })));

const heroPosterImages = [
  '/hero-stories/fde-student.jpg',
  '/hero-stories/fde-professional.png',
  '/hero-stories/poster-8.png',
  '/hero-stories/6th.jpeg',
  '/hero-stories/career-gap.png',
  '/hero-stories/poster-2.png',
  '/hero-stories/poster-4.png',
  '/hero-stories/poster-6.png',
];

const paymentPageUrl = 'https://dvpayment.page.gd/';
const unknownRouteStorageKey = 'dv_unknown_route_redirect';

function HomeHeroHeadings() {
  const mobile = useMediaQuery('(max-width: 768px)');
  const graduateHeading = 'ANY GRADUATE CAN BE A DATA SCIENTIST';
  const programHeading = (
    <>
      <span>DATA SCIENCE, DATA ANALYTICS &amp; AI</span>{' '}
      <span>{mobile && 'FORWARD '}DEPLOYMENT ENGINEERING</span>
    </>
  );

  return (
    <>
      <h1 className="hero-heading-accent hero-front-page-heading hero-desktop-heading">
        {mobile ? graduateHeading : programHeading}
      </h1>
      <h2 className="hero-desktop-subtitle">{mobile ? programHeading : graduateHeading}</h2>
    </>
  );
}

// Keep floating contact actions clear of the introduction while it is being read.
function observeHomeIntro(element: HTMLDivElement | null) {
  if (!element) return;
  const observer = new IntersectionObserver(([entry]) => {
    document.body.classList.toggle('home-intro-visible', entry.isIntersecting);
  });
  observer.observe(element);
  return () => {
    observer.disconnect();
    document.body.classList.remove('home-intro-visible');
  };
}

const normalizedBrowserPath = () => window.location.pathname.replace(/\/+$/, '') || '/';

const shouldRedirectUnknownRoute = (pageId: string) =>
  pageId === 'not-found' && normalizedBrowserPath() !== '/404';

const redirectUnknownRouteToHome = () => {
  const originalUrl = `${window.location.pathname}${window.location.search}${window.location.hash}`;
  const nextUrl = `/${window.location.search}${window.location.hash}`;

  window.sessionStorage.setItem(unknownRouteStorageKey, originalUrl);
  window.history.replaceState({}, '', nextUrl);
};

const getInitialPage = () => {
  const currentSlug = window.location.pathname.replace(/^\/+|\/+$/g, '');
  if (seoLandingPageRedirects[currentSlug]) {
    const targetUrl = `${seoLandingPageRedirects[currentSlug]}${window.location.search}${window.location.hash}`;
    window.history.replaceState({}, '', targetUrl);
    return getPageFromPath(seoLandingPageRedirects[currentSlug]);
  }

  const pageId = getPageFromPath(window.location.pathname);

  if (shouldRedirectUnknownRoute(pageId)) {
    redirectUnknownRouteToHome();
    return 'home';
  }

  return pageId;
};

function App() {
  const [activePage, setActivePage] = useState(getInitialPage);
  const scrollRevealRef = useScrollReveal(activePage);
  const [isAauModalOpen, setIsAauModalOpen] = useState(false);
  const [brochureCourseId, setBrochureCourseId] = useState<string | null>(null);
  const pendingScrollToAdmissionsRef = useRef(false);

  useEffect(() => {
    initAnalytics();

    const redirectedRoute = window.sessionStorage.getItem(unknownRouteStorageKey);
    if (redirectedRoute) {
      trackEvent('redirect_unknown_route', {
        original_path: redirectedRoute,
        redirect_target: '/',
      });
      window.sessionStorage.removeItem(unknownRouteStorageKey);
    }

    const handleContactClick = (event: MouseEvent) => {
      const link = (event.target as HTMLElement).closest('a');
      if (!link) return;

      const href = link.getAttribute('href') ?? '';
      if (href.startsWith('tel:')) {
        trackEvent('click_phone', { phone_link: href.replace('tel:', '') });
      }
      if (href.includes('wa.me') || href.includes('whatsapp')) {
        trackEvent('click_whatsapp', { whatsapp_link: href });
      }
      if (href.startsWith('mailto:')) {
        trackEvent('click_email', { email_link: href.replace('mailto:', '') });
      }
    };

    document.addEventListener('click', handleContactClick);
    return () => document.removeEventListener('click', handleContactClick);
  }, []);

  useEffect(() => {
    applySeoForPage(activePage);
    trackPageView(activePage);
    if (
      activePage.startsWith('lp-apida') ||
      activePage.startsWith('lp-apids') ||
      activePage.startsWith('lp-fde') ||
      activePage === 'lp-thank-you' ||
      activePage === 'inbound-apida' ||
      activePage === 'inbound-apids'
    ) {
      ensureGoogleTagLoaded();
    }
  }, [activePage]);

  useEffect(() => {
    if (activePage === 'courses') {
      document.getElementById('programs-section')?.scrollIntoView({ block: 'start' });
      return;
    }

    if (
      pendingScrollToAdmissionsRef.current &&
      (activePage === 'enroll' || activePage.startsWith('enroll-'))
    ) {
      let frameCount = 0;
      let rafId = 0;

      const scrollWhenReady = () => {
        const formEl = document.getElementById('admissions-query-form');
        if (formEl) {
          pendingScrollToAdmissionsRef.current = false;
          formEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
          return;
        }
        frameCount += 1;
        if (frameCount < 120) {
          rafId = window.requestAnimationFrame(scrollWhenReady);
        } else {
          pendingScrollToAdmissionsRef.current = false;
        }
      };

      rafId = window.requestAnimationFrame(scrollWhenReady);
      return () => window.cancelAnimationFrame(rafId);
    }

    window.scrollTo(0, 0);
  }, [activePage]);

  useEffect(() => {
    const paymentRedirectPaths = ['/payment', '/payment/index.php'];
    const currentPath = window.location.pathname.replace(/\/$/, '');

    if (paymentRedirectPaths.includes(currentPath)) {
      window.location.replace(`${paymentPageUrl}${window.location.search}`);
    }
  }, []);

  useEffect(() => {
    const handlePopState = () => {
      const currentSlug = window.location.pathname.replace(/^\/+|\/+$/g, '');
      if (seoLandingPageRedirects[currentSlug]) {
        const targetUrl = `${seoLandingPageRedirects[currentSlug]}${window.location.search}${window.location.hash}`;
        window.history.replaceState({}, '', targetUrl);
        setActivePage(getPageFromPath(seoLandingPageRedirects[currentSlug]));
        return;
      }

      const pageId = getPageFromPath(window.location.pathname);

      if (shouldRedirectUnknownRoute(pageId)) {
        const originalUrl = `${window.location.pathname}${window.location.search}${window.location.hash}`;
        window.history.replaceState({}, '', `/${window.location.search}${window.location.hash}`);
        trackEvent('redirect_unknown_route', {
          original_path: originalUrl,
          redirect_target: '/',
        });
        setActivePage('home');
        return;
      }

      setActivePage(pageId);
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const navigateToPage = (pageId: string) => {
    const nextPath = routePathByPageId(pageId);
    const currentPath = `${window.location.pathname}${window.location.search}${window.location.hash}`;

    if (currentPath !== nextPath) {
      window.history.pushState({}, '', nextPath);
    }

    if (pageId === activePage && pageId === 'home') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    setActivePage(pageId);
  };

  const handleNavClick = (pageId: string) => {
    if (pageId === 'aau') {
      setIsAauModalOpen(true);
    } else {
      trackEvent('click_navigation', { target_page: pageId });
      navigateToPage(pageId);
    }
  };

  const handleOpenBrochure = (courseId: string) => {
    trackEvent('click_download_brochure', { course_id: courseId });
    setBrochureCourseId(courseId);
  };

  const handleEnrollClick = (courseId?: string, source = 'unknown') => {
    trackEvent('click_enroll_now', {
      course_id: courseId ?? 'general',
      cta_source: source,
    });
    navigateToPage(courseId ? `enroll-${courseId}` : 'enroll');
  };

  const handleViewCourseClick = (courseId: string, source: string) => {
    trackEvent('click_view_course', {
      course_id: courseId,
      cta_source: source,
    });
    navigateToPage(`course-${courseId}`);
  };

  const renderContent = () => {
    if (activePage.startsWith('course-')) {
      const courseId = activePage.replace('course-', '');
      return (
        <div data-section="course-detail">
          <CourseDetailPage
            courseId={courseId}
            onBackHome={() => navigateToPage('home')}
            onEnroll={() => handleEnrollClick(courseId, 'course_detail')}
            onDownloadBrochure={() => handleOpenBrochure(courseId)}
          />
        </div>
      );
    }

    if (activePage.startsWith('enroll')) {
      const courseId = activePage.replace('enroll-', '');
      const defaultCourseId = courseId !== 'enroll' ? courseId : undefined;
      return (
        <div data-section="enrollment">
          <EnrollmentPage
            onBackHome={() => navigateToPage('home')}
            defaultCourseId={defaultCourseId}
          />
        </div>
      );
    }

    if (activePage === 'about') {
      return <div data-section="about"><AboutPage /></div>;
    }

    if (activePage === 'alumni') {
      return <div data-section="alumni"><AlumniPage onEnroll={() => handleEnrollClick(undefined, 'alumni')} /></div>;
    }

    if (activePage === 'services') {
      return <div data-section="services"><ServicesPage onNavigate={navigateToPage} /></div>;
    }

    if (activePage.startsWith('service-')) {
      const serviceId = activePage.replace('service-', '');
      return (
        <div data-section="service-detail">
          <ServiceDetailPage
            serviceId={serviceId}
            onBackHome={() => navigateToPage('home')}
            onNavigate={navigateToPage}
          />
        </div>
      );
    }

    if (activePage === 'faqs') {
      return (
        <div data-section="faqs">
          <FaqsPage onEnroll={() => handleEnrollClick(undefined, 'faqs')} />
        </div>
      );
    }

    if (activePage === 'blogs' || activePage.startsWith('blog-')) {
      return (
        <div data-section="blogs">
          <BlogsPage
            activePage={activePage}
            onOpenBlog={(blogPageId) => navigateToPage(blogPageId)}
            onBackToBlogs={() => navigateToPage('blogs')}
          />
        </div>
      );
    }

    if (activePage === 'payment') {
      return (
        <div className="page-wrapper container">
          <section className="content-section" style={{ padding: '3.5rem', textAlign: 'center' }}>
            <h2 style={{ fontSize: '2.25rem', marginBottom: '1.5rem', color: '#000000', fontWeight: '800' }}>
              Payment Page
            </h2>
            <p style={{ color: 'var(--text-secondary)', fontSize: '1.15rem', marginBottom: '2.5rem', fontWeight: '300' }}>
              Continue to the secure DV Analytics payment form.
            </p>
            <a className="btn btn-primary" href={paymentPageUrl}>
              Open Payment Page
            </a>
          </section>
        </div>
      );
    }

    if (activePage === 'upcoming-batches') {
      return (
        <div data-section="upcoming-batches">
          <UpcomingBatchesPage
            onNavigate={navigateToPage}
            onOpenGetACallModal={() => {
              const btn = document.querySelector('.get-call-btn-trigger') as HTMLButtonElement | null;
              if (btn) btn.click();
            }}
          />
        </div>
      );
    }

    if (activePage === 'apply-job') {
      return (
        <div data-section="apply-job">
          <ApplyJobPage onBackHome={() => navigateToPage('home')} />
        </div>
      );
    }

    if (activePage === 'workshop-fde') {
      return (
        <div data-section="workshop-fde">
          <FdeWorkshopPage onNavigateHome={() => navigateToPage('home')} />
        </div>
      );
    }

    if (activePage === 'not-found') {
      return (
        <div className="page-wrapper container">
          <section className="content-section" style={{ padding: '3.5rem', textAlign: 'center' }}>
            <h1 style={{ fontSize: '2.25rem', marginBottom: '1.5rem', color: '#000000', fontWeight: '800' }}>
              Page Not Found
            </h1>
            <p style={{ color: 'var(--text-secondary)', fontSize: '1.15rem', marginBottom: '2.5rem', fontWeight: '300' }}>
              The page you are looking for is not available.
            </p>
            <button className="btn btn-primary" onClick={() => navigateToPage('home')}>
              Back to Homepage
            </button>
          </section>
        </div>
      );
    }

    if (activePage.startsWith('lp-')) {
      return (
        <div data-section="seo-landing">
          <SeoLandingPage pageId={activePage} onNavigate={navigateToPage} />
        </div>
      );
    }

    if (activePage !== 'home' && activePage !== 'courses') {
      return (
        <div className="page-wrapper container">
          <section className="content-section" style={{ padding: '3.5rem', textAlign: 'center' }}>
            <h2 style={{ fontSize: '2.25rem', marginBottom: '1.5rem', color: '#000000', fontWeight: '800' }}>
              {activePage.charAt(0).toUpperCase() + activePage.slice(1)}
            </h2>
            <p style={{ color: 'var(--text-secondary)', fontSize: '1.15rem', marginBottom: '2.5rem', fontWeight: '300' }}>
              This section is currently under development.
            </p>
            <button className="btn btn-primary" onClick={() => navigateToPage('home')}>
              Back to Homepage
            </button>
          </section>
        </div>
      );
    }

    return (
      <div className="page-wrapper container">
        <section className="content-section" data-section="hero">
          <div className="hero-split">
            <div className="hero-left home-intro" ref={observeHomeIntro}>
              <div className="hero-desktop-heading-group">
                <HomeHeroHeadings />
                <p className="hero-program-summary">
                  Advance your career with DV Analytics’ Data Science &amp; AI Deployment Engineering Program. Master Python, SQL, Machine Learning, Generative AI, Agentic AI, Data Engineering, MLOps, and Cloud Deployment through real-world industry projects. Develop in-demand skills to build, deploy, and manage enterprise AI solutions and unlock high-growth career opportunities across industries.
                </p>
              </div>

              <div className="hero-desc hero-copy-block">
                <h2 className="hero-copy-title">Our Program</h2>
                <ul className="hero-expertise-list">
                  <li>Advanced Program in Industrial Data Science &amp; AI Deployment Engineering (APIDS)</li>
                  <li>AI Forward Deployment Engineering (AI FDE)</li>
                  <li>Advanced Program in Industrial Data Analytics with Gen AI &amp; Agentic AI (APIDA)</li>
                </ul>
              </div>

              <div className="hero-desc hero-copy-block hero-audience-block">
                <h2 className="hero-copy-title">Who Can Join?</h2>
                <p className="hero-audience-text">
                  <span>Freshers | Graduates (Technical &amp; Non-Technical)</span>
                  <span>Masters (Technical &amp; Non-Technical) | Working Professionals | Researchers | Entrepreneurs</span>
                </p>
                <div className="hero-cta-actions hero-cta-row-3">
                  <DemandSalaryExplorer />
                  <LearningPathExplorer />
                  <div className="hero-video-cta-wrap">
                    <button
                      type="button"
                      className="hero-watch-video-btn hero-row-video-btn"
                      onClick={() => window.dispatchEvent(new CustomEvent('dv:open-sample-videos-modal'))}
                      aria-label="Watch Class Sample Videos"
                    >
                      Sample Class Videos
                    </button>
                  </div>
                </div>

                <div className="hero-sample-trust-stack">
                  <div className="hero-rating-card" aria-label="4.8 Star Rating from 10,300+ Students Trained">
                    <div className="hero-rating-score">4.8</div>
                    <div className="hero-rating-details">
                      <div className="hero-rating-label">STAR RATING</div>
                      <div className="hero-rating-students">10,300+ Students Trained</div>
                    </div>
                    <div className="hero-rating-stars" aria-hidden="true">
                      <svg className="star-icon" width="17" height="17" viewBox="0 0 24 24" fill="currentColor">
                        <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                      </svg>
                      <svg className="star-icon" width="17" height="17" viewBox="0 0 24 24" fill="currentColor">
                        <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                      </svg>
                      <svg className="star-icon" width="17" height="17" viewBox="0 0 24 24" fill="currentColor">
                        <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                      </svg>
                      <svg className="star-icon" width="17" height="17" viewBox="0 0 24 24" fill="currentColor">
                        <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                      </svg>
                      <svg className="star-icon" width="17" height="17" viewBox="0 0 24 24">
                        <defs>
                          <linearGradient id="hero-star-grad-48">
                            <stop offset="80%" stopColor="currentColor" />
                            <stop offset="80%" stopColor="#e2e8f0" />
                          </linearGradient>
                        </defs>
                        <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" fill="url(#hero-star-grad-48)" />
                      </svg>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="hero-right">
              <div className="hero-image-container hero-image-container-home">
                <AnimatedHeroGraphic images={heroPosterImages} priority={true} />
              </div>
            </div>
          </div>

          <div className="hero-mobile-slideshow">
            <div className="hero-image-container">
              <AnimatedHeroGraphic images={heroPosterImages} />
            </div>
          </div>

          <div className="hero-cta-actions hero-cta-actions-mobile">
            <DemandSalaryExplorer className="demand-salary-explorer-mobile" />
            <LearningPathExplorer className="learning-path-explorer-mobile" />
            <div className="hero-sample-trust-stack hero-sample-trust-stack-mobile">
              <div className="hero-video-cta-wrap">
                <button
                  type="button"
                  className="hero-watch-video-btn"
                  onClick={() => window.dispatchEvent(new CustomEvent('dv:open-sample-videos-modal'))}
                  aria-label="Watch Class Sample Videos"
                >
                  Sample Class Videos
                </button>
              </div>

              <div className="hero-rating-card" aria-label="4.8 Star Rating from 10,300+ Students Trained">
                <div className="hero-rating-score">4.8</div>
                <div className="hero-rating-details">
                  <div className="hero-rating-label">STAR RATING</div>
                  <div className="hero-rating-students">10,300+ Students Trained</div>
                </div>
                <div className="hero-rating-stars" aria-hidden="true">
                  <svg className="star-icon" width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                  </svg>
                  <svg className="star-icon" width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                  </svg>
                  <svg className="star-icon" width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                  </svg>
                  <svg className="star-icon" width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
                  </svg>
                  <svg className="star-icon" width="16" height="16" viewBox="0 0 24 24">
                    <defs>
                      <linearGradient id="hero-mobile-star-grad-48">
                        <stop offset="80%" stopColor="currentColor" />
                        <stop offset="80%" stopColor="#e2e8f0" />
                      </linearGradient>
                    </defs>
                    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" fill="url(#hero-mobile-star-grad-48)" />
                  </svg>
                </div>
              </div>
            </div>
          </div>

          <StudentBenefitsAndGlance />

          <SampleVideoSection />
        </section>

        <KeyHighlightsSection />

        <HomeLearningRoadmap />

        <div id="programs-section" data-section="programs">
          <ProgramsSection onViewDetails={(courseId) => handleViewCourseClick(courseId, 'programs_section')} />
        </div>
        <div id="faculty-section" data-section="faculty">
          <FacultyVeteransSection variant="home" />
        </div>
        <div id="benefits-section" data-section="benefits">
          <BenefitsSection />
        </div>
        <div data-section="companies">
          <CompaniesSection />
        </div>
        <InsideClassroomsSection />
        <div data-section="google-reviews">
          <GoogleReviewsSection />
        </div>
        <div data-section="success-stories">
          <SuccessStories />
        </div>
        <div id="faqs-section" data-section="faqs">
          <FaqsPage onEnroll={() => handleEnrollClick(undefined, 'home_faqs')} isHomePage={true} />
        </div>
      </div>
    );
  };

  if (activePage === 'workshop-fde') {
    return (
      <Suspense fallback={<div className="route-loading" aria-label="Loading page content" />}>
        <FdeWorkshopPage onNavigateHome={() => navigateToPage('home')} />
      </Suspense>
    );
  }

  if (activePage === 'lp-apids') {
    return (
      <Suspense fallback={<div className="route-loading" aria-label="Loading page content" />}>
        <ApidsStoryLandingPage
          onNavigateHome={() => navigateToPage('home')}
          onRegistrationSuccess={() => navigateToPage('lp-apids-thank-you')}
        />
      </Suspense>
    );
  }

  if (activePage === 'lp-apida') {
    return (
      <Suspense fallback={<div className="route-loading" aria-label="Loading page content" />}>
        <ApidaStoryLandingPage
          onNavigateHome={() => navigateToPage('home')}
          onRegistrationSuccess={() => navigateToPage('lp-apida-thank-you')}
        />
      </Suspense>
    );
  }

  if (activePage === 'lp-fde') {
    return (
      <Suspense fallback={<div className="route-loading" aria-label="Loading page content" />}>
        <FdeStoryLandingPage
          onNavigateHome={() => navigateToPage('home')}
          onRegistrationSuccess={() => navigateToPage('lp-fde-thank-you')}
        />
      </Suspense>
    );
  }

  if (activePage === 'inbound-apids') {
    return (
      <Suspense fallback={<div className="route-loading" aria-label="Loading page content" />}>
        <InboundApidsLandingPage
          onNavigateHome={() => navigateToPage('home')}
          onRegistrationSuccess={() => navigateToPage('lp-apids-thank-you')}
        />
      </Suspense>
    );
  }

  if (activePage === 'inbound-apida') {
    return (
      <Suspense fallback={<div className="route-loading" aria-label="Loading page content" />}>
        <InboundApidaLandingPage
          onNavigateHome={() => navigateToPage('home')}
          onRegistrationSuccess={() => navigateToPage('lp-apida-thank-you')}
        />
      </Suspense>
    );
  }

  if (
    activePage === 'lp-apida-thank-you' ||
    activePage === 'lp-apids-thank-you' ||
    activePage === 'lp-fde-thank-you' ||
    activePage === 'lp-thank-you'
  ) {
    const tyCourseId =
      activePage === 'lp-apids-thank-you'
        ? 'apids'
        : activePage === 'lp-fde-thank-you'
        ? 'fde'
        : activePage === 'lp-apida-thank-you'
        ? 'apida'
        : undefined;
    return (
      <Suspense fallback={<div className="route-loading" aria-label="Loading page content" />}>
        <LandingThankYouPage courseId={tyCourseId} onNavigate={navigateToPage} />
      </Suspense>
    );
  }

  if (activePage === 'dashboard') {
    return (
      <Suspense fallback={<div className="route-loading" aria-label="Loading dashboard" />}>
        <TrackingDashboard onNavigateHome={() => navigateToPage('home')} />
      </Suspense>
    );
  }

  const handleBottomBannerRequestCall = () => {
    const existingForm = document.getElementById('admissions-query-form');
    if (existingForm) {
      existingForm.scrollIntoView({ behavior: 'smooth', block: 'start' });
      return;
    }

    pendingScrollToAdmissionsRef.current = true;
    const currentCourseId = activePage.startsWith('course-')
      ? activePage.replace('course-', '')
      : undefined;
    handleEnrollClick(currentCourseId, 'bottom_contact_banner');
  };

  return (
    <div ref={scrollRevealRef}>
      <div className="page-progress-bar" key={activePage}></div>
      <Header
        onNavClick={handleNavClick}
        activePage={activePage}
        onCourseEnrollClick={(courseId) => handleEnrollClick(courseId, 'header')}
        onCourseBrochureClick={handleOpenBrochure}
      />
      <ScrollContactBanner onRequestCall={handleBottomBannerRequestCall} />
      <main style={{ flexGrow: 1 }}>
        <div className="page-transition-wrapper" key={activePage}>
          <Suspense fallback={<div className="route-loading" aria-label="Loading page content" />}>
            {renderContent()}
          </Suspense>
        </div>
      </main>
      <Footer />
      <AauModal
        isOpen={isAauModalOpen}
        onClose={() => setIsAauModalOpen(false)}
        onSelectCourse={(courseId) => {
          setIsAauModalOpen(false);
          navigateToPage(`course-${courseId}`);
        }}
      />
      <BrochureLeadModal
        isOpen={Boolean(brochureCourseId)}
        courseId={brochureCourseId}
        onClose={() => setBrochureCourseId(null)}
      />
      <GetACallButton />
    </div>
  );
}

export default App;

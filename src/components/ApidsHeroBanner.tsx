import React from 'react';
import type { CourseMeta } from '../data/courseMeta';
import type { CourseRoadmapKey } from './landing/CourseRoadmapFlowchart';
import { LearningPathExplorer } from './LearningPathExplorer';
import './ApidsHeroBanner.css';

interface ApidsHeroBannerProps {
  courseId?: CourseRoadmapKey;
  courseMeta?: CourseMeta;
  onBackHome?: () => void;
  onDownloadBrochure?: () => void;
}

interface HeroCourseConfig {
  crumb: string;
  titlePrefix: string;
  titleHighlight: string;
  titleSuffix: string;
  description: string;
  ariaLabel: string;
  statusText: string;
  haloText: string;
  pillText: string;
  donutLabel: string;
  stackLabels: [string, string, string, string, string];
}

const HERO_CONFIGS: Record<CourseRoadmapKey, HeroCourseConfig> = {
  apids: {
    crumb: 'APIDS',
    titlePrefix: 'Advanced Program in ',
    titleHighlight: 'Industrial Data Science',
    titleSuffix: ' with AI Deployment Engineering (APIDS)',
    description:
      'Learn to build, deploy and monitor AI solutions through hands-on industry projects.',
    ariaLabel:
      'Advanced Program in Industrial Data Science with AI Deployment Engineering (APIDS)',
    statusText: 'MODEL LIVE',
    haloText: 'AI',
    pillText: 'AI Pipeline Ready',
    donutLabel: '96%',
    stackLabels: ['Python', 'SQL & ETL', 'Machine Learning', 'Gen AI & Agents', 'Cloud & MLOps'],
  },
  apida: {
    crumb: 'APIDA',
    titlePrefix: 'Advanced Program in ',
    titleHighlight: 'Data Analytics',
    titleSuffix: ' with Gen AI & Agentic AI (APIDA)',
    description:
      'Master Excel, SQL, Power BI, Tableau, Python and AI-powered analytics through hands-on business intelligence projects.',
    ariaLabel:
      'Advanced Program in Data Analytics with Gen AI and Agentic AI (APIDA)',
    statusText: 'BI LIVE',
    haloText: 'BI',
    pillText: 'BI Dashboard Live',
    donutLabel: '94%',
    stackLabels: ['Excel + AI', 'SQL & SAS', 'Power BI / Tableau', 'Python Analytics', 'Gen AI & Agents'],
  },
  fde: {
    crumb: 'FDE',
    titlePrefix: 'AI Forward ',
    titleHighlight: 'Deployment Engineering',
    titleSuffix: ' Program (FDE)',
    description:
      'Design, build, integrate and deploy production AI agents, RAG systems and enterprise workflows in the cloud.',
    ariaLabel: 'AI Forward Deployment Engineering Program (FDE)',
    statusText: 'AGENTS LIVE',
    haloText: 'FDE',
    pillText: 'Production AI Live',
    donutLabel: '99%',
    stackLabels: ['Python & APIs', 'RAG & LLMs', 'AI Agents', 'Docker & K8s', 'Cloud & LLMOps'],
  },
};

export const ApidsHeroBanner: React.FC<ApidsHeroBannerProps> = ({
  courseId = 'apids',
  courseMeta,
  onBackHome,
  onDownloadBrochure,
}) => {
  const cfg = HERO_CONFIGS[courseId] || HERO_CONFIGS.apids;

  const handleBreadcrumbHome = (event: React.MouseEvent<HTMLAnchorElement>) => {
    if (!onBackHome) return;
    event.preventDefault();
    onBackHome();
  };

  return (
    <section
      className="apids-hero-banner"
      aria-label={cfg.ariaLabel}
    >
      <div className="apids-hero-ambient-glow" aria-hidden="true" />

      <div className="apids-hero-inner">
        {/* Left Column: Breadcrumb, Title, Description, Side-by-Side CTAs */}
        <div className="apids-hero-copy">
          <nav className="apids-hero-breadcrumb" aria-label="Breadcrumb">
            <a href="/" onClick={handleBreadcrumbHome}>
              Home
            </a>
            <span aria-hidden="true">/</span>
            <a href="/#courses" onClick={handleBreadcrumbHome}>
              Courses
            </a>
            <span aria-hidden="true">/</span>
            <span className="apids-hero-breadcrumb-current" aria-current="page">
              {cfg.crumb}
            </span>
          </nav>

          <h1 className="apids-hero-title">
            {cfg.titlePrefix}
            <span className="apids-hero-highlight">{cfg.titleHighlight}</span>
            {cfg.titleSuffix}
          </h1>

          <p className="apids-hero-desc">{cfg.description}</p>

          <div className="apids-hero-actions">
            <LearningPathExplorer
              course={courseId}
              showDetailCards={true}
              className="apids-hero-learning-path"
            />

            <button
              type="button"
              className="apids-hero-brochure-btn"
              onClick={onDownloadBrochure}
              disabled={!courseMeta?.brochurePath}
            >
              <svg
                width="17"
                height="17"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.4"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                <polyline points="7 10 12 15 17 10" />
                <line x1="12" y1="15" x2="12" y2="3" />
              </svg>
              <span>{courseMeta?.brochurePath ? 'Download Brochure' : 'Brochure Coming Soon'}</span>
            </button>
          </div>
        </div>

        {/* Right Column: Seamless Blended Course Artwork (Laptop Model Dashboard + Python + SQL + Cloud Deployment) */}
        <div className="apids-hero-artwork" aria-hidden="true">
          <svg
            viewBox="0 0 640 430"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="apids-hero-scene-svg"
          >
            <defs>
              <radialGradient id="apidsStageGlow" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#60A5FA" stopOpacity="0.45" />
                <stop offset="55%" stopColor="#93C5FD" stopOpacity="0.16" />
                <stop offset="100%" stopColor="#DBEAFE" stopOpacity="0" />
              </radialGradient>
              <linearGradient id="apidsStageDisc" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.45" />
                <stop offset="50%" stopColor="#FFFFFF" stopOpacity="0.92" />
                <stop offset="100%" stopColor="#E0ECFF" stopOpacity="0.55" />
              </linearGradient>
              <linearGradient id="apidsScreenBg" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#091B3A" />
                <stop offset="55%" stopColor="#112A5A" />
                <stop offset="100%" stopColor="#1A3A7A" />
              </linearGradient>
              <linearGradient id="apidsLaptopBase" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#CBD5E1" />
                <stop offset="50%" stopColor="#F8FAFC" />
                <stop offset="100%" stopColor="#94A3B8" />
              </linearGradient>
              <linearGradient id="apidsCyanBar" x1="0%" y1="100%" x2="0%" y2="0%">
                <stop offset="0%" stopColor="#2563EB" />
                <stop offset="100%" stopColor="#38BDF8" />
              </linearGradient>
              <linearGradient id="apidsCurveFill" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.48" />
                <stop offset="100%" stopColor="#38BDF8" stopOpacity="0" />
              </linearGradient>
              <linearGradient id="apidsSqlBody" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#3B82F6" />
                <stop offset="48%" stopColor="#93C5FD" />
                <stop offset="100%" stopColor="#1D4ED8" />
              </linearGradient>
              <linearGradient id="apidsCloudGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#38BDF8" />
                <stop offset="100%" stopColor="#2563EB" />
              </linearGradient>
              <linearGradient id="apidsStackGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#93B4E8" stopOpacity="0.92" />
                <stop offset="100%" stopColor="#DCE8FC" stopOpacity="0.95" />
              </linearGradient>
              <filter id="apidsSoftShadow" x="-18%" y="-18%" width="136%" height="146%">
                <feDropShadow dx="0" dy="14" stdDeviation="14" floodColor="#1E3A8A" floodOpacity="0.18" />
              </filter>
              <filter id="apidsTileShadow" x="-25%" y="-25%" width="150%" height="160%">
                <feDropShadow dx="0" dy="10" stdDeviation="10" floodColor="#0F172A" floodOpacity="0.16" />
              </filter>
            </defs>

            {/* Ambient radial halo behind artwork so it melts into the blue banner */}
            <ellipse cx="345" cy="215" rx="275" ry="185" fill="url(#apidsStageGlow)" />

            {/* Subtle rising analytics bars + trend arrow behind laptop */}
            <g opacity="0.65">
              <rect x="360" y="102" width="16" height="58" rx="4" fill="#60A5FA" fillOpacity="0.35" />
              <rect x="384" y="88" width="16" height="72" rx="4" fill="#60A5FA" fillOpacity="0.45" />
              <rect x="408" y="72" width="16" height="88" rx="4" fill="#38BDF8" fillOpacity="0.55" />
              <rect x="432" y="56" width="16" height="104" rx="4" fill="#38BDF8" fillOpacity="0.65" />
              <path d="M276 122C325 112 372 92 444 44" stroke="#FFFFFF" strokeWidth="3.5" strokeLinecap="round" />
              <path d="M432 42L446 43L442 57" stroke="#FFFFFF" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
            </g>

            {/* Glowing AI Neural Network Halo on upper-right */}
            <g opacity="0.88" className="apids-float-slow">
              <circle cx="515" cy="128" r="56" fill="#1D4ED8" fillOpacity="0.12" stroke="#60A5FA" strokeWidth="1.4" strokeDasharray="4 5" />
              <circle cx="515" cy="128" r="38" fill="#0B2250" fillOpacity="0.88" stroke="#38BDF8" strokeWidth="1.8" />
              <line x1="477" y1="108" x2="458" y2="92" stroke="#60A5FA" strokeWidth="1.6" />
              <line x1="553" y1="108" x2="572" y2="92" stroke="#60A5FA" strokeWidth="1.6" />
              <line x1="555" y1="146" x2="574" y2="158" stroke="#60A5FA" strokeWidth="1.6" />
              <circle cx="458" cy="92" r="4" fill="#38BDF8" />
              <circle cx="572" cy="92" r="4" fill="#38BDF8" />
              <circle cx="574" cy="158" r="4" fill="#38BDF8" />
              <rect x="495" y="110" width="40" height="36" rx="8" fill="#0F2C6B" stroke="#38BDF8" strokeWidth="2" />
              <text x="515" y="135" textAnchor="middle" fill="#FFFFFF" fontSize={cfg.haloText.length > 2 ? '15' : '19'} fontWeight="900" fontFamily="Inter, sans-serif">{cfg.haloText}</text>
            </g>

            {/* Luminous Circular Stage Disc at base */}
            <ellipse cx="332" cy="348" rx="258" ry="44" fill="url(#apidsStageDisc)" stroke="#FFFFFF" strokeWidth="2" strokeOpacity="0.85" />
            <ellipse cx="332" cy="356" rx="236" ry="30" fill="#2563EB" fillOpacity="0.08" />

            {/* Left Layered Learning Stack (all 5 labels 100% clear of laptop & foreground tiles) */}
            <g filter="url(#apidsSoftShadow)">
              <rect x="28" y="252" width="194" height="26" rx="7" fill="url(#apidsStackGrad)" stroke="#FFFFFF" strokeWidth="1.4" />
              <circle cx="42" cy="265" r="3.5" fill="#EF5323" />
              <text x="52" y="269" fill="#051F40" fontSize="10.5" fontWeight="700" fontFamily="Inter, sans-serif">{cfg.stackLabels[4]}</text>

              <rect x="36" y="222" width="186" height="26" rx="7" fill="url(#apidsStackGrad)" stroke="#FFFFFF" strokeWidth="1.4" />
              <circle cx="50" cy="235" r="3.5" fill="#1D4ED8" />
              <text x="60" y="239" fill="#051F40" fontSize="10.5" fontWeight="700" fontFamily="Inter, sans-serif">{cfg.stackLabels[3]}</text>

              <rect x="46" y="192" width="176" height="26" rx="7" fill="url(#apidsStackGrad)" stroke="#FFFFFF" strokeWidth="1.4" />
              <circle cx="60" cy="205" r="3.5" fill="#EF5323" />
              <text x="70" y="209" fill="#051F40" fontSize="10.5" fontWeight="700" fontFamily="Inter, sans-serif">{cfg.stackLabels[2]}</text>

              <rect x="60" y="162" width="162" height="26" rx="7" fill="url(#apidsStackGrad)" stroke="#FFFFFF" strokeWidth="1.4" />
              <circle cx="74" cy="175" r="3.5" fill="#1D4ED8" />
              <text x="84" y="179" fill="#051F40" fontSize="10.5" fontWeight="700" fontFamily="Inter, sans-serif">{cfg.stackLabels[1]}</text>

              <rect x="72" y="132" width="150" height="26" rx="7" fill="url(#apidsStackGrad)" stroke="#FFFFFF" strokeWidth="1.4" />
              <circle cx="86" cy="145" r="3.5" fill="#EF5323" />
              <text x="96" y="149" fill="#051F40" fontSize="10.5" fontWeight="700" fontFamily="Inter, sans-serif">{cfg.stackLabels[0]}</text>
            </g>

            {/* Centerpiece Modern Laptop with Live AI Model Dashboard */}
            <g filter="url(#apidsSoftShadow)" transform="translate(6, 0)">
              {/* Outer Aluminum Lid */}
              <rect x="206" y="114" width="270" height="186" rx="14" fill="#0F172A" stroke="#64748B" strokeWidth="2.5" />
              {/* Inner Dashboard Screen */}
              <rect x="216" y="124" width="250" height="166" rx="8" fill="url(#apidsScreenBg)" />

              {/* Window Chrome + Model Live Status */}
              <circle cx="229" cy="136" r="3" fill="#EF5323" />
              <circle cx="239" cy="136" r="3" fill="#FACC15" />
              <circle cx="249" cy="136" r="3" fill="#22C55E" />
              <rect x="368" y="130" width="88" height="14" rx="7" fill="#0F3B5C" stroke="#22C55E" strokeWidth="1" />
              <circle cx="378" cy="137" r="3" fill="#22C55E" />
              <text x="386" y="140.5" fill="#A7F3D0" fontSize="7.3" fontWeight="700" fontFamily="Inter, sans-serif">{cfg.statusText}</text>

              {/* Top-Left Card: Scatter Plot */}
              <rect x="226" y="150" width="112" height="60" rx="6" fill="#0C234B" stroke="#1E40AF" strokeWidth="1" />
              <line x1="236" y1="200" x2="328" y2="200" stroke="#334155" strokeWidth="1" />
              <line x1="236" y1="160" x2="236" y2="200" stroke="#334155" strokeWidth="1" />
              <circle cx="248" cy="192" r="2.6" fill="#38BDF8" />
              <circle cx="258" cy="186" r="2.6" fill="#38BDF8" />
              <circle cx="268" cy="188" r="2.6" fill="#60A5FA" />
              <circle cx="276" cy="179" r="2.6" fill="#38BDF8" />
              <circle cx="288" cy="174" r="2.6" fill="#A78BFA" />
              <circle cx="298" cy="176" r="2.6" fill="#38BDF8" />
              <circle cx="308" cy="167" r="2.8" fill="#EF5323" />
              <circle cx="319" cy="163" r="2.8" fill="#38BDF8" />
              <path d="M242 195L324 161" stroke="#38BDF8" strokeWidth="1.4" strokeDasharray="3 3" opacity="0.85" />

              {/* Top-Right Card: Donut Accuracy Metric */}
              <rect x="346" y="150" width="110" height="60" rx="6" fill="#0C234B" stroke="#1E40AF" strokeWidth="1" />
              <circle cx="376" cy="180" r="18" stroke="#1E3A8A" strokeWidth="6" fill="none" />
              <circle cx="376" cy="180" r="18" stroke="#38BDF8" strokeWidth="6" strokeDasharray="90 28" strokeLinecap="round" fill="none" transform="rotate(-90 376 180)" />
              <circle cx="376" cy="180" r="18" stroke="#EF5323" strokeWidth="6" strokeDasharray="24 94" strokeLinecap="round" fill="none" transform="rotate(195 376 180)" />
              <text x="376" y="183" textAnchor="middle" fill="#FFFFFF" fontSize="8.5" fontWeight="800" fontFamily="Inter, sans-serif">{cfg.donutLabel}</text>
              <rect x="404" y="166" width="42" height="5" rx="2.5" fill="#60A5FA" />
              <rect x="404" y="177" width="32" height="5" rx="2.5" fill="#A78BFA" />
              <rect x="404" y="188" width="36" height="5" rx="2.5" fill="#EF5323" />

              {/* Bottom-Left Card: Model Feature Importance Bars */}
              <rect x="226" y="218" width="112" height="62" rx="6" fill="#0C234B" stroke="#1E40AF" strokeWidth="1" />
              <rect x="238" y="250" width="11" height="22" rx="2.5" fill="url(#apidsCyanBar)" />
              <rect x="254" y="240" width="11" height="32" rx="2.5" fill="url(#apidsCyanBar)" />
              <rect x="270" y="246" width="11" height="26" rx="2.5" fill="url(#apidsCyanBar)" />
              <rect x="286" y="232" width="11" height="40" rx="2.5" fill="url(#apidsCyanBar)" />
              <rect x="302" y="238" width="11" height="34" rx="2.5" fill="#EF5323" />
              <rect x="318" y="226" width="11" height="46" rx="2.5" fill="url(#apidsCyanBar)" />

              {/* Bottom-Right Card: Deployment Latency / Drift Wave */}
              <rect x="346" y="218" width="110" height="62" rx="6" fill="#0C234B" stroke="#1E40AF" strokeWidth="1" />
              <path d="M354 268C366 254 374 260 386 246C398 232 408 248 422 238C434 230 442 236 450 228V272H354V268Z" fill="url(#apidsCurveFill)" />
              <path d="M354 268C366 254 374 260 386 246C398 232 408 248 422 238C434 230 442 236 450 228" stroke="#38BDF8" strokeWidth="2.4" strokeLinecap="round" fill="none" />

              {/* Sleek Laptop Deck */}
              <path d="M180 302H502L518 318C520 320 518 324 514 324H168C164 324 162 320 164 318L180 302Z" fill="url(#apidsLaptopBase)" stroke="#94A3B8" strokeWidth="1.2" />
              <rect x="308" y="305" width="66" height="5" rx="2.5" fill="#94A3B8" />
            </g>

            {/* Course-Specific Foreground Floating Tool Tiles */}
            {courseId === 'apida' ? (
              <>
                <g filter="url(#apidsTileShadow)" className="apids-float-mid">
                  <rect x="124" y="292" width="76" height="76" rx="18" fill="#FFFFFF" stroke="#DBEAFE" strokeWidth="2" />
                  <image href="/tools/excel.png" x="140" y="305" width="44" height="44" preserveAspectRatio="xMidYMid meet" />
                  <text x="162" y="361" textAnchor="middle" fill="#051F40" fontSize="9.5" fontWeight="800" fontFamily="Inter, sans-serif">Excel + AI</text>
                </g>

                <g filter="url(#apidsTileShadow)" className="apids-float-slow">
                  <rect x="212" y="300" width="76" height="76" rx="18" fill="#FFFFFF" stroke="#DBEAFE" strokeWidth="2" />
                  <image href="/tools/power-bi.svg" x="230" y="312" width="40" height="42" preserveAspectRatio="xMidYMid meet" />
                  <text x="250" y="368" textAnchor="middle" fill="#051F40" fontSize="9.5" fontWeight="800" fontFamily="Inter, sans-serif">Power BI</text>
                </g>

                <g filter="url(#apidsTileShadow)" className="apids-float-mid">
                  <rect x="462" y="254" width="122" height="84" rx="18" fill="#FFFFFF" stroke="#DBEAFE" strokeWidth="2" />
                  <image href="/tools/tableau.svg" x="501" y="263" width="44" height="44" preserveAspectRatio="xMidYMid meet" />
                  <text x="523" y="319" textAnchor="middle" fill="#051F40" fontSize="10.5" fontWeight="800" fontFamily="Inter, sans-serif">Tableau &amp; BI</text>
                  <text x="523" y="331" textAnchor="middle" fill="#475569" fontSize="8.2" fontWeight="600" fontFamily="Inter, sans-serif">Dashboards • SQL</text>
                </g>
              </>
            ) : courseId === 'fde' ? (
              <>
                <g filter="url(#apidsTileShadow)" className="apids-float-mid">
                  <rect x="124" y="292" width="76" height="76" rx="18" fill="#FFFFFF" stroke="#DBEAFE" strokeWidth="2" />
                  <image href="/tools/fastapi.svg" x="141" y="305" width="42" height="42" preserveAspectRatio="xMidYMid meet" />
                  <text x="162" y="361" textAnchor="middle" fill="#051F40" fontSize="9.5" fontWeight="800" fontFamily="Inter, sans-serif">FastAPI</text>
                </g>

                <g filter="url(#apidsTileShadow)" className="apids-float-slow">
                  <rect x="212" y="300" width="76" height="76" rx="18" fill="#FFFFFF" stroke="#DBEAFE" strokeWidth="2" />
                  <image href="/tools/docker.svg" x="229" y="312" width="42" height="42" preserveAspectRatio="xMidYMid meet" />
                  <text x="250" y="368" textAnchor="middle" fill="#051F40" fontSize="9.5" fontWeight="800" fontFamily="Inter, sans-serif">Docker</text>
                </g>

                <g filter="url(#apidsTileShadow)" className="apids-float-mid">
                  <rect x="462" y="254" width="122" height="84" rx="18" fill="#FFFFFF" stroke="#DBEAFE" strokeWidth="2" />
                  <image href="/tools/kubernetes.svg" x="501" y="263" width="44" height="44" preserveAspectRatio="xMidYMid meet" />
                  <text x="523" y="319" textAnchor="middle" fill="#051F40" fontSize="10.5" fontWeight="800" fontFamily="Inter, sans-serif">Cloud Agents</text>
                  <text x="523" y="331" textAnchor="middle" fill="#475569" fontSize="8.2" fontWeight="600" fontFamily="Inter, sans-serif">RAG • K8s • Cloud</text>
                </g>
              </>
            ) : (
              <>
                <g filter="url(#apidsTileShadow)" className="apids-float-mid">
                  <rect x="124" y="292" width="76" height="76" rx="18" fill="#FFFFFF" stroke="#DBEAFE" strokeWidth="2" />
                  <g transform="translate(141, 309) scale(0.42)">
                    <path fill="#387EB8" d="M54.9 6.5c-24.6 0-23.1 10.7-23.1 10.7l.03 11.1h23.5v3.3H22.5S6.5 29.8 6.5 55s14 24.3 14 24.3h8.3V67.6s-.45-14 13.8-14h23.8s13.4.2 13.4-12.9V19.6S81.8 6.5 54.9 6.5zM41.7 14.1a4.3 4.3 0 1 1 0 8.6 4.3 4.3 0 0 1 0-8.6z" />
                    <path fill="#FFC331" d="M55.1 103.5c24.6 0 23.1-10.7 23.1-10.7l-.03-11.1H54.7v-3.3h32.8s16 1.8 16-23.4-14-24.3-14-24.3h-8.3v11.7s.45 14-13.8 14H43.6s-13.4-.2-13.4 12.9v21.1s-2 13.1 24.9 13.1zm13.2-7.6a4.3 4.3 0 1 1 0-8.6 4.3 4.3 0 0 1 0 8.6z" />
                  </g>
                </g>

                <g filter="url(#apidsTileShadow)" className="apids-float-slow">
                  <rect x="212" y="300" width="76" height="76" rx="18" fill="#FFFFFF" stroke="#DBEAFE" strokeWidth="2" />
                  <path d="M230 324V352C230 357 239 361 250 361C261 361 270 357 270 352V324H230Z" fill="url(#apidsSqlBody)" />
                  <ellipse cx="250" cy="324" rx="20" ry="7" fill="#BFDBFE" stroke="#2563EB" strokeWidth="1.6" />
                  <path d="M230 334C230 339 239 343 250 343C261 343 270 339 270 334" stroke="#E0F2FE" strokeWidth="2.2" fill="none" />
                  <path d="M230 344C230 349 239 353 250 353C261 353 270 349 270 344" stroke="#E0F2FE" strokeWidth="2.2" fill="none" />
                  <text x="250" y="371" textAnchor="middle" fill="#051F40" fontSize="10" fontWeight="800" fontFamily="Inter, sans-serif">SQL</text>
                </g>

                <g filter="url(#apidsTileShadow)" className="apids-float-mid">
                  <rect x="462" y="254" width="122" height="84" rx="18" fill="#FFFFFF" stroke="#DBEAFE" strokeWidth="2" />
                  <path d="M505 296H539C546 296 551 291 551 284.5C551 278.6 546.6 273.8 540.9 273.1C539 264.9 531.7 259 523 259C513.5 259 505.7 266.1 504.7 275.3C498.7 276.2 494 281.4 494 287.7C494 292.3 499 296 505 296Z" fill="url(#apidsCloudGrad)" />
                  <path d="M523 288V273M517 279L523 273L529 279" stroke="#FFFFFF" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
                  <text x="523" y="315" textAnchor="middle" fill="#051F40" fontSize="10.5" fontWeight="800" fontFamily="Inter, sans-serif">Cloud Deploy</text>
                  <text x="523" y="328" textAnchor="middle" fill="#475569" fontSize="8.2" fontWeight="600" fontFamily="Inter, sans-serif">AWS • Azure • Docker</text>
                </g>
              </>
            )}

            {/* Foreground-Right Floating Pill: Live Pipeline Status (generous inner padding) */}
            <g filter="url(#apidsTileShadow)">
              <rect x="302" y="330" width="148" height="36" rx="12" fill="#051F40" stroke="#1E3A8A" strokeWidth="1.2" />
              <circle cx="320" cy="348" r="4.5" fill="#22C55E" />
              <text x="332" y="351.5" fill="#FFFFFF" fontSize="10" fontWeight="700" fontFamily="Inter, sans-serif">{cfg.pillText}</text>
            </g>
          </svg>
        </div>
      </div>
    </section>
  );
};

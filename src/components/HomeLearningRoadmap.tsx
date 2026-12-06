import React, { useEffect, useId, useRef, useState } from 'react';
import './HomeLearningRoadmap.css';

interface RoadmapStep {
  order: number;
  badge?: string;
  title: string;
  subtitle: string;
  phase: 1 | 2 | 3 | 4;
  isOutcome?: boolean;
  cloudLogos?: boolean;
  icon: React.ReactNode;
}

const OpenAILogoSvg = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="hlr-logo-openai">
    <path d="M22.2819 9.8211a5.9847 5.9847 0 0 0-.5157-4.9108 6.0462 6.0462 0 0 0-6.5098-2.9A6.0651 6.0651 0 0 0 4.9807 4.1818a5.9847 5.9847 0 0 0-3.9977 2.9 6.0462 6.0462 0 0 0 .7427 7.0966 5.98 5.98 0 0 0 .511 4.9107 6.051 6.051 0 0 0 6.5146 2.9001A5.9847 5.9847 0 0 0 13.2599 24a6.0557 6.0557 0 0 0 5.7718-4.2058 5.9894 5.9894 0 0 0 3.9977-2.9001 6.0557 6.0557 0 0 0-.7475-7.0729zm-9.022 12.6081a4.4755 4.4755 0 0 1-2.8764-1.0408l.1419-.0804 4.7783-2.7582a.7948.7948 0 0 0 .3927-.6813v-6.7369l2.02 1.1686a.071.071 0 0 1 .038.052v5.5826a4.504 4.504 0 0 1-4.4945 4.4944zm-9.6607-4.1254a4.4708 4.4708 0 0 1-.5346-3.0137l.142.0852 4.783 2.7582a.7712.7712 0 0 0 .7806 0l5.8428-3.3685v2.3324a.0804.0804 0 0 1-.0332.0615L9.74 19.9502a4.4992 4.4992 0 0 1-6.1408-1.6464zM2.3408 7.8956a4.485 4.485 0 0 1 2.3655-1.9728V11.6a.7664.7664 0 0 0 .3879.6765l5.8144 3.3543-2.0201 1.1685a.0757.0757 0 0 1-.071 0l-4.8303-2.7865A4.504 4.504 0 0 1 2.3408 7.872zm16.5963 3.8558L13.1038 8.364 15.1192 7.2a.0757.0757 0 0 1 .071 0l4.8303 2.7913a4.4944 4.4944 0 0 1-.6765 8.1042v-5.6772a.79.79 0 0 0-.407-.667zm2.0107-3.0231l-.142-.0852-4.7735-2.7818a.7759.7759 0 0 0-.7854 0L9.409 9.2297V6.8974a.0662.0662 0 0 1 .0284-.0615l4.8303-2.7866a4.4992 4.4992 0 0 1 6.6802 4.66zM8.3065 12.863l-2.02-1.1638a.0804.0804 0 0 1-.038-.0567V6.0742a4.4992 4.4992 0 0 1 7.3757-3.4537l-.142.0805L8.704 5.459a.7948.7948 0 0 0-.3927.6813zm1.0976-2.3654l2.602-1.4998 2.6069 1.4998v2.9994l-2.5974 1.4997-2.6067-1.4997Z" />
  </svg>
);

const PHASE_1_STEPS: RoadmapStep[] = [
  {
    order: 1,
    badge: '01',
    title: 'Excel + AI',
    subtitle: 'Data • Automation • Analytics',
    phase: 1,
    icon: (
      <div className="hlr-logo-pair">
        <img src="/tools/excel.png" alt="Microsoft Excel" className="hlr-logo-img" loading="lazy" />
        <OpenAILogoSvg />
      </div>
    ),
  },
  {
    order: 2,
    badge: '02',
    title: 'SQL',
    subtitle: 'Query • Transform • Data Management',
    phase: 1,
    icon: (
      /* Official Microsoft SQL Server red-and-silver wireframe cone emblem */
      <svg viewBox="12 5 40 46" fill="none" xmlns="http://www.w3.org/2000/svg" className="hlr-logo-svg">
        <path d="M16 7C25 11 40 12 49 16C43 22 31 24 21 29C14 33 12 39 19 45C25 50 37 49 41 44" stroke="#CC292B" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M20 9L38 45M26 11L32 47M33 12L25 46M40 14L19 43M46 16L15 39" stroke="#94A3B8" strokeWidth="1.4" strokeLinecap="round" />
        <path d="M17 16C26 17 37 18 46 21M16 24C25 24 36 25 43 28M15 33C23 32 33 33 41 36M17 41C24 41 33 41 39 43" stroke="#CC292B" strokeWidth="1.5" strokeLinecap="round" />
        <ellipse cx="32" cy="11.5" rx="16" ry="4.2" stroke="#CC292B" strokeWidth="2.2" fill="#FEF2F2" fillOpacity="0.45" />
      </svg>
    ),
  },
  {
    order: 3,
    badge: '03',
    title: 'Power BI',
    subtitle: 'Dashboards • BI Visualisation',
    phase: 1,
    icon: (
      <img src="/tools/power-bi.svg" alt="Microsoft Power BI" className="hlr-logo-img hlr-logo-single" loading="lazy" />
    ),
  },
  {
    order: 4,
    badge: '04',
    title: 'SAS',
    subtitle: 'Statistics • Advanced Analytics',
    phase: 1,
    icon: (
      <img src="/tools/sas.png" alt="SAS" className="hlr-logo-img hlr-logo-wide" loading="lazy" />
    ),
  },
  {
    order: 5,
    badge: '05',
    title: 'Python',
    subtitle: 'EDA • DSA • Analytics',
    phase: 1,
    icon: (
      /* Official Python two-tone logo */
      <svg viewBox="5 5 100 100" xmlns="http://www.w3.org/2000/svg" className="hlr-logo-svg">
        <defs>
          <linearGradient id="hlrPyBlue" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#387EB8" />
            <stop offset="100%" stopColor="#366994" />
          </linearGradient>
          <linearGradient id="hlrPyYellow" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FFE052" />
            <stop offset="100%" stopColor="#FFC331" />
          </linearGradient>
        </defs>
        <path fill="url(#hlrPyBlue)" d="M54.9 6.5c-24.6 0-23.1 10.7-23.1 10.7l.03 11.1h23.5v3.3H22.5S6.5 29.8 6.5 55s14 24.3 14 24.3h8.3V67.6s-.45-14 13.8-14h23.8s13.4.2 13.4-12.9V19.6S81.8 6.5 54.9 6.5zM41.7 14.1a4.3 4.3 0 1 1 0 8.6 4.3 4.3 0 0 1 0-8.6z" />
        <path fill="url(#hlrPyYellow)" d="M55.1 103.5c24.6 0 23.1-10.7 23.1-10.7l-.03-11.1H54.7v-3.3h32.8s16 1.8 16-23.4-14-24.3-14-24.3h-8.3v11.7s.45 14-13.8 14H43.6s-13.4-.2-13.4 12.9v21.1s-2 13.1 24.9 13.1zm13.2-7.6a4.3 4.3 0 1 1 0-8.6 4.3 4.3 0 0 1 0 8.6z" />
      </svg>
    ),
  },
];

const PHASE_2_STEPS: RoadmapStep[] = [
  {
    order: 6,
    badge: '06',
    title: 'Machine Learning',
    subtitle: 'Predict • Classify • Forecast',
    phase: 2,
    icon: (
      /* Official scikit-learn logo */
      <svg viewBox="0 4.5 21.5 15" xmlns="http://www.w3.org/2000/svg" className="hlr-logo-svg hlr-logo-sklearn">
        <path fill="#3499CD" d="M3.116 10.806c-.863-.016-1.67.263-2.261.854-1.352 1.352-1.07 3.827.631 5.527 1.7 1.701 4.95 1.21 5.527.632.467-.466 1.07-3.827-.631-5.527-.957-.957-2.158-1.465-3.267-1.486z" />
        <path fill="#F7931E" d="M15.601 5.53c-1.91.035-3.981.91-5.63 2.56-2.93 2.93-2.083 8.53-1.088 9.525.805.804 6.595 1.843 9.526-1.088 2.93-2.93 2.66-8.04.888-9.812-1.019-1.02-2.209-1.214-3.696-1.185z" />
        <text x="15.2" y="12.2" textAnchor="middle" fontSize="3.4" fontWeight="700" fill="#111827" fontFamily="Inter, sans-serif">scikit</text>
        <text x="15.2" y="15.7" textAnchor="middle" fontSize="4.1" fontWeight="900" fill="#111827" fontFamily="Inter, sans-serif">learn</text>
      </svg>
    ),
  },
  {
    order: 7,
    badge: '07',
    title: 'Deep Learning',
    subtitle: 'Neural Networks • Computer Vision • NLP',
    phase: 2,
    icon: (
      /* Official TensorFlow orange isometric TF logo */
      <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" className="hlr-logo-svg">
        <path fill="#FF6F00" d="M1.292 5.856L11.54 0v24l-4.095-2.378V7.603l-6.168 3.564.015-5.31zm21.43 5.311l-.014-5.31L12.46 0v24l4.095-2.378V14.87l3.092 1.788-.018-4.618-3.074-1.756V7.603l6.168 3.564z" />
      </svg>
    ),
  },
  {
    order: 8,
    badge: '08',
    title: 'NLP',
    subtitle: 'Text • Speech • Sentiment Analysis',
    phase: 2,
    icon: (
      /* Official Hugging Face logo */
      <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" className="hlr-logo-svg">
        <circle cx="12" cy="11.5" r="9.8" fill="#1F2937" />
        <path fill="#FFD21E" d="M12.025 1.13c-5.77 0-10.449 4.647-10.449 10.378 0 1.112.178 2.181.503 3.185.064-.222.203-.444.416-.577a.96.96 0 0 1 .524-.15c.293 0 .584.124.84.284.278.173.48.408.71.694.226.282.458.611.684.951v-.014c.017-.324.106-.622.264-.874s.403-.487.762-.543c.3-.047.596.06.787.203s.31.313.4.467c.15.257.212.468.233.542.01.026.653 1.552 1.657 2.54.616.605 1.01 1.223 1.082 1.912.055.537-.096 1.059-.38 1.572.637.121 1.294.187 1.967.187.657 0 1.298-.063 1.921-.178-.287-.517-.44-1.041-.384-1.581.07-.69.465-1.307 1.081-1.913 1.004-.987 1.647-2.513 1.657-2.539.021-.074.083-.285.233-.542.09-.154.208-.323.4-.467a1.08 1.08 0 0 1 .787-.203c.359.056.604.29.762.543s.247.55.265.874v.015c.225-.34.457-.67.683-.952.23-.286.432-.52.71-.694.257-.16.547-.284.84-.285a.97.97 0 0 1 .524.151c.228.143.373.388.43.625l.006.04a10.3 10.3 0 0 0 .534-3.273c0-5.731-4.678-10.378-10.449-10.378M8.327 6.583a1.5 1.5 0 0 1 .713.174 1.487 1.487 0 0 1 .617 2.013c-.183.343-.762-.214-1.102-.094-.38.134-.532.914-.917.71a1.487 1.487 0 0 1 .69-2.803m7.486 0a1.487 1.487 0 0 1 .689 2.803c-.385.204-.536-.576-.916-.71-.34-.12-.92.437-1.103.094a1.487 1.487 0 0 1 .617-2.013 1.5 1.5 0 0 1 .713-.174m-10.68 1.55a.96.96 0 1 1 0 1.921.96.96 0 0 1 0-1.92m13.838 0a.96.96 0 1 1 0 1.92.96.96 0 0 1 0-1.92M8.489 11.458c.588.01 1.965 1.157 3.572 1.164 1.607-.007 2.984-1.155 3.572-1.164.196-.003.305.12.305.454 0 .886-.424 2.328-1.563 3.202-.22-.756-1.396-1.366-1.63-1.32l-.02.006-.044.026-.01.008-.03.024-.035.036-.032.04a1 1 0 0 0-.058.09l-.014.025-.11.19a1 1 0 0 1-.083.116 1.2 1.2 0 0 1-.173.18l-.075.058a1.3 1.3 0 0 1-.251-.243 1 1 0 0 1-.076-.107c-.124-.193-.177-.363-.337-.444-.034-.016-.104-.008-.2.022l-.216.087-.125.063-.13.074-.136.086a3 3 0 0 0-.135.096 3 3 0 0 0-.26.219 2 2 0 0 0-.12.121 2 2 0 0 0-.106.128l-.002.002a2 2 0 0 0-.09.132l-.001.001a1.2 1.2 0 0 0-.105.212l-.024.073c-1.139-.875-1.563-2.317-1.563-3.203 0-.334.109-.457.305-.454m.836 10.354c.824-1.19.766-2.082-.365-3.194-1.13-1.112-1.789-2.738-1.789-2.738s-.246-.945-.806-.858-.97 1.499.202 2.362c1.173.864-.233 1.45-.685.64-.45-.812-1.683-2.896-2.322-3.295s-1.089-.175-.938.647 2.822 2.813 2.562 3.244-1.176-.506-1.176-.506-2.866-2.567-3.49-1.898.473 1.23 2.037 2.16c1.564.932 1.686 1.178 1.464 1.53s-3.675-2.511-4-1.297c-.323 1.214 3.524 1.567 3.287 2.405-.238.839-2.71-1.587-3.216-.642-.506.946 3.49 2.056 3.522 2.064 1.29.33 4.568 1.028 5.713-.624m5.349 0c-.824-1.19-.766-2.082.365-3.194 1.13-1.112 1.789-2.738 1.789-2.738s.246-.945.806-.858.97 1.499-.202 2.362c-1.173.864.233 1.45.685.64.451-.812 1.683-2.896 2.322-3.295s1.089-.175.938.647-2.822 2.813-2.562 3.244 1.176-.506 1.176-.506 2.866-2.567 3.49-1.898-.473 1.23-2.037 2.16c-1.564.932-1.686 1.178-1.464 1.53s3.675-2.511 4-1.297c.323 1.214-3.524 1.567-3.287 2.405.238.839 2.71-1.587 3.216-.642.506.946-3.49 2.056-3.522 2.064-1.29.33-4.568 1.028-5.713-.624" />
      </svg>
    ),
  },
  {
    order: 9,
    badge: '09',
    title: 'LLM',
    subtitle: 'GenAI • RAG • Fine-Tuning',
    phase: 2,
    icon: <OpenAILogoSvg />,
  },
  {
    order: 10,
    badge: '10',
    title: 'Agentic AI',
    subtitle: 'Agents • Workflows • Automation',
    phase: 2,
    icon: (
      /* Official LangChain emblem + wordmark */
      <div className="hlr-langchain-wrap">
        <div className="hlr-langchain-icons">
          <svg viewBox="0 0 28 24" fill="none" className="hlr-lc-parrot" aria-hidden="true">
            <path d="M12 3C7 3 4 7 4 12C4 16 7 20 12 21L16 17C16 14 15 11 17 8C18 6 16 3 12 3Z" fill="#15803D" />
            <path d="M16 7L22 9L16 11.5Z" fill="#F59E0B" />
            <circle cx="11.5" cy="7.5" r="1.5" fill="#FFFFFF" />
            <circle cx="12" cy="7.5" r="0.8" fill="#0F172A" />
            <path d="M8 14L13 18L10 22" stroke="#166534" strokeWidth="2" strokeLinecap="round" />
          </svg>
          <svg viewBox="0 0 24 24" className="hlr-lc-chain" aria-hidden="true">
            <path fill="#1C3C3C" d="M13.796 0a6.93 6.93 0 0 0-4.91 2.019L5.451 5.455l3.273 3.27 3.432-3.432a2.284 2.284 0 0 1 3.277 0 2.28 2.28 0 0 1 0 3.275L12 12.001l3.273 3.273 3.433-3.435c2.692-2.692 2.692-7.127 0-9.82A6.92 6.92 0 0 0 13.796 0m-5.07 8.728-3.433 3.434c-2.692 2.693-2.692 7.126 0 9.819A6.92 6.92 0 0 0 10.203 24a6.93 6.93 0 0 0 4.911-2.02l3.432-3.432-3.271-3.272-3.433 3.433a2.284 2.284 0 0 1-3.277 0 2.28 2.28 0 0 1 0-3.276L12 12z" />
          </svg>
        </div>
        <span className="hlr-lc-wordmark">LangChain</span>
      </div>
    ),
  },
];

const PHASE_3_STEPS: RoadmapStep[] = [
  {
    order: 11,
    badge: '11',
    title: 'MLOps',
    subtitle: 'Deploy • Monitor • Govern Models',
    phase: 3,
    icon: (
      <svg viewBox="6 9 52 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="hlr-logo-svg hlr-logo-wide">
        <path d="M21 12C14 12 9 16 9 21C9 26 14 30 21 30C27.5 30 36.5 12 43 12C50 12 55 16 55 21C55 26 50 30 43 30C36.5 30 27.5 12 21 12Z" stroke="#0284C7" strokeWidth="5" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    order: 12,
    badge: '12',
    title: 'LLMOps',
    subtitle: 'Deploy • Secure • Manage LLM Apps',
    phase: 3,
    icon: (
      <svg viewBox="6 9 52 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="hlr-logo-svg hlr-logo-wide">
        <path d="M21 12C14 12 9 16 9 21C9 26 14 30 21 30C27.5 30 36.5 12 43 12C50 12 55 16 55 21C55 26 50 30 43 30C36.5 30 27.5 12 21 12Z" stroke="#7C3AED" strokeWidth="5" strokeLinecap="round" />
      </svg>
    ),
  },
  {
    order: 13,
    badge: '13',
    title: 'Data Engineering & AI',
    subtitle: 'Data Pipelines • ETL/ELT • Cloud (AWS/Azure/GCP)',
    phase: 3,
    cloudLogos: true,
    icon: (
      /* Apache Spark alongside official Databricks logo */
      <div className="hlr-logo-pair hlr-spark-db-pair">
        <svg viewBox="0 0 88 38" fill="none" xmlns="http://www.w3.org/2000/svg" className="hlr-spark-svg">
          <text x="2" y="12" fontSize="8" fontWeight="700" fill="#475569" fontFamily="Inter, sans-serif" letterSpacing="0.06em">APACHE</text>
          <text x="2" y="31" fontSize="20" fontWeight="900" fill="#0F172A" fontFamily="Inter, sans-serif" letterSpacing="-0.03em">Spark</text>
          <path d="M74 4L77.5 12L86 13.5L79.5 19L81 27.5L74 23L67 27.5L68.5 19L62 13.5L70.5 12L74 4Z" fill="#E25A1C" />
          <path d="M74 10L75.8 14.5L80.5 15.2L77 18.2L77.8 22.5L74 20.2L70.2 22.5L71 18.2L67.5 15.2L72.2 14.5L74 10Z" fill="#FDE047" />
        </svg>
        <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" className="hlr-db-svg" aria-hidden="true">
          <path fill="#FF3621" d="M.95 14.184L12 20.403l9.919-5.55v2.21L12 22.662l-10.484-5.96-.565.308v.77L12 24l11.05-6.218v-4.317l-.515-.309L12 19.118l-9.867-5.653v-2.21L12 16.805l11.05-6.218V6.32l-.515-.308L12 11.974 2.647 6.681 12 1.388l7.76 4.368.668-.411v-.566L12 0 .95 6.27v.72L12 13.207l9.919-5.55v2.26L12 15.52 1.516 9.56l-.565.308z" />
        </svg>
      </div>
    ),
  },
];

const PHASE_4_STEPS: RoadmapStep[] = [
  {
    order: 14,
    badge: '14',
    title: 'Business Consulting & AI Strategy',
    subtitle: 'ROI • Use Cases • AI Roadmap',
    phase: 4,
    icon: (
      <svg viewBox="7 7 52 35" fill="none" xmlns="http://www.w3.org/2000/svg" className="hlr-logo-svg">
        <circle cx="17" cy="14" r="5" fill="#051F40" />
        <path d="M9 40V25C9 21.5 12 20 17 20C22 20 25 21.5 25 25V40" fill="#051F40" />
        <rect x="30" y="9" width="27" height="22" rx="3.5" stroke="#051F40" strokeWidth="2.4" fill="#FFFFFF" />
        <rect x="35" y="21" width="4.2" height="6" rx="1" fill="#1D4ED8" />
        <rect x="41.5" y="17" width="4.2" height="10" rx="1" fill="#EF5323" />
        <rect x="48" y="13.5" width="4.2" height="13.5" rx="1" fill="#051F40" />
      </svg>
    ),
  },
  {
    order: 15,
    title: 'Industry-Ready Professional',
    subtitle: 'End-to-End AI Deployment • Manage • Consult',
    phase: 4,
    isOutcome: true,
    icon: (
      <svg viewBox="6 2 44 48" fill="none" xmlns="http://www.w3.org/2000/svg" className="hlr-logo-svg">
        <path d="M28 4L33 9H40L42 15L48 19L46 26L48 33L42 37L40 43H33L28 48L23 43H16L14 37L8 33L10 26L8 19L14 15L16 9H23L28 4Z" fill="#FACC15" stroke="#D97706" strokeWidth="2" />
        <circle cx="28" cy="26" r="11" fill="#FEF08A" stroke="#D97706" strokeWidth="1.8" />
        <path d="M23 26L26.5 29.5L33.5 22.5" stroke="#B45309" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
];

/* Long Moving Dotted Line Connectors (exact match to original 1.1s linear dash flow) */
const DottedArrowRight = () => (
  <svg className="hlr-flow-arrow hlr-flow-h" viewBox="0 0 68 16" fill="none" aria-hidden="true">
    <path d="M2 8H60" stroke="currentColor" strokeWidth="2.8" strokeOpacity="0.22" strokeLinecap="round" />
    <path d="M2 8H60" className="hlr-flow-dots" stroke="currentColor" strokeWidth="2.8" strokeDasharray="6 7" strokeLinecap="round" />
    <path d="M55 3L64 8L55 13" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const DottedArrowLeft = () => (
  <svg className="hlr-flow-arrow hlr-flow-h" viewBox="0 0 68 16" fill="none" aria-hidden="true">
    <path d="M66 8H8" stroke="currentColor" strokeWidth="2.8" strokeOpacity="0.22" strokeLinecap="round" />
    <path d="M66 8H8" className="hlr-flow-dots" stroke="currentColor" strokeWidth="2.8" strokeDasharray="6 7" strokeLinecap="round" />
    <path d="M13 3L4 8L13 13" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const DottedArrowDown = () => (
  <svg className="hlr-flow-arrow hlr-flow-v" viewBox="0 0 16 58" fill="none" aria-hidden="true">
    <path d="M8 2V50" stroke="currentColor" strokeWidth="2.8" strokeOpacity="0.22" strokeLinecap="round" />
    <path d="M8 2V50" className="hlr-flow-dots" stroke="currentColor" strokeWidth="2.8" strokeDasharray="6 7" strokeLinecap="round" />
    <path d="M3 45L8 54L13 45" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

interface HomeLearningRoadmapProps {
  inModal?: boolean;
}

export const HomeLearningRoadmap: React.FC<HomeLearningRoadmapProps> = ({ inModal = false }) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const desktopFlowRef = useRef<HTMLDivElement | null>(null);
  const [isVisible, setIsVisible] = useState(inModal);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const [desktopOrbPath, setDesktopOrbPath] = useState<string>('');
  const [desktopOrbBox, setDesktopOrbBox] = useState<{ w: number; h: number }>({ w: 0, h: 0 });
  const orbRouteId = `hlr-orb-route-${useId().replace(/:/g, '')}`;

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setPrefersReducedMotion(e.matches);
    mq.addEventListener?.('change', onChange);

    if (inModal || !('IntersectionObserver' in window) || !containerRef.current) {
      setIsVisible(true);
      return () => mq.removeEventListener?.('change', onChange);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.02, rootMargin: '0px 0px -20px 0px' }
    );

    observer.observe(containerRef.current);
    return () => {
      observer.disconnect();
      mq.removeEventListener?.('change', onChange);
    };
  }, []);

  // Measure actual step logo centers on desktop to build exact continuous path for the traveling yellow ball
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const flowEl = desktopFlowRef.current;
    if (!flowEl) return;

    const computePath = () => {
      const flowRect = flowEl.getBoundingClientRect();
      if (flowRect.width === 0 || flowRect.height === 0) {
        setDesktopOrbPath('');
        return;
      }

      const points: Array<{ x: number; y: number }> = [];
      for (let i = 1; i <= 15; i += 1) {
        const logoEl = flowEl.querySelector<HTMLElement>(`[data-roadmap-step="${i}"] .hlr-step-logo-box`);
        if (!logoEl) continue;
        const r = logoEl.getBoundingClientRect();
        points.push({
          x: Math.round(r.left - flowRect.left + r.width / 2),
          y: Math.round(r.top - flowRect.top + r.height / 2),
        });
      }

      if (points.length < 2) {
        setDesktopOrbPath('');
        return;
      }

      const cmds: string[] = [`M ${points[0].x} ${points[0].y}`];
      for (let idx = 1; idx < points.length; idx += 1) {
        const prev = points[idx - 1];
        const curr = points[idx];
        if (Math.abs(curr.y - prev.y) > 40) {
          cmds.push(`L ${curr.x} ${prev.y}`);
        }
        cmds.push(`L ${curr.x} ${curr.y}`);
      }

      setDesktopOrbBox({ w: Math.round(flowRect.width), h: Math.round(flowRect.height) });
      setDesktopOrbPath(cmds.join(' '));
    };

    const rafId = window.requestAnimationFrame(computePath);
    let ro: ResizeObserver | null = null;
    if (typeof ResizeObserver !== 'undefined') {
      ro = new ResizeObserver(computePath);
      ro.observe(flowEl);
    }
    window.addEventListener('resize', computePath, { passive: true });

    return () => {
      window.cancelAnimationFrame(rafId);
      ro?.disconnect();
      window.removeEventListener('resize', computePath);
    };
  }, [isVisible]);

  const renderStepNode = (step: RoadmapStep) => (
    <div
      key={step.order}
      data-roadmap-step={step.order}
      className={`hlr-step phase-${step.phase} ${step.isOutcome ? 'is-outcome' : ''}`}
      style={{ ['--step-index' as string]: step.order }}
    >
      <div className="hlr-step-badge-row">
        {step.badge ? (
          <span className="hlr-step-badge">{step.badge}</span>
        ) : (
          <span className="hlr-step-badge-spacer" aria-hidden="true" />
        )}
      </div>
      <div className="hlr-step-logo-box">{step.icon}</div>
      <h3 className="hlr-step-title">{step.title}</h3>
      <p className="hlr-step-subtitle">{step.subtitle}</p>
      {step.cloudLogos && (
        <div className="hlr-cloud-logos">
          <img src="/tools/aws.svg" alt="AWS" className="hlr-cloud-img hlr-cloud-aws" loading="lazy" />
          <img src="/tools/azure.svg" alt="Microsoft Azure" className="hlr-cloud-img" loading="lazy" />
          <span className="hlr-gcp-badge">
            <svg viewBox="0 0 24 24" width="14" height="14" aria-hidden="true">
              <path fill="#4285F4" d="M12.19 2.38a9.344 9.344 0 0 0-9.234 6.893c-3.875 2.551-3.922 8.11-.247 10.941a6.717 6.717 0 0 0 4.077 1.356h10.395c6.687.053 9.376-8.605 3.835-12.35a9.365 9.365 0 0 0-2.821-4.552A9.344 9.344 0 0 0 12.19 2.38z" />
            </svg>
            <span>Google Cloud</span>
          </span>
        </div>
      )}
    </div>
  );

  // Visual L->R order for Desktop Row 2 is 10, 09, 08, 07, 06 so dots & stagger move R->L (06 -> 10)
  const desktopRow2Steps = [...PHASE_2_STEPS].reverse();

  return (
    <section
      className={inModal ? 'hlr-section hlr-section--modal' : 'hlr-section'}
      id={inModal ? undefined : 'ds-roadmap-flowchart-section'}
      data-section={inModal ? undefined : 'ds-roadmap-flowchart'}
      aria-label="End-to-End Learning Roadmap — Data Science and AI Deployment Program"
    >
      <div className="hlr-header">
        <span className="hlr-eyebrow">END-TO-END LEARNING ROADMAP</span>
        <h2 className="hlr-heading">Data Science &amp; AI Deployment Program</h2>
        <p className="hlr-subheading">
          From Data Foundations to Enterprise AI Deployment &amp; Business Consulting — 14 Skill Modules across 4 Learning Phases.
        </p>
      </div>

      <div
        ref={containerRef}
        className={`hlr-board ${isVisible ? 'is-visible' : ''}`}
      >
        {/* DESKTOP SERPENTINE FLOW */}
        <div className="hlr-desktop-flow" ref={desktopFlowRef}>
          {/* Continuous Traveling Yellow Ball Overlay (01 -> 14 -> Industry-Ready Professional) */}
          {isVisible && !prefersReducedMotion && desktopOrbPath && desktopOrbBox.w > 0 && (
            <svg
              className="hlr-orb-overlay"
              viewBox={`0 0 ${desktopOrbBox.w} ${desktopOrbBox.h}`}
              aria-hidden="true"
            >
              <path id={orbRouteId} d={desktopOrbPath} fill="none" />
              <circle r="7.5" fill="#f59e0b" stroke="#ffffff" strokeWidth="2.5" className="hlr-travel-orb">
                <animateMotion dur="26s" repeatCount="indefinite">
                  <mpath href={`#${orbRouteId}`} />
                </animateMotion>
              </circle>
            </svg>
          )}
          {/* ROW 1: Phase 1 (01 -> 05, Left -> Right) */}
          <div className="hlr-row hlr-row-1">
            <div className="hlr-phase-banner phase-1">
              <span className="hlr-phase-pill">Phase 1</span>
              <div className="hlr-phase-card">
                <strong>Data Foundations &amp; Analytics</strong>
                <span>(Build a Strong Analytics Base)</span>
              </div>
            </div>
            <div className="hlr-phase-entry-arrow phase-1">
              <DottedArrowRight />
            </div>
            <div className="hlr-enclosure phase-1">
              <div className="hlr-steps-track">
                {PHASE_1_STEPS.map((step, idx) => (
                  <React.Fragment key={step.order}>
                    {renderStepNode(step)}
                    {idx < PHASE_1_STEPS.length - 1 && (
                      <div className="hlr-connector phase-1">
                        <DottedArrowRight />
                      </div>
                    )}
                  </React.Fragment>
                ))}
              </div>
            </div>
          </div>

          {/* Turn 1: 05 -> 06 (Downward on right) */}
          <div className="hlr-turn-connector align-right phase-1">
            <div className="hlr-turn-inner">
              <DottedArrowDown />
              <span className="hlr-milestone-pill phase-1">Foundations Done</span>
            </div>
          </div>

          {/* ROW 2: Phase 2 (06 -> 10, Right -> Left) */}
          <div className="hlr-row hlr-row-2">
            <div className="hlr-phase-banner phase-2">
              <span className="hlr-phase-pill">Phase 2</span>
              <div className="hlr-phase-card">
                <strong>Machine Learning &amp; Artificial Intelligence</strong>
                <span>(Build, Train &amp; Scale AI Models)</span>
              </div>
            </div>
            <div className="hlr-phase-entry-arrow phase-2">
              <DottedArrowRight />
            </div>
            <div className="hlr-enclosure phase-2">
              <div className="hlr-steps-track">
                {desktopRow2Steps.map((step, idx) => (
                  <React.Fragment key={step.order}>
                    {renderStepNode(step)}
                    {idx < desktopRow2Steps.length - 1 && (
                      <div className="hlr-connector phase-2">
                        <DottedArrowLeft />
                      </div>
                    )}
                  </React.Fragment>
                ))}
              </div>
            </div>
          </div>

          {/* Turn 2: 10 -> 11 (Downward on left) */}
          <div className="hlr-turn-connector align-left phase-2">
            <div className="hlr-turn-inner">
              <DottedArrowDown />
              <span className="hlr-milestone-pill phase-2">Models Ready</span>
            </div>
          </div>

          {/* ROW 3: Phase 3 + Phase 4 (11 -> 14 -> Outcome, Left -> Right) */}
          <div className="hlr-row hlr-row-3">
            <div className="hlr-phase-banner phase-3">
              <span className="hlr-phase-pill">Phase 3</span>
              <div className="hlr-phase-card">
                <strong>Deployment &amp; Data Engineering</strong>
                <span>(Operationalise &amp; Scale AI)</span>
              </div>
            </div>
            <div className="hlr-phase-entry-arrow phase-3">
              <DottedArrowRight />
            </div>
            <div className="hlr-bottom-boxes">
              <div className="hlr-enclosure phase-3">
                <div className="hlr-steps-track">
                  {PHASE_3_STEPS.map((step, idx) => (
                    <React.Fragment key={step.order}>
                      {renderStepNode(step)}
                      {idx < PHASE_3_STEPS.length - 1 && (
                        <div className="hlr-connector phase-3">
                          <DottedArrowRight />
                        </div>
                      )}
                    </React.Fragment>
                  ))}
                </div>
              </div>

              <div className="hlr-mid-bridge phase-3">
                <span className="hlr-milestone-pill phase-3">In Production</span>
                <DottedArrowRight />
              </div>

              <div className="hlr-enclosure phase-4">
                <div className="hlr-phase4-header-tag">
                  <span className="hlr-phase-pill">Phase 4</span>
                  <span className="hlr-phase4-label">Consulting &amp; Industry Impact</span>
                </div>
                <div className="hlr-steps-track">
                  {PHASE_4_STEPS.map((step, idx) => (
                    <React.Fragment key={step.order}>
                      {renderStepNode(step)}
                      {idx < PHASE_4_STEPS.length - 1 && (
                        <div className="hlr-connector phase-4">
                          <DottedArrowRight />
                        </div>
                      )}
                    </React.Fragment>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* MOBILE / TABLET VERTICAL FLOW (True 01 -> 14 -> Outcome order) */}
        <div className="hlr-mobile-flow">
          <div className="hlr-mobile-phase-group phase-1">
            <div className="hlr-mobile-phase-head phase-1">
              <span className="hlr-phase-pill">Phase 1</span>
              <div>
                <strong>Data Foundations &amp; Analytics</strong>
                <span>Build a Strong Analytics Base</span>
              </div>
            </div>
            <div className="hlr-mobile-steps">
              {PHASE_1_STEPS.map((step, idx) => (
                <React.Fragment key={step.order}>
                  {renderStepNode(step)}
                  {idx < PHASE_1_STEPS.length - 1 && (
                    <div className="hlr-mobile-arrow phase-1">
                      <DottedArrowDown />
                    </div>
                  )}
                </React.Fragment>
              ))}
            </div>
          </div>

          <div className="hlr-mobile-milestone phase-1">
            <DottedArrowDown />
            <span className="hlr-milestone-pill phase-1">Foundations Done</span>
          </div>

          <div className="hlr-mobile-phase-group phase-2">
            <div className="hlr-mobile-phase-head phase-2">
              <span className="hlr-phase-pill">Phase 2</span>
              <div>
                <strong>Machine Learning &amp; Artificial Intelligence</strong>
                <span>Build, Train &amp; Scale AI Models</span>
              </div>
            </div>
            <div className="hlr-mobile-steps">
              {PHASE_2_STEPS.map((step, idx) => (
                <React.Fragment key={step.order}>
                  {renderStepNode(step)}
                  {idx < PHASE_2_STEPS.length - 1 && (
                    <div className="hlr-mobile-arrow phase-2">
                      <DottedArrowDown />
                    </div>
                  )}
                </React.Fragment>
              ))}
            </div>
          </div>

          <div className="hlr-mobile-milestone phase-2">
            <DottedArrowDown />
            <span className="hlr-milestone-pill phase-2">Models Ready</span>
          </div>

          <div className="hlr-mobile-phase-group phase-3">
            <div className="hlr-mobile-phase-head phase-3">
              <span className="hlr-phase-pill">Phase 3</span>
              <div>
                <strong>Deployment &amp; Data Engineering</strong>
                <span>Operationalise &amp; Scale AI</span>
              </div>
            </div>
            <div className="hlr-mobile-steps">
              {PHASE_3_STEPS.map((step, idx) => (
                <React.Fragment key={step.order}>
                  {renderStepNode(step)}
                  {idx < PHASE_3_STEPS.length - 1 && (
                    <div className="hlr-mobile-arrow phase-3">
                      <DottedArrowDown />
                    </div>
                  )}
                </React.Fragment>
              ))}
            </div>
          </div>

          <div className="hlr-mobile-milestone phase-3">
            <DottedArrowDown />
            <span className="hlr-milestone-pill phase-3">In Production</span>
          </div>

          <div className="hlr-mobile-phase-group phase-4">
            <div className="hlr-mobile-phase-head phase-4">
              <span className="hlr-phase-pill">Phase 4</span>
              <div>
                <strong>Consulting &amp; Industry Impact</strong>
                <span>Business Strategy &amp; Career Readiness</span>
              </div>
            </div>
            <div className="hlr-mobile-steps">
              {PHASE_4_STEPS.map((step, idx) => (
                <React.Fragment key={step.order}>
                  {renderStepNode(step)}
                  {idx < PHASE_4_STEPS.length - 1 && (
                    <div className="hlr-mobile-arrow phase-4">
                      <DottedArrowDown />
                    </div>
                  )}
                </React.Fragment>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

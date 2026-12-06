import React, { useState, useEffect, useCallback, useMemo, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { googleReviewsData, GOOGLE_REVIEWS_LINK } from '../../data/googleReviewsData';
import { CompaniesSection } from '../CompaniesSection';
import { CourseRoadmapFlowchart } from './CourseRoadmapFlowchart';
import { BrochureLeadModal } from '../BrochureLeadModal';
import { recordLeadSubmission } from '../../services/leadTrackingService';
import { appendAttributionToPayload, trackEvent } from '../../utils/analytics';
import { saveLandingRegistration } from '../../utils/landingRegistrationStorage';
import {
  EMAIL_MAX_LENGTH,
  isHoneypotTriggered,
  NAME_MAX_LENGTH,
  PHONE_EXACT_LENGTH,
  validateEmail,
  validateIndianPhone,
  validateName,
} from '../../utils/formValidation';
import './ApidsFoundry.css';

gsap.registerPlugin(ScrollTrigger);

/* --------------------------------------------------------------------------
   CUSTOM SELECT
   -------------------------------------------------------------------------- */
interface SelectOption {
  value: string;
  label: string;
}

interface FoundrySelectProps {
  options: SelectOption[];
  value: string;
  placeholder: string;
  required?: boolean;
  hasError?: boolean;
  onChange: (val: string) => void;
}

const FoundrySelect: React.FC<FoundrySelectProps> = ({
  options,
  value,
  placeholder,
  required,
  hasError,
  onChange,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const selected = options.find((o) => o.value === value);

  useEffect(() => {
    if (!isOpen) return;
    const onDocClick = (e: MouseEvent) => {
      if (!(e.target as HTMLElement).closest('.af-select-wrap')) {
        setIsOpen(false);
      }
    };
    document.addEventListener('click', onDocClick);
    return () => document.removeEventListener('click', onDocClick);
  }, [isOpen]);

  return (
    <div className="af-select-wrap">
      <div
        className={`af-select-btn ${!selected ? 'is-placeholder' : ''} ${hasError ? 'is-error' : ''}`}
        onClick={(e) => {
          e.stopPropagation();
          setIsOpen((prev) => !prev);
        }}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            setIsOpen((prev) => !prev);
          } else if (e.key === 'Escape') {
            setIsOpen(false);
          }
        }}
        aria-haspopup="listbox"
        aria-expanded={isOpen}
      >
        <span className="af-select-val">{selected ? selected.label : placeholder}</span>
        <span className={`af-select-caret ${isOpen ? 'open' : ''}`} />
      </div>

      {isOpen && (
        <ul className="af-select-list" role="listbox">
          {options.map((opt) => (
            <li
              key={opt.value}
              className={`af-select-opt ${opt.value === value ? 'selected' : ''}`}
              role="option"
              aria-selected={opt.value === value}
              onClick={() => {
                onChange(opt.value);
                setIsOpen(false);
              }}
            >
              {opt.label}
            </li>
          ))}
        </ul>
      )}

      {required && (
        <input
          type="text"
          value={value}
          readOnly
          required
          style={{ position: 'absolute', opacity: 0, pointerEvents: 'none', height: 0, width: 0 }}
          tabIndex={-1}
        />
      )}
    </div>
  );
};

/* --------------------------------------------------------------------------
   PROGRAM CONTENT DATA (PRESERVED 100% VERBATIM & REAL)
   -------------------------------------------------------------------------- */
const PHONE_DISPLAY = '+91 8095 881 188';
const PHONE_HREF = 'tel:+918095881188';

const NAV_ITEMS = [
  { id: 'about', label: 'Manifesto' },
  { id: 'curriculum', label: 'Curriculum' },
  { id: 'outcomes', label: 'Outcomes' },
  { id: 'success', label: 'Placements' },
  { id: 'faqs', label: 'FAQs' },
];

const QUALIFICATION_OPTIONS: SelectOption[] = [
  'Diploma',
  'Graduate',
  'Postgraduate',
  'Doctorate',
  'Other',
].map((v) => ({ value: v, label: v }));

const EXPERIENCE_OPTIONS: SelectOption[] = [
  'Fresher',
  'Less than 1 year',
  '1–3 years',
  '3–5 years',
  '5–10 years',
  'More than 10 years',
].map((v) => ({ value: v, label: v }));

const LOCATION_OPTIONS: SelectOption[] = [
  'Andhra Pradesh', 'Arunachal Pradesh', 'Assam', 'Bihar', 'Chhattisgarh',
  'Goa', 'Gujarat', 'Haryana', 'Himachal Pradesh', 'Jharkhand', 'Karnataka',
  'Kerala', 'Madhya Pradesh', 'Maharashtra', 'Manipur', 'Meghalaya', 'Mizoram',
  'Nagaland', 'Odisha', 'Punjab', 'Rajasthan', 'Sikkim', 'Tamil Nadu',
  'Telangana', 'Tripura', 'Uttar Pradesh', 'Uttarakhand', 'West Bengal',
  'Andaman and Nicobar Islands', 'Chandigarh',
  'Dadra and Nagar Haveli and Daman and Diu', 'Delhi', 'Jammu and Kashmir',
  'Ladakh', 'Lakshadweep', 'Puducherry', 'Dubai',
].map((v) => ({ value: v, label: v }));

const TRANSFORMATION_STAGES = [
  {
    num: '01',
    verb: 'Manage',
    phase: 'Phase 1 • Foundations',
    detail: 'Access, clean, transform, and govern enterprise datasets using Excel + AI, SQL, SAS, and Python.',
  },
  {
    num: '02',
    verb: 'Analyze',
    phase: 'Phase 1 • Intelligence',
    detail: 'Uncover business trends, run statistical tests, and build interactive Power BI executive dashboards.',
  },
  {
    num: '03',
    verb: 'Predict',
    phase: 'Phase 2 • ML & Deep Learning',
    detail: 'Build predictive ML models and neural networks for forecasting, risk scoring, and pattern recognition.',
  },
  {
    num: '04',
    verb: 'Automate',
    phase: 'Phase 2 • LLMs & Agentic AI',
    detail: 'Engineer RAG systems and autonomous AI agents capable of reasoning, planning, and multi-step tool execution.',
  },
  {
    num: '05',
    verb: 'Engineer',
    phase: 'Phase 3 • Data Engineering',
    detail: 'Architect scalable ETL/ELT pipelines, cloud data platforms, and AI-ready automated infrastructure.',
  },
  {
    num: '06',
    verb: 'Deploy',
    phase: 'Phase 3 • MLOps & LLMOps',
    detail: 'Ship containerized models and enterprise LLM apps into production with versioning, security, and drift monitoring.',
  },
  {
    num: '07',
    verb: 'Consult',
    phase: 'Phase 4 • AI Strategy',
    detail: 'Scope client requirements, evaluate ROI, present strategic recommendations, and drive enterprise AI transformation.',
  },
];

const MARKET_KPIS = [
  {
    value: '3.5 Lakh',
    target: 35,
    isDecimalTenths: true,
    prefix: '',
    suffix: ' Lakh',
    spark: 'M 2 26 C 24 23, 44 18, 66 14 C 88 10, 106 6, 126 3',
    label: 'Active AI-Related Job Roles',
    note: 'India — 2026 active hiring across AI, Data Science & Deployment roles.',
    hot: true,
  },
  {
    value: '82.9%',
    target: 829,
    isDecimalTenths: true,
    prefix: '',
    suffix: '%',
    spark: 'M 2 24 C 28 24, 44 8, 72 8 C 96 8, 108 3, 126 3',
    label: 'Generative AI Talent Gap',
    note: 'Reported enterprise shortage in India for GenAI & LLM deployment skills.',
    hot: false,
  },
  {
    value: '72.4%',
    target: 724,
    isDecimalTenths: true,
    prefix: '',
    suffix: '%',
    spark: 'M 2 25 L 30 21 L 58 16 L 86 10 L 108 6 L 126 4',
    label: 'AI Deployment Talent Gap',
    note: 'Significant skills shortage in MLOps, LLMOps & production engineering.',
    hot: false,
  },
  {
    value: '49.5%',
    target: 495,
    isDecimalTenths: true,
    prefix: '',
    suffix: '%',
    spark: 'M 2 22 L 28 18 L 54 17 L 80 11 L 104 8 L 126 4',
    label: "Hiring Demand (3–5 Yrs' Exp.)",
    note: 'Nearly half of active AI hiring targets mid-career & upskilled talent.',
    hot: false,
  },
];

const SALARY_BY_EXPERIENCE = [
  { exp: 'Fresher (0–1 year)', demand: 'High', range: '₹8–15 LPA', basePct: 6, maxPct: 11, peak: false },
  { exp: '1–3 years', demand: 'Very High', range: '₹12–25 LPA', basePct: 9, maxPct: 18, peak: false },
  { exp: '3–5 years', demand: 'Extremely High', range: '₹20–40 LPA', basePct: 15, maxPct: 29, peak: true },
  { exp: '5–8 years', demand: 'Very High', range: '₹30–60 LPA', basePct: 22, maxPct: 43, peak: false },
  { exp: '8–12 years', demand: 'High', range: '₹45–90 LPA', basePct: 32, maxPct: 64, peak: false },
  { exp: '12–15 years', demand: 'High – Specialist', range: '₹60 LPA–1.2 Cr', basePct: 43, maxPct: 84, peak: false },
  { exp: '15+ years', demand: 'Selective – Leadership', range: '₹75 LPA–1.5 Cr+', basePct: 54, maxPct: 100, peak: false },
];

const TALENT_SHORTAGE_SKILLS = [
  { skill: 'Generative AI Deployment', pct: 82.9 },
  { skill: 'AI Deployment Engineering', pct: 72.4 },
  { skill: 'AI Governance', pct: 70 },
  { skill: 'MLOps', pct: 68 },
  { skill: 'AI Security', pct: 67 },
  { skill: 'Natural Language Processing', pct: 63 },
  { skill: 'Core Machine Learning', pct: 29 },
  { skill: 'Decision Intelligence', pct: 17 },
];

const ROLE_SALARY_BENCHMARKS = [
  { role: 'Data Analyst', tier: 'Analytics', mid: '₹8–16 LPA', senior: '₹18–35 LPA', ceilPct: 27, featured: false },
  { role: 'Data Engineer', tier: 'Data Infra', mid: '₹14–26 LPA', senior: '₹35–65 LPA', ceilPct: 50, featured: false },
  { role: 'Data Scientist', tier: 'Core AI', mid: '₹18–32 LPA', senior: '₹38–65 LPA', ceilPct: 50, featured: false },
  { role: 'Machine Learning Engineer', tier: 'Core AI', mid: '₹25–45 LPA', senior: '₹55–95 LPA', ceilPct: 73, featured: false },
  { role: 'MLOps Engineer', tier: 'Deployment', mid: '₹22–45 LPA', senior: '₹50–90 LPA', ceilPct: 69, featured: false },
  { role: 'AI Deployment Engineer', tier: 'Deployment', mid: '₹25–45 LPA', senior: '₹45–90 LPA', ceilPct: 69, featured: true },
  { role: 'Agentic AI Engineer', tier: 'Agentic AI', mid: '₹25–50 LPA', senior: '₹50 LPA–1 Cr+', ceilPct: 82, featured: true },
  { role: 'GenAI Engineer', tier: 'Generative AI', mid: '₹30–55 LPA', senior: '₹70 LPA–1.3 Cr', ceilPct: 100, featured: true },
];

const INDUSTRY_SECTORS = [
  {
    sector: 'Banking',
    title: 'Credit-Risk & Collections',
    desc: 'Credit-risk assessment, real-time default scoring, and intelligent collections prioritization.',
    img: '/industry-posters/banking-photo.jpg',
  },
  {
    sector: 'Insurance',
    title: 'Claims & Fraud Risk',
    desc: 'Automated claims triage, payout estimation, and fraud-risk pattern identification.',
    img: '/industry-posters/insurance-photo.jpg',
  },
  {
    sector: 'Retail',
    title: 'Demand & Inventory',
    desc: 'Store-level demand forecasting, dynamic replenishment, and supply chain planning.',
    img: '/industry-posters/retail-photo.jpg',
  },
  {
    sector: 'E-Commerce',
    title: 'Retention & Recommendations',
    desc: 'Personalized product recommendation engines, search intelligence, and churn prevention.',
    img: '/industry-posters/ecommerce-photo.jpg',
  },
  {
    sector: 'Telecom',
    title: 'Churn & Service Quality',
    desc: 'Subscriber churn prediction, network fault detection, and diagnostic analytics.',
    img: '/industry-posters/telecom-photo.jpg',
  },
  {
    sector: 'Healthcare',
    title: 'Operations & Resources',
    desc: 'Patient admission forecasting, resource utilization, and clinical workflow optimization.',
    img: '/industry-posters/healthcare-photo.jpg',
  },
];

const WHO_PERSONAS = [
  {
    num: '01',
    title: 'Fresh & Non-Tech Graduates',
    desc: 'Graduates from Engineering, Science, Commerce, Management, or Arts building job-ready AI skills from the ground up.',
  },
  {
    num: '02',
    title: 'Working Professionals',
    desc: 'IT, operations, finance, and domain professionals transitioning into high-growth Data Science and AI Deployment roles.',
  },
  {
    num: '03',
    title: 'Data & BI Analysts',
    desc: 'Analysts ready to advance beyond static reports into Machine Learning, Deep Learning, LLMs, Agentic AI, and MLOps.',
  },
  {
    num: '04',
    title: 'Software Developers & Returnees',
    desc: 'Engineers adding enterprise AI deployment depth, and career-gap professionals rebuilding proof-of-work portfolios.',
  },
];

const ELIGIBLE_DEGREES = [
  'B.Tech / B.E.',
  'B.Sc (All Streams)',
  'BCA',
  'B.Com',
  'BBA',
  'BA',
  'MBA',
  'MCA',
  'M.Tech / M.Sc',
];

const CURRICULUM_PHASES = [
  {
    id: 'phase-1',
    tag: 'PHASE 1',
    shortLabel: 'Data Foundations',
    title: 'Data Foundations & Analytics',
    color: 'var(--af-p1)',
    modules: [
      {
        num: '01',
        title: 'Excel + AI',
        description: 'Data management, analysis, visualization, statistical analysis and AI-powered automation.',
      },
      {
        num: '02',
        title: 'SQL Programming',
        description: 'Database management, data extraction, transformation, analysis and reporting.',
      },
      {
        num: '03',
        title: 'Power BI',
        description: 'Advanced data visualization, data modelling, interactive dashboards and business intelligence.',
      },
      {
        num: '04',
        title: 'SAS Programming',
        description: 'Base to advanced data management, statistical programming and process automation.',
      },
      {
        num: '05',
        title: 'Python Programming',
        description: 'Data management, exploratory data analysis, statistical analysis, data structures and algorithms (DSA).',
      },
    ],
  },
  {
    id: 'phase-2',
    tag: 'PHASE 2',
    shortLabel: 'ML & Artificial Intelligence',
    title: 'Machine Learning & Artificial Intelligence',
    color: 'var(--af-p2)',
    modules: [
      {
        num: '06',
        title: 'Python — Machine Learning (ML)',
        description: 'Build predictive models, forecast business outcomes, identify risks and recommend strategic actions.',
      },
      {
        num: '07',
        title: 'Python — Deep Learning (DL)',
        description: 'Build neural networks for complex pattern recognition, image processing and advanced predictions.',
      },
      {
        num: '08',
        title: 'Natural Language Processing (NLP)',
        description: 'Process unstructured text, perform sentiment analysis, extract information and understand human language.',
      },
      {
        num: '09',
        title: 'Large Language Models (LLM)',
        description: 'Develop Generative AI applications using prompt engineering, embeddings, RAG and model fine-tuning.',
      },
      {
        num: '10',
        title: 'Agentic AI',
        description: 'Build intelligent AI agents capable of reasoning, planning, using tools and executing multi-step business workflows.',
      },
    ],
  },
  {
    id: 'phase-3',
    tag: 'PHASE 3',
    shortLabel: 'Deployment & Data Eng',
    title: 'Deployment & Data Engineering',
    color: 'var(--af-p3)',
    modules: [
      {
        num: '11',
        title: 'MLOps — Machine Learning Operations',
        description: 'Deploy, version, monitor, maintain and automate machine learning models in production environments.',
      },
      {
        num: '12',
        title: 'LLMOps — Large Language Model Operations',
        description: 'Deploy, evaluate, monitor, secure and optimize enterprise Generative AI and LLM applications.',
      },
      {
        num: '13',
        title: 'Data Engineering & AI',
        description: 'Build scalable data pipelines, ETL/ELT workflows, cloud data platforms, AI-ready infrastructure and automated data processing systems.',
      },
    ],
  },
  {
    id: 'phase-4',
    tag: 'PHASE 4',
    shortLabel: 'Business Consulting',
    title: 'Business Consulting',
    color: 'var(--af-p4)',
    modules: [
      {
        num: '14',
        title: 'Business Consulting & AI Strategy',
        description: 'Understand business problems, gather client requirements, design data-driven solutions, evaluate ROI, present strategic recommendations and drive enterprise AI transformation.',
      },
    ],
  },
];

const LEARNING_OUTCOMES = [
  { competency: 'Data Management', capability: 'Access, clean, transform and manage enterprise data' },
  { competency: 'Data Analytics', capability: 'Generate actionable business insights' },
  { competency: 'Data Visualization', capability: 'Build interactive reports and dashboards' },
  { competency: 'Statistical Analysis', capability: 'Apply statistical techniques to business problems' },
  { competency: 'Machine Learning', capability: 'Develop predictive and prescriptive solutions' },
  { competency: 'Deep Learning', capability: 'Solve complex AI problems' },
  { competency: 'Generative AI', capability: 'Build intelligent LLM-powered applications' },
  { competency: 'Agentic AI', capability: 'Automate complex business workflows' },
  { competency: 'Deployment Engineering', capability: 'Deploy and monitor production-ready AI solutions' },
  { competency: 'Data Engineering', capability: 'Build scalable enterprise data infrastructure' },
  { competency: 'Business Consulting', capability: 'Translate technology into measurable business value' },
];

const CAREER_ROLES = [
  'Data Analyst',
  'Business Intelligence Analyst',
  'Data Scientist',
  'Machine Learning Engineer',
  'Deep Learning Engineer',
  'Generative AI Engineer',
  'Agentic AI Engineer',
  'MLOps Engineer',
  'LLMOps Engineer',
  'Data Engineer',
  'AI Deployment Engineer',
  'Data Science & AI Consultant',
];

const ROLE_SKILL_MAP: Record<string, string[]> = {
  'Data Analyst': ['Data Management', 'Data Analytics', 'Data Visualization', 'Statistical Analysis'],
  'Business Intelligence Analyst': ['Data Management', 'Data Analytics', 'Data Visualization', 'Business Consulting'],
  'Data Scientist': ['Data Management', 'Statistical Analysis', 'Machine Learning', 'Deep Learning', 'Business Consulting'],
  'Machine Learning Engineer': ['Data Management', 'Machine Learning', 'Deep Learning', 'Deployment Engineering', 'Data Engineering'],
  'Deep Learning Engineer': ['Statistical Analysis', 'Machine Learning', 'Deep Learning', 'Deployment Engineering'],
  'Generative AI Engineer': ['Deep Learning', 'Generative AI', 'Agentic AI', 'Deployment Engineering'],
  'Agentic AI Engineer': ['Generative AI', 'Agentic AI', 'Deployment Engineering', 'Business Consulting'],
  'MLOps Engineer': ['Machine Learning', 'Deployment Engineering', 'Data Engineering'],
  'LLMOps Engineer': ['Generative AI', 'Agentic AI', 'Deployment Engineering', 'Data Engineering'],
  'Data Engineer': ['Data Management', 'Data Engineering', 'Deployment Engineering'],
  'AI Deployment Engineer': ['Machine Learning', 'Generative AI', 'Agentic AI', 'Deployment Engineering', 'Data Engineering'],
  'Data Science & AI Consultant': ['Data Analytics', 'Data Visualization', 'Machine Learning', 'Generative AI', 'Business Consulting'],
};

const FACULTIES = [
  {
    name: 'Dr. Debendra D Das',
    role: 'Co-Founder & Director',
    edu: 'MBA in IT & Business Analytics • FPM from IIMB & ISBR',
    img: '/debendra-d-das.png',
    points: [
      '18+ years of industry experience across Healthcare, Telecom, Retail Markets, and Banking Credit Risk.',
      'Trained 1,800+ data science professionals across corporate cohorts and individual batches for over a decade.',
      'Specialist in enterprise DBMS reporting, visualization, automated ML/AI strategy, and business consulting.',
    ],
    clientsLabel: 'International Client Experience:',
    clientsList: 'UHG, Tata, IBM, HP, and HSBC',
  },
  {
    name: 'Venkat Reddy Konasani',
    role: 'Co-Founder & Lead Data Scientist',
    edu: 'MSc Applied Mathematics • IIT Bombay',
    img: '/venkat.jpeg',
    points: [
      '12+ years of core Data Science development experience and 6+ years leading nearly 100 corporate batches.',
      'Published author of "Practical Business Analytics Using SAS" and "Machine Learning & Deep Learning using Python and TensorFlow".',
      'Deep expertise in Credit Risk Modeling, Market Response Modeling, NLP, and Deep Learning architectures.',
    ],
    clientsLabel: 'Core Specialization:',
    clientsList: 'Credit Risk Modeling, Deep Learning, SAS, Python & TensorFlow',
  },
];

const STORY_GROUPS = [
  [
    'WhatsApp Image 2026-07-01 at 11.19.49 AM.jpeg',
    'WhatsApp Image 2026-07-01 at 11.19.50 AM (1).jpeg',
    'WhatsApp Image 2026-07-01 at 11.19.50 AM (2).jpeg',
    'WhatsApp Image 2026-07-01 at 11.19.50 AM.jpeg',
  ],
  [
    'WhatsApp Image 2026-06-29 at 11.28.19 AM.jpeg',
    'WhatsApp Image 2026-06-29 at 11.28.20 AM (1).jpeg',
    'WhatsApp Image 2026-06-29 at 11.28.20 AM (2).jpeg',
    'WhatsApp Image 2026-06-29 at 11.28.20 AM.jpeg',
  ],
  [
    'WhatsApp Image 2026-06-29 at 11.28.08 AM (1).jpeg',
    'WhatsApp Image 2026-06-29 at 11.28.08 AM (2).jpeg',
    'WhatsApp Image 2026-06-29 at 11.28.08 AM.jpeg',
    'WhatsApp Image 2026-06-29 at 11.28.09 AM (1).jpeg',
  ],
  [
    'WhatsApp Image 2026-06-29 at 11.28.55 AM.jpeg',
    'WhatsApp Image 2026-06-29 at 11.28.56 AM (1).jpeg',
    'WhatsApp Image 2026-06-29 at 11.28.56 AM (2).jpeg',
    'WhatsApp Image 2026-06-29 at 11.28.56 AM (3).jpeg',
  ],
  [
    'WhatsApp Image 2026-06-29 at 11.28.44 AM (1).jpeg',
    'WhatsApp Image 2026-06-29 at 11.28.44 AM (2).jpeg',
    'WhatsApp Image 2026-06-29 at 11.28.44 AM.jpeg',
    'WhatsApp Image 2026-06-29 at 11.28.45 AM (1).jpeg',
  ],
];

const STORY_POSTERS: string[] = Array.from({ length: 4 }, (_, idx) =>
  STORY_GROUPS.map((g) => g[idx]),
).flat();

const OFFICES = [
  {
    city: 'Bengaluru, India',
    company: 'DV Data & Analytics Private Limited',
    address: '#52, 3rd Floor, Malleshpalya Maruthinagar, Bengaluru 560075, India',
    phones: [
      { display: '+91 8095 881 188', href: 'tel:+918095881188' },
      { display: '+91 9108 350 033', href: 'tel:+919108350033' },
    ],
    email: 'info@dvanalyticsmds.com',
  },
  {
    city: 'Bhubaneswar, India',
    company: 'DV Data & Analytics Private Limited',
    address: 'Plot No A/7, Adjacent to Maharaja Cine Complex, Bhoinagar, Acharya Vihar, Bhubaneswar 751022, India',
    phones: [
      { display: '+91 8095 881 188', href: 'tel:+918095881188' },
      { display: '+91 9108 350 033', href: 'tel:+919108350033' },
    ],
    email: 'info@dvanalyticsmds.com',
  },
  {
    city: 'Dubai, UAE',
    company: 'Agentify AI Global',
    address: 'Villa 335, Murooj al Furzan East 1, Near Gate 3 Jabel Ali First, Al Furjan, Dubai, UAE',
    phones: [{ display: '+971 52 553 3211', href: 'tel:+971525533211' }],
    email: 'Sales@agentifyaiglobal.com',
  },
];

/* --------------------------------------------------------------------------
   COMPONENT
   -------------------------------------------------------------------------- */
export interface ApidsStoryLandingPageProps {
  onNavigateHome?: () => void;
  onRegistrationSuccess?: () => void;
}

export const ApidsStoryLandingPage: React.FC<ApidsStoryLandingPageProps> = ({
  onNavigateHome,
  onRegistrationSuccess,
}) => {
  const pageRef = useRef<HTMLDivElement>(null);

  // Registration Form State
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    qualification: '',
    experience: '',
    state: '',
    course: 'APIDS (Data Science & AI)',
  });
  const [honeypot, setHoneypot] = useState('');
  const [fieldErrors, setFieldErrors] = useState({
    name: '',
    email: '',
    phone: '',
    qualification: '',
    experience: '',
    state: '',
  });
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [formError, setFormError] = useState('');

  // Interactive Experience State
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isBrochureOpen, setIsBrochureOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeNav, setActiveNav] = useState('about');
  const [openStageIdx, setOpenStageIdx] = useState(0);
  const [marketTab, setMarketTab] = useState<'salary' | 'shortage' | 'roles'>('salary');
  const marketTabsRef = useRef<HTMLDivElement>(null);
  const [marketGlider, setMarketGlider] = useState({ left: 5, width: 160, ready: false });
  const [activePhase, setActivePhase] = useState<string>('all');

  useEffect(() => {
    const updateGlider = () => {
      const container = marketTabsRef.current;
      if (!container) return;
      const activeBtn = container.querySelector<HTMLButtonElement>('.af-market-tab.is-active');
      if (!activeBtn) return;
      setMarketGlider({
        left: activeBtn.offsetLeft,
        width: activeBtn.offsetWidth,
        ready: true,
      });
    };
    updateGlider();
    window.addEventListener('resize', updateGlider);
    return () => window.removeEventListener('resize', updateGlider);
  }, [marketTab]);
  const [selectedRole, setSelectedRole] = useState<string | null>('Data Scientist');
  const [reviewIdx, setReviewIdx] = useState(0);
  const [reviewPaused, setReviewPaused] = useState(false);

  const totalReviews = googleReviewsData.length;

  const nextReview = useCallback(() => {
    setReviewIdx((p) => (p + 1) % totalReviews);
  }, [totalReviews]);

  const prevReview = useCallback(() => {
    setReviewIdx((p) => (p - 1 + totalReviews) % totalReviews);
  }, [totalReviews]);

  useEffect(() => {
    if (reviewPaused) return;
    const t = setInterval(nextReview, 6200);
    return () => clearInterval(t);
  }, [reviewPaused, nextReview]);

  // Scroll Progress + Active Nav Spy
  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(max > 0 ? Math.min(1, Math.max(0, y / max)) : 0);

      const offset = 150;
      for (let i = NAV_ITEMS.length - 1; i >= 0; i--) {
        const el = document.getElementById(NAV_ITEMS[i].id);
        if (el && el.getBoundingClientRect().top <= offset) {
          setActiveNav(NAV_ITEMS[i].id);
          break;
        }
      }
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // GSAP + ScrollTrigger Motion Architecture
  useEffect(() => {
    if (!pageRef.current) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let counterObserver: IntersectionObserver | null = null;
    const ctx = gsap.context(() => {
      // Snappy Hero Entrance (~0.6s total)
      const heroTl = gsap.timeline({ defaults: { ease: 'power3.out' } });
      heroTl
        .from('.af-hero-kicker', { y: 12, opacity: 0, duration: 0.3 })
        .from('.af-hero-title', { y: 20, opacity: 0, duration: 0.42 }, '-=0.2')
        .from('.af-hero-sub', { y: 14, opacity: 0, duration: 0.34 }, '-=0.26')
        .from('.af-hero-spec', { y: 10, opacity: 0, duration: 0.28, stagger: 0.035 }, '-=0.22')
        .from('.af-hero-ctas', { y: 10, opacity: 0, duration: 0.3 }, '-=0.2')
        .from('.af-dossier-card', { y: 20, opacity: 0, duration: 0.45 }, 0.08);

      // Manifesto Pull Quote
      gsap.from('.af-manifesto-quote', {
        y: 24,
        opacity: 0,
        duration: 0.55,
        ease: 'power3.out',
        immediateRender: false,
        scrollTrigger: { trigger: '#about', start: 'top 90%', once: true },
      });

      // Bento Cards Stagger
      gsap.from('.af-bento-card', {
        y: 20,
        opacity: 0,
        duration: 0.42,
        stagger: 0.05,
        ease: 'power2.out',
        immediateRender: false,
        scrollTrigger: { trigger: '.af-bento', start: 'top 92%', once: true },
      });

      // Reliable IntersectionObserver Counters (immune to dynamic page height changes)
      const counterEls = Array.from(document.querySelectorAll<HTMLElement>('.af-counter'));
      const animateCounter = (el: HTMLElement) => {
        const target = Number(el.dataset.target || '0');
        const prefix = el.dataset.prefix || '';
        const suffix = el.dataset.suffix || '';
        const useComma = el.dataset.comma === 'true';
        const isDecimalTenths = el.dataset.tenths === 'true';
        const obj = { val: 0 };

        const formatVal = (v: number) => {
          if (isDecimalTenths) {
            return `${prefix}${(v / 10).toFixed(1)}${suffix}`;
          }
          const n = Math.round(v);
          return `${prefix}${useComma ? n.toLocaleString('en-IN') : n}${suffix}`;
        };

        gsap.to(obj, {
          val: target,
          duration: 0.78,
          ease: 'power2.out',
          onUpdate: () => {
            el.textContent = formatVal(obj.val);
          },
          onComplete: () => {
            el.textContent = formatVal(target);
          },
        });
      };

      if ('IntersectionObserver' in window) {
        counterObserver = new IntersectionObserver(
          (entries) => {
            entries.forEach((entry) => {
              if (entry.isIntersecting) {
                animateCounter(entry.target as HTMLElement);
                counterObserver?.unobserve(entry.target);
              }
            });
          },
          { threshold: 0.15 },
        );
        counterEls.forEach((el) => counterObserver?.observe(el));
      } else {
        counterEls.forEach((el) => animateCounter(el));
      }

      // Animated SVG Sparklines
      document.querySelectorAll<SVGPathElement>('.af-spark-path').forEach((path) => {
        const len = path.getTotalLength();
        gsap.set(path, { strokeDasharray: len, strokeDashoffset: len });
        gsap.to(path, {
          strokeDashoffset: 0,
          duration: 1.0,
          ease: 'power2.out',
          scrollTrigger: { trigger: path, start: 'top 92%', once: true },
        });
      });

      // Sector Cards
      gsap.from('.af-sector-card', {
        y: 20,
        opacity: 0,
        duration: 0.4,
        stagger: 0.045,
        ease: 'power2.out',
        immediateRender: false,
        scrollTrigger: { trigger: '.af-sector-grid', start: 'top 92%', once: true },
      });

      // Who Can Items
      gsap.from('.af-who-item', {
        x: 18,
        opacity: 0,
        duration: 0.38,
        stagger: 0.05,
        ease: 'power2.out',
        immediateRender: false,
        scrollTrigger: { trigger: '.af-who-list', start: 'top 92%', once: true },
      });

      // Faculty Portraits
      gsap.from('.af-faculty-card', {
        y: 22,
        opacity: 0,
        duration: 0.48,
        stagger: 0.1,
        ease: 'power3.out',
        immediateRender: false,
        scrollTrigger: { trigger: '.af-faculty-grid', start: 'top 92%', once: true },
      });
    }, pageRef);

    return () => {
      counterObserver?.disconnect();
      ctx.revert();
    };
  }, []);

  const visibleReviews = useMemo(
    () => [0, 1, 2].map((o) => googleReviewsData[(reviewIdx + o) % totalReviews]),
    [reviewIdx, totalReviews],
  );

  const visiblePhases = useMemo(
    () => (activePhase === 'all' ? CURRICULUM_PHASES : CURRICULUM_PHASES.filter((p) => p.id === activePhase)),
    [activePhase],
  );

  const scrollToForm = () => {
    setMobileMenuOpen(false);
    const el = document.getElementById('apids-hero-lead-form');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      const inp = el.querySelector('input') as HTMLInputElement | null;
      if (inp) setTimeout(() => inp.focus(), 420);
    }
  };

  const scrollToId = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const validateSingleField = (field: string, value: string): string => {
    switch (field) {
      case 'name':
        return validateName(value);
      case 'email':
        return validateEmail(value);
      case 'phone':
        return validateIndianPhone(value);
      case 'qualification':
        return !value.trim() ? 'Please select your highest qualification.' : '';
      case 'experience':
        return !value.trim() ? 'Please select your experience level.' : '';
      case 'state':
        return !value.trim() ? 'Please select your location / state.' : '';
      default:
        return '';
    }
  };

  const handleFieldChange = (field: keyof typeof fieldErrors, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    setFormError('');
    if (touched[field] || value.length > 0) {
      setTouched((prev) => ({ ...prev, [field]: true }));
      setFieldErrors((prev) => ({ ...prev, [field]: validateSingleField(field, value) }));
    }
  };

  const handleFieldBlur = (field: keyof typeof fieldErrors, value: string) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
    setFieldErrors((prev) => ({ ...prev, [field]: validateSingleField(field, value) }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError('');
    if (isHoneypotTriggered(honeypot)) return;

    const nextErrors = {
      name: validateName(formData.name),
      email: validateEmail(formData.email),
      phone: validateIndianPhone(formData.phone),
      qualification: !formData.qualification.trim() ? 'Please select your highest qualification.' : '',
      experience: !formData.experience.trim() ? 'Please select your experience level.' : '',
      state: !formData.state.trim() ? 'Please select your location / state.' : '',
    };

    setTouched({ name: true, email: true, phone: true, qualification: true, experience: true, state: true });
    setFieldErrors(nextErrors);

    if (Object.values(nextErrors).some(Boolean)) {
      trackEvent('form_validation_error', { form_name: 'lp_apids_registration', course_id: 'apids' });
      return;
    }

    const normalizedName = formData.name.trim().replace(/\s+/g, ' ');
    const normalizedEmail = formData.email.trim();
    const normalizedPhone = formData.phone.trim();

    setIsSubmitting(true);
    const payload = new URLSearchParams();
    payload.set('form_id', 'dv_website_lp_apids_registration');
    payload.set('form_name', 'DV Website APIDS Landing Page Registration');
    payload.set('lead_type', 'admission');
    payload.set('intent', 'registration');
    payload.set('source_type', 'website');
    payload.set('pipeline', 'main-admission');
    payload.set('name', normalizedName);
    payload.set('email', normalizedEmail);
    payload.set('phone', normalizedPhone);
    payload.set('course', 'Advanced Program in Industrial Data Science with AI Deployment (APIDS)');
    payload.set('highest_qualification', formData.qualification);
    payload.set('experience', formData.experience);
    payload.set('state', formData.state);
    payload.set('page_url', window.location.href);
    appendAttributionToPayload(payload);

    try {
      const response = await fetch('https://crm.dvanalyticsmds.in/api/webhook/elementor-lead', {
        method: 'POST',
        body: payload,
      });
      if (!response.ok) throw new Error('CRM submission failed');
    } catch (error) {
      console.warn('CRM submission failed:', error);
      setIsSubmitting(false);
      setFormError('Unable to submit your registration right now. Please try again.');
      return;
    }

    recordLeadSubmission({
      name: normalizedName,
      email: normalizedEmail,
      phone: normalizedPhone,
      qualification: formData.qualification,
      experience: formData.experience,
      state: formData.state,
      course: 'Advanced Program in Industrial Data Science with AI Deployment (APIDS)',
      formType: 'hero-registration',
      formLabel: 'Landing Page Lead Registration',
    });

    saveLandingRegistration({
      name: normalizedName,
      email: normalizedEmail,
      phone: normalizedPhone,
      qualification: formData.qualification,
      experience: formData.experience,
      state: formData.state,
      course: 'Advanced Program in Industrial Data Science with AI Deployment (APIDS)',
      courseId: 'apids',
      submittedAt: new Date().toISOString(),
    });

    trackEvent('submit_landing_registration_form', {
      course_id: 'apids',
      course_name: 'Advanced Program in Industrial Data Science with AI Deployment (APIDS)',
      form_id: 'dv_website_lp_apids_registration',
    });

    setIsSubmitting(false);
    setIsSubmitted(true);
    if (onRegistrationSuccess) onRegistrationSuccess();
    window.location.assign('/lp/apids/thank-you/');
  };

  const PhoneIcon = () => (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
    </svg>
  );

  const DownloadIcon = () => (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
      <polyline points="7 10 12 15 17 10" />
      <line x1="12" y1="15" x2="12" y2="3" />
    </svg>
  );

  const matchedSkills = selectedRole ? ROLE_SKILL_MAP[selectedRole] || [] : [];

  return (
    <div ref={pageRef} className="af-page">
      {/* =====================================================================
          FLOATING DETACHED PILL NAVIGATION
         ===================================================================== */}
      <header className="af-nav-shell">
        <div className="af-nav-pill">
          <a
            href="/"
            className="af-brand"
            onClick={(e) => {
              if (onNavigateHome) {
                e.preventDefault();
                onNavigateHome();
              }
            }}
            aria-label="DV Analytics Home"
          >
            <span className="af-brand-badge">
              <img src="/DV-Logo.png" alt="DV Analytics" className="af-brand-logo" />
            </span>
          </a>

          <nav className="af-nav-links" aria-label="Primary navigation">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={`af-nav-link ${activeNav === item.id ? 'is-active' : ''}`}
                onClick={(e) => scrollToId(e, item.id)}
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="af-nav-actions">
            <a href={PHONE_HREF} className="af-btn af-btn--ghost-dark af-nav-call">
              <PhoneIcon />
              <span>{PHONE_DISPLAY}</span>
            </a>
            <button
              type="button"
              onClick={() => setIsBrochureOpen(true)}
              className="af-btn af-btn--ghost-dark af-nav-call"
            >
              <DownloadIcon />
              <span>Brochure</span>
            </button>
            <button type="button" onClick={scrollToForm} className="af-btn af-btn--primary af-nav-cta">
              Apply Now →
            </button>
            <button
              type="button"
              className="af-menu-btn"
              aria-label="Toggle menu"
              aria-expanded={mobileMenuOpen}
              onClick={() => setMobileMenuOpen((p) => !p)}
            >
              {mobileMenuOpen ? '✕' : '☰'}
            </button>
          </div>

          <div
            className="af-nav-progress"
            style={{ transform: `scaleX(${scrollProgress})` }}
            aria-hidden="true"
          />
        </div>

        {mobileMenuOpen && (
          <div className="af-mobile-menu">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className="af-m-link"
                onClick={(e) => scrollToId(e, item.id)}
              >
                {item.label}
              </a>
            ))}
            <div className="af-m-actions">
              <a href={PHONE_HREF} className="af-btn af-btn--ghost-dark">
                <PhoneIcon />
                <span>Call Now</span>
              </a>
              <button
                type="button"
                className="af-btn af-btn--primary"
                onClick={() => {
                  setMobileMenuOpen(false);
                  setIsBrochureOpen(true);
                }}
              >
                <DownloadIcon />
                <span>Brochure</span>
              </button>
            </div>
          </div>
        )}
      </header>

      <main>
        {/* ===================================================================
            ACT I — FULL-BLEED OBSIDIAN CINEMATIC HERO + PAPER DOSSIER FORM
           =================================================================== */}
        <section className="af-hero" id="title">
          <div className="af-hero-mesh" aria-hidden="true" />
          <svg className="af-hero-svg" viewBox="0 0 1280 680" fill="none" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
            <path
              className="af-stream-line"
              d="M -40 160 C 200 160, 280 280, 500 260 C 700 240, 820 100, 1080 140 L 1320 170"
              stroke="rgba(59, 130, 246, 0.32)"
              strokeWidth="1.5"
            />
            <path
              className="af-stream-line"
              d="M -40 480 C 220 460, 340 340, 580 390 C 800 435, 920 530, 1140 450 L 1320 410"
              stroke="rgba(255, 87, 34, 0.28)"
              strokeWidth="1.5"
            />
            <circle cx="500" cy="260" r="4" fill="#3b82f6" />
            <circle cx="580" cy="390" r="4" fill="#ff5722" />
            <circle cx="1080" cy="140" r="4" fill="#3b82f6" />
          </svg>

          <div className="af-wrap af-hero-grid">
            <div className="af-hero-copy">
              <span className="af-hero-kicker">
                <span className="af-live-dot" />
                DV Analytics • Flagship APIDS Program
              </span>

              <h1 className="af-hero-title">
                Data Science &amp;{' '}
                <span className="af-italic">AI Deployment</span>{' '}
                Program
              </h1>

              <p className="af-hero-sub">
                End-to-End Learning Roadmap — From Data Foundations to Enterprise AI Deployment
                &amp; Business Consulting.
              </p>

              <div className="af-hero-specs">
                <div className="af-hero-spec">
                  <span className="af-hero-spec-label">Duration</span>
                  <span className="af-hero-spec-val">6–8 Months</span>
                </div>
                <div className="af-hero-spec">
                  <span className="af-hero-spec-label">Format</span>
                  <span className="af-hero-spec-val">Live Online &amp; Campus</span>
                </div>
                <div className="af-hero-spec">
                  <span className="af-hero-spec-label">Depth</span>
                  <span className="af-hero-spec-val">14 Modules • 4 Phases</span>
                </div>
                <div className="af-hero-spec">
                  <span className="af-hero-spec-label">Career</span>
                  <span className="af-hero-spec-val">100% Placement Support</span>
                </div>
              </div>

              <div className="af-hero-ctas">
                <button
                  type="button"
                  onClick={() => setIsBrochureOpen(true)}
                  className="af-btn af-btn--primary"
                >
                  <DownloadIcon />
                  <span>Download Brochure</span>
                </button>
                <a href={PHONE_HREF} className="af-btn af-btn--ghost-dark">
                  <PhoneIcon />
                  <span>Call Advisor: {PHONE_DISPLAY}</span>
                </a>
              </div>

              <div className="af-hero-proof">
                <span><strong>16+ Years</strong> Training Excellence</span>
                <span><strong>10,000+</strong> Learners Enrolled</span>
                <span><strong>Bengaluru • Bhubaneswar • Dubai</strong></span>
              </div>
            </div>

            {/* Paper-White Application Dossier */}
            <div className="af-dossier-card" id="apids-hero-lead-form">
              {isSubmitted ? (
                <div className="af-success-box">
                  <h3 style={{ color: '#065f46' }}>Redirecting to Thank You Page...</h3>
                  <p style={{ color: '#047857', fontSize: '0.92rem' }}>
                    Thank you, <strong>{formData.name}</strong>. Taking you to your confirmation
                    and brochure download page.
                  </p>
                  <button
                    type="button"
                    onClick={() => window.location.assign('/lp/apids/thank-you/')}
                    className="af-btn af-btn--primary af-submit"
                  >
                    Continue to Thank You Page →
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="af-form" noValidate>
                  <div className="af-hp" aria-hidden="true">
                    <label htmlFor="apids-website-url">Website</label>
                    <input
                      id="apids-website-url"
                      name="website_url"
                      type="text"
                      value={honeypot}
                      onChange={(e) => setHoneypot(e.target.value)}
                      tabIndex={-1}
                      autoComplete="off"
                    />
                  </div>

                  <div className="af-dossier-top">
                    <span className="af-dossier-tag">APIDS • Data Science &amp; AI</span>
                    <span className="af-dossier-code">COHORT ADMISSIONS</span>
                  </div>

                  <h2>Register for APIDS</h2>
                  <p className="af-dossier-sub">
                    Book free counselling or reserve your seat for the upcoming batch.
                  </p>

                  {formError && <div className="af-err-banner" role="alert">{formError}</div>}

                  <div className="af-field">
                    <label className="af-label" htmlFor="af-name">Full Name *</label>
                    <input
                      id="af-name"
                      type="text"
                      className={`af-input ${fieldErrors.name ? 'is-error' : ''}`}
                      placeholder="Enter your full name"
                      value={formData.name}
                      maxLength={NAME_MAX_LENGTH}
                      required
                      onChange={(e) => handleFieldChange('name', e.target.value)}
                      onBlur={(e) => handleFieldBlur('name', e.target.value)}
                    />
                    {fieldErrors.name && <span className="af-err" role="alert">{fieldErrors.name}</span>}
                  </div>

                  <div className="af-row-2">
                    <div className="af-field">
                      <label className="af-label" htmlFor="af-email">Email *</label>
                      <input
                        id="af-email"
                        type="email"
                        className={`af-input ${fieldErrors.email ? 'is-error' : ''}`}
                        placeholder="name@example.com"
                        value={formData.email}
                        maxLength={EMAIL_MAX_LENGTH}
                        required
                        onChange={(e) => handleFieldChange('email', e.target.value)}
                        onBlur={(e) => handleFieldBlur('email', e.target.value)}
                      />
                      {fieldErrors.email && <span className="af-err" role="alert">{fieldErrors.email}</span>}
                    </div>

                    <div className="af-field">
                      <label className="af-label" htmlFor="af-phone">Phone *</label>
                      <input
                        id="af-phone"
                        type="tel"
                        inputMode="numeric"
                        className={`af-input ${fieldErrors.phone ? 'is-error' : ''}`}
                        placeholder="10-digit mobile"
                        value={formData.phone}
                        maxLength={PHONE_EXACT_LENGTH + 3}
                        required
                        onChange={(e) => handleFieldChange('phone', e.target.value)}
                        onBlur={(e) => handleFieldBlur('phone', e.target.value)}
                      />
                      {fieldErrors.phone && <span className="af-err" role="alert">{fieldErrors.phone}</span>}
                    </div>
                  </div>

                  <div className="af-row-2">
                    <div className="af-field">
                      <label className="af-label">Qualification *</label>
                      <FoundrySelect
                        options={QUALIFICATION_OPTIONS}
                        value={formData.qualification}
                        placeholder="Select qualification"
                        required
                        hasError={Boolean(fieldErrors.qualification)}
                        onChange={(v) => handleFieldChange('qualification', v)}
                      />
                      {fieldErrors.qualification && <span className="af-err" role="alert">{fieldErrors.qualification}</span>}
                    </div>

                    <div className="af-field">
                      <label className="af-label">Experience *</label>
                      <FoundrySelect
                        options={EXPERIENCE_OPTIONS}
                        value={formData.experience}
                        placeholder="Select experience"
                        required
                        hasError={Boolean(fieldErrors.experience)}
                        onChange={(v) => handleFieldChange('experience', v)}
                      />
                      {fieldErrors.experience && <span className="af-err" role="alert">{fieldErrors.experience}</span>}
                    </div>
                  </div>

                  <div className="af-field">
                    <label className="af-label">State / Location *</label>
                    <FoundrySelect
                      options={LOCATION_OPTIONS}
                      value={formData.state}
                      placeholder="Select your state / location"
                      required
                      hasError={Boolean(fieldErrors.state)}
                      onChange={(v) => handleFieldChange('state', v)}
                    />
                    {fieldErrors.state && <span className="af-err" role="alert">{fieldErrors.state}</span>}
                  </div>

                  <button type="submit" className="af-btn af-btn--primary af-submit" disabled={isSubmitting}>
                    {isSubmitting ? 'Submitting Registration...' : 'REGISTER NOW →'}
                  </button>

                  <p className="af-privacy">Your information is strictly confidential. No spam.</p>
                </form>
              )}
            </div>
          </div>
        </section>

        {/* ===================================================================
            ACT II — ABOUT THE COURSE (WARM PAPER MANIFESTO + 7-STAGE DECK)
           =================================================================== */}
        <section className="af-sec-paper" id="about">
          <div className="af-wrap">
            <span className="af-eyebrow">About The Course</span>
            <h2 className="af-manifesto-quote">
              From Raw Data to Business Intelligence. From Predictive Models to{' '}
              <span className="af-italic">Autonomous AI.</span> From Learning to Enterprise Deployment.
            </h2>

            <div className="af-about-spread">
              <div className="af-about-copy">
                <p className="af-about-p">
                  The <strong>Advanced Program in Industrial Data Science with AI Deployment (APIDS)</strong>{' '}
                  is engineered to close the gap between classroom notebooks and live enterprise AI.
                  Instead of stopping at isolated models, you master the entire lifecycle — analytics,
                  machine learning, Generative AI, Agentic AI, cloud deployment, data engineering, and
                  business consulting.
                </p>

                <div className="af-objective-plate">
                  <span className="af-objective-tag">Program Objective</span>
                  <p>
                    To transform graduates and working professionals into industry-ready Data Science
                    &amp; AI professionals with end-to-end capabilities in data management, advanced
                    analytics, artificial intelligence, data engineering, production deployment and
                    strategic business consulting.
                  </p>
                </div>
              </div>

              {/* Interactive 7-Stage Transformation Accordion */}
              <div className="af-stage-deck" aria-label="7 Core Professional Capabilities">
                {TRANSFORMATION_STAGES.map((stage, idx) => {
                  const isOpen = openStageIdx === idx;
                  return (
                    <div key={stage.verb} className={`af-stage-row ${isOpen ? 'is-open' : ''}`}>
                      <button
                        type="button"
                        className="af-stage-trigger"
                        aria-expanded={isOpen}
                        onClick={() => setOpenStageIdx(idx)}
                      >
                        <span className="af-stage-left">
                          <span className="af-stage-num">{stage.num}</span>
                          <span className="af-stage-verb">{stage.verb}</span>
                        </span>
                        <span className="af-stage-phase">{stage.phase}</span>
                      </button>
                      {isOpen && <div className="af-stage-body">{stage.detail}</div>}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* ===================================================================
            ACT III — KEY HIGHLIGHTS (ASYMMETRIC 12-COLUMN BENTO)
           =================================================================== */}
        <section className="af-sec-white" id="highlights">
          <div className="af-wrap">
            <span className="af-eyebrow">Key Highlights</span>
            <h2 className="af-sec-title">
              Engineered for Depth, <span className="af-italic af-accent-text">Built for Hiring.</span>
            </h2>
            <p className="af-sec-lead" style={{ color: 'var(--af-ink-muted)' }}>
              Every component of APIDS is designed around what enterprise AI hiring managers actually evaluate.
            </p>

            <div className="af-bento">
              <article className="af-bento-card af-bento-card--hero">
                <span className="af-bento-num">01 / COMPLETE ARCHITECTURE</span>
                <div>
                  <h3>14 Structured Modules Across 4 Career Phases</h3>
                  <p>
                    A clear, linear mastery path from Excel + AI, SQL, Power BI, SAS &amp; Python
                    through ML, Deep Learning, NLP, LLMs, Agentic AI, MLOps, LLMOps, Data Engineering,
                    and Business Consulting.
                  </p>
                </div>
                <div className="af-bento-phases-bar">
                  <span className="af-bento-phase-chip">P1 • Foundations</span>
                  <span className="af-bento-phase-chip">P2 • ML &amp; GenAI</span>
                  <span className="af-bento-phase-chip">P3 • MLOps &amp; DE</span>
                  <span className="af-bento-phase-chip">P4 • Consulting</span>
                </div>
              </article>

              <article className="af-bento-card af-bento-card--accent">
                <span className="af-bento-num">02 / CAREER OUTCOMES</span>
                <div>
                  <h3>100% Placement Support</h3>
                  <p>
                    Structured resume &amp; portfolio reviews, technical mock interviews, assessment
                    practice, and hiring opportunity coordination.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={scrollToForm}
                  className="af-btn af-btn--ink"
                  style={{ alignSelf: 'flex-start' }}
                >
                  Book Free Counselling →
                </button>
              </article>

              <article className="af-bento-card af-bento-card--third">
                <span className="af-bento-num">03 / FORMAT</span>
                <div>
                  <h3>Live Mentor-Led Training</h3>
                  <p>
                    Interactive instructor-led sessions available Online and in-person at our
                    Bengaluru and Bhubaneswar centers.
                  </p>
                </div>
              </article>

              <article className="af-bento-card af-bento-card--third">
                <span className="af-bento-num">04 / DEPLOYMENT</span>
                <div>
                  <h3>Production MLOps &amp; LLMOps</h3>
                  <p>
                    Go beyond notebooks — build APIs, RAG systems, Agentic AI workflows, and
                    monitored cloud deployments.
                  </p>
                </div>
              </article>

              <article className="af-bento-card af-bento-card--third">
                <span className="af-bento-num">05 / PORTFOLIO</span>
                <div>
                  <h3>Real-Time Industry Projects</h3>
                  <p>
                    Hands-on case studies across Banking, Insurance, Retail, E-Commerce, Telecom,
                    and Healthcare with 1-on-1 mentor feedback.
                  </p>
                </div>
              </article>
            </div>
          </div>
        </section>

        {/* ===================================================================
            ACT IV — WHY THIS COURSE (OBSIDIAN MARKET INTELLIGENCE STUDIO)
           =================================================================== */}
        <section className="af-sec-obsidian" id="why-this-course">
          <div className="af-wrap">
            <span className="af-eyebrow">Why This Course • Market Data</span>
            <h2 className="af-sec-title">
              Why Enterprises Pay a Premium for{' '}
              <span className="af-italic af-accent-text">Deployment-Ready</span> AI Talent
            </h2>
            <p className="af-sec-lead">
              Building an isolated model is only half the job. Organizations hire professionals who
              connect data pipelines, AI applications, cloud deployment, and measurable ROI.
            </p>

            <div className="af-kpi-strip">
              {MARKET_KPIS.map((kpi) => (
                <div key={kpi.label} className="af-kpi-cell">
                  <span
                    className={`af-kpi-val af-counter ${kpi.hot ? 'is-hot' : ''}`}
                    data-target={kpi.target}
                    data-tenths={kpi.isDecimalTenths ? 'true' : 'false'}
                    data-prefix={kpi.prefix}
                    data-suffix={kpi.suffix}
                  >
                    {kpi.value}
                  </span>
                  <span className="af-kpi-label">{kpi.label}</span>
                  <p className="af-kpi-note">{kpi.note}</p>
                </div>
              ))}
            </div>

            {/* Interactive India 2026-27 Market Data Explorer */}
            <div className="af-market-explorer">
              <div className="af-market-head">
                <div>
                  <h3 style={{ fontSize: '1.22rem', fontWeight: 800 }}>
                    India AI &amp; Data Science Benchmarks (2026–27)
                  </h3>
                  <p style={{ fontSize: '0.86rem', color: 'var(--af-ink-muted)', marginTop: '2px' }}>
                    Explore salary progression, reported AI skill shortages, and role-wise CTC bands.
                  </p>
                </div>

                <div
                  ref={marketTabsRef}
                  className="af-market-tabs"
                  role="tablist"
                  aria-label="Market data views"
                >
                  {marketGlider.ready && (
                    <span
                      className="af-market-tab-glider"
                      style={{
                        width: `${marketGlider.width}px`,
                        transform: `translateX(${marketGlider.left}px)`,
                      }}
                      aria-hidden="true"
                    />
                  )}
                  <button
                    type="button"
                    role="tab"
                    aria-selected={marketTab === 'salary'}
                    className={`af-market-tab ${marketTab === 'salary' ? 'is-active' : ''}`}
                    onClick={() => setMarketTab('salary')}
                  >
                    Salary by Experience
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={marketTab === 'shortage'}
                    className={`af-market-tab ${marketTab === 'shortage' ? 'is-active' : ''}`}
                    onClick={() => setMarketTab('shortage')}
                  >
                    Talent Shortage
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={marketTab === 'roles'}
                    className={`af-market-tab ${marketTab === 'roles' ? 'is-active' : ''}`}
                    onClick={() => setMarketTab('roles')}
                  >
                    Salary by Role
                  </button>
                </div>
              </div>

              {marketTab === 'salary' && (
                <div key="salary" className="af-market-panel">
                  <div className="af-bar-rows">
                    {SALARY_BY_EXPERIENCE.map((row, idx) => (
                      <div key={row.exp} className="af-bar-row" style={{ '--row-i': idx } as React.CSSProperties}>
                        <div className="af-bar-meta">
                          <div className="af-bar-left">
                            <span className="af-bar-title">{row.exp}</span>
                            <span className={`af-demand-pill ${row.peak ? 'is-peak' : ''}`}>
                              {row.demand} Demand
                            </span>
                          </div>
                          <span className="af-bar-val">{row.range}</span>
                        </div>
                        <div className="af-bar-track" aria-hidden="true">
                          <div className="af-bar-potential" style={{ width: `${row.maxPct}%` }} />
                          <div className="af-bar-base" style={{ width: `${row.basePct}%` }} />
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className="af-bar-legend">
                    <div className="af-legend-items">
                      <span>
                        <span className="af-legend-dot" style={{ background: 'var(--af-cobalt)' }} />
                        Lower estimate
                      </span>
                      <span>
                        <span className="af-legend-dot" style={{ background: '#93c5fd' }} />
                        Additional earning potential
                      </span>
                    </div>
                    <span>Indicative CTC synthesized from Naukri, Instahyre &amp; 2026 hiring reports.</span>
                  </div>
                </div>
              )}

              {marketTab === 'shortage' && (
                <div key="shortage" className="af-market-panel">
                  <div className="af-bar-rows">
                    {TALENT_SHORTAGE_SKILLS.map((item, idx) => (
                      <div key={item.skill} className="af-bar-row" style={{ '--row-i': idx } as React.CSSProperties}>
                        <div className="af-bar-meta">
                          <span className="af-bar-title">{item.skill}</span>
                          <span className="af-bar-val">{item.pct}%</span>
                        </div>
                        <div className="af-bar-track" aria-hidden="true">
                          <div className="af-bar-shortage" style={{ width: `${item.pct}%` }} />
                        </div>
                      </div>
                    ))}
                  </div>
                  <div className="af-bar-legend">
                    <span>Source: Quess India AI Workforce Analysis Report, June 2026.</span>
                    <span>Reported talent shortage across India&apos;s enterprise AI roles.</span>
                  </div>
                </div>
              )}

              {marketTab === 'roles' && (
                <div key="roles" className="af-market-panel">
                  <div className="af-role-salary-grid">
                    {ROLE_SALARY_BENCHMARKS.map((row, idx) => (
                      <article
                        key={row.role}
                        className={`af-role-salary-card ${row.featured ? 'is-featured' : ''}`}
                        style={{ '--row-i': idx } as React.CSSProperties}
                      >
                        <div className="af-role-salary-top">
                          <h4 className="af-role-salary-name">{row.role}</h4>
                          <span className="af-role-tier-tag">{row.tier}</span>
                        </div>

                        <div className="af-role-salary-bands">
                          <div className="af-role-band">
                            <span className="af-role-band-exp">3–5 Years</span>
                            <span className="af-role-band-ctc">{row.mid}</span>
                          </div>
                          <span className="af-role-arrow" aria-hidden="true">→</span>
                          <div className="af-role-band af-role-band--right">
                            <span className="af-role-band-exp">7+ Years</span>
                            <span className={`af-role-band-ctc ${row.featured ? 'is-peak' : ''}`}>
                              {row.senior}
                            </span>
                          </div>
                        </div>

                        <div className="af-bar-track" aria-hidden="true">
                          <div className="af-bar-shortage" style={{ width: `${row.ceilPct}%` }} />
                        </div>
                      </article>
                    ))}
                  </div>
                  <div className="af-bar-legend">
                    <span>Higher packages are common in leading product companies and Global Capability Centres (GCCs).</span>
                  </div>
                </div>
              )}
            </div>

            <div className="af-sector-grid">
              {INDUSTRY_SECTORS.map((item) => (
                <article key={item.sector} className="af-sector-card">
                  <img src={item.img} alt={`${item.sector} — ${item.title}`} loading="lazy" />
                  <div className="af-sector-content">
                    <span className="af-sector-tag">{item.sector}</span>
                    <h3>{item.title}</h3>
                    <p>{item.desc}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ===================================================================
            ACT V — LEARNING PATH (ISOMETRIC INTERACTIVE FLOWCHART)
           =================================================================== */}
        <div className="af-roadmap-plate" id="learning-path">
          <CourseRoadmapFlowchart course="apids" showDetailCards={false} />
        </div>

        {/* ===================================================================
            ACT VI — WHO CAN JOIN (EDITORIAL SPLIT)
           =================================================================== */}
        <section className="af-sec-paper" id="who-can">
          <div className="af-wrap af-who-grid">
            <div className="af-who-sticky">
              <span className="af-eyebrow">Who Can Join</span>
              <h2 className="af-sec-title">
                Any Graduate Can <span className="af-italic af-accent-text">Engineer AI.</span>
              </h2>
              <p className="af-sec-lead" style={{ color: 'var(--af-ink-muted)', marginTop: 0 }}>
                Our foundation-first pedagogy starts from data basics and builds step by step into
                enterprise AI deployment. Prior coding experience is helpful, not mandatory.
              </p>

              <div className="af-degrees-wrap">
                {ELIGIBLE_DEGREES.map((d) => (
                  <span key={d} className="af-degree-chip">{d}</span>
                ))}
              </div>
            </div>

            <div className="af-who-list">
              {WHO_PERSONAS.map((p) => (
                <article key={p.num} className="af-who-item">
                  <span className="af-who-num">{p.num}</span>
                  <div>
                    <h3>{p.title}</h3>
                    <p>{p.desc}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ===================================================================
            ACT VII — CURRICULUM (OBSIDIAN SPLIT-SCREEN 4-PHASE STUDIO)
           =================================================================== */}
        <section className="af-sec-obsidian" id="curriculum">
          <div className="af-wrap">
            <span className="af-eyebrow">Curriculum • 4 Phases • 14 Modules</span>
            <h2 className="af-sec-title">
              End-to-End 14-Module <span className="af-italic af-accent-text">Syllabus</span>
            </h2>
            <p className="af-sec-lead">
              Filter by phase or explore the complete 14-module progression from Excel &amp; SQL to
              Agentic AI, MLOps, LLMOps, Data Engineering, and Business Consulting.
            </p>

            <div className="af-curr-layout">
              <aside className="af-curr-sidebar" role="tablist" aria-label="Curriculum phases">
                <button
                  type="button"
                  role="tab"
                  aria-selected={activePhase === 'all'}
                  className={`af-phase-nav-btn ${activePhase === 'all' ? 'is-active' : ''}`}
                  onClick={() => setActivePhase('all')}
                >
                  <span className="af-phase-nav-tag">COMPLETE ROADMAP</span>
                  <span className="af-phase-nav-title">All 14 Modules</span>
                </button>
                {CURRICULUM_PHASES.map((phase) => (
                  <button
                    key={phase.id}
                    type="button"
                    role="tab"
                    aria-selected={activePhase === phase.id}
                    className={`af-phase-nav-btn ${activePhase === phase.id ? 'is-active' : ''}`}
                    onClick={() => setActivePhase(phase.id)}
                  >
                    <span className="af-phase-nav-tag">{phase.tag} • {phase.modules.length} {phase.modules.length === 1 ? 'MODULE' : 'MODULES'}</span>
                    <span className="af-phase-nav-title">{phase.shortLabel}</span>
                  </button>
                ))}
              </aside>

              <div className="af-curr-panels">
                {visiblePhases.map((phase) => (
                  <div
                    key={phase.id}
                    className="af-phase-plate"
                    style={{ '--p-color': phase.color } as React.CSSProperties}
                  >
                    <div className="af-phase-plate-head">
                      <div style={{ display: 'flex', alignItems: 'center', gap: '12px', flexWrap: 'wrap' }}>
                        <span className="af-phase-badge">{phase.tag}</span>
                        <h3>{phase.title}</h3>
                      </div>
                    </div>

                    <div>
                      {phase.modules.map((m) => (
                        <article key={m.num} className="af-mod-row">
                          <span className="af-mod-num">{m.num}</span>
                          <h4 className="af-mod-title">{m.title}</h4>
                          <p className="af-mod-desc">{m.description}</p>
                        </article>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="af-curr-note-bar">
              <p>
                <strong>Curriculum design note:</strong> The 14 modules
                retain our original sequence and are organized into four learning phases. Foundational
                data engineering concepts can also be introduced before MLOps and LLMOps to support
                practical deployment.
              </p>
              <button
                type="button"
                onClick={() => setIsBrochureOpen(true)}
                className="af-btn af-btn--primary"
              >
                <DownloadIcon />
                <span>Download Detailed Brochure</span>
              </button>
            </div>
          </div>
        </section>

        {/* ===================================================================
            ACT VIII — LEARNING OUTCOMES (INTERACTIVE ROLE-TO-SKILL MATRIX)
           =================================================================== */}
        <section className="af-sec-paper" id="outcomes">
          <div className="af-wrap">
            <span className="af-eyebrow">Learning Outcomes &amp; Career Paths</span>
            <h2 className="af-sec-title">
              11 Core Competencies. <span className="af-italic af-accent-text">12 High-Growth Roles.</span>
            </h2>
            <p className="af-sec-lead" style={{ color: 'var(--af-ink-muted)' }}>
              Select any target career role on the right to see the exact competencies APIDS equips you with.
            </p>

            <div className="af-outcomes-grid">
              <div className="af-matrix-card">
                <div className="af-meter-head">
                  <span className="af-meter-label">
                    {selectedRole
                      ? `${matchedSkills.length} of ${LEARNING_OUTCOMES.length} Competencies Matched — ${selectedRole}`
                      : `All ${LEARNING_OUTCOMES.length} Core Competencies`}
                  </span>
                  <div className="af-meter-track" aria-hidden="true">
                    <div
                      className="af-meter-fill"
                      style={{
                        width: `${Math.round(
                          ((selectedRole ? matchedSkills.length : LEARNING_OUTCOMES.length) /
                            LEARNING_OUTCOMES.length) *
                            100,
                        )}%`,
                      }}
                    />
                  </div>
                </div>

                <table className="af-comp-table">
                  <tbody>
                    {LEARNING_OUTCOMES.map((row) => {
                      const isHit = Boolean(selectedRole && matchedSkills.includes(row.competency));
                      const isDim = Boolean(selectedRole && !isHit);
                      return (
                        <tr key={row.competency} className={isHit ? 'is-hit' : isDim ? 'is-dim' : ''}>
                          <td className="af-comp-name">{row.competency}</td>
                          <td style={{ color: 'var(--af-ink-muted)' }}>{row.capability}</td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>

              <div className="af-roles-box">
                <div>
                  <span className="af-eyebrow" style={{ marginBottom: '6px' }}>Interactive Role Matcher</span>
                  <h3 style={{ fontSize: '1.3rem', fontWeight: 800 }}>Career Opportunities</h3>
                </div>

                <div className="af-roles-grid">
                  {CAREER_ROLES.map((role) => (
                    <button
                      key={role}
                      type="button"
                      className={`af-role-btn ${selectedRole === role ? 'is-active' : ''}`}
                      onClick={() => setSelectedRole((p) => (p === role ? null : role))}
                    >
                      <span className="af-role-dot" />
                      <span>{role}</span>
                    </button>
                  ))}
                </div>

                <button type="button" onClick={scrollToForm} className="af-btn af-btn--ink" style={{ width: '100%' }}>
                  Get Personalized Career Roadmap →
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* ===================================================================
            ACT IX — KNOW YOUR FACULTIES
           =================================================================== */}
        <section className="af-sec-white" id="faculty">
          <div className="af-wrap">
            <span className="af-eyebrow">Know Your Faculties</span>
            <h2 className="af-sec-title">
              Mentored by <span className="af-italic af-accent-text">Industry Veterans.</span>
            </h2>
            <p className="af-sec-lead" style={{ color: 'var(--af-ink-muted)' }}>
              Learn directly from founders, published authors, and enterprise AI practitioners with
              decades of corporate consulting and delivery leadership.
            </p>

            <div className="af-faculty-grid">
              {FACULTIES.map((f) => (
                <article key={f.name} className="af-faculty-card">
                  <div className="af-faculty-head">
                    <img src={f.img} alt={f.name} className="af-faculty-img" loading="lazy" />
                    <div>
                      <span className="af-faculty-role">{f.role}</span>
                      <h3 className="af-faculty-name">{f.name}</h3>
                      <p className="af-faculty-edu">{f.edu}</p>
                    </div>
                  </div>
                  <ul className="af-faculty-list">
                    {f.points.map((pt) => (
                      <li key={pt}>{pt}</li>
                    ))}
                  </ul>
                  <div className="af-faculty-foot">
                    <strong>{f.clientsLabel}</strong> {f.clientsList}
                  </div>
                </article>
              ))}
            </div>

            <div className="af-mentors-callout">
              <strong>Specialized GenAI &amp; Agentic AI Mentors:</strong> Alongside our founding
              faculty, Generative AI, Agentic AI, and Cloud Deployment modules are supported by
              senior industry practitioners (including ex-Google and enterprise AI leaders).
            </div>
          </div>
        </section>

        {/* ===================================================================
            ACT X — OUR SUCCESS (OBSIDIAN PROOF WALL)
           =================================================================== */}
        <section className="af-sec-obsidian" id="success">
          <div className="af-wrap">
            <span className="af-eyebrow">Our Success</span>
            <h2 className="af-sec-title">
              Proven Track Record &amp; <span className="af-italic af-accent-text">Verified Placements</span>
            </h2>

            <div className="af-legacy-strip">
              <div className="af-legacy-cell">
                <strong className="af-counter" data-target="16" data-suffix="+ Years">16+ Years</strong>
                <span>Training Legacy</span>
              </div>
              <div className="af-legacy-cell">
                <strong className="af-counter" data-target="10000" data-comma="true" data-suffix="+">10,000+</strong>
                <span>Learners Enrolled</span>
              </div>
              <div className="af-legacy-cell">
                <strong className="af-counter" data-target="1800" data-comma="true" data-suffix="+">1,800+</strong>
                <span>Professionals Trained</span>
              </div>
              <div className="af-legacy-cell">
                <strong>Global MNCs</strong>
                <span>Alumni Network</span>
              </div>
            </div>

            <div className="af-companies-plate">
              <CompaniesSection />
            </div>
          </div>

          <div className="af-stories-marquee" title="Hover to pause • Click any story to register">
            <div className="af-stories-track">
              <div className="af-stories-set">
                {STORY_POSTERS.map((poster, idx) => (
                  <div
                    key={`p1-${idx}-${poster}`}
                    className="af-story-tile"
                    onClick={scrollToForm}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') scrollToForm();
                    }}
                  >
                    <img
                      src={`/Success Stories/${poster}`}
                      alt={`DV Analytics Student Placement Story ${idx + 1}`}
                      loading={idx < 4 ? 'eager' : 'lazy'}
                    />
                  </div>
                ))}
              </div>
              <div className="af-stories-set" aria-hidden="true">
                {STORY_POSTERS.map((poster, idx) => (
                  <div
                    key={`p2-${idx}-${poster}`}
                    className="af-story-tile"
                    onClick={scrollToForm}
                    role="button"
                    tabIndex={-1}
                  >
                    <img src={`/Success Stories/${poster}`} alt="" loading="lazy" />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ===================================================================
            ACT XI — STUDENTS FEEDBACK
           =================================================================== */}
        <section
          className="af-sec-paper"
          id="feedback"
          onMouseEnter={() => setReviewPaused(true)}
          onMouseLeave={() => setReviewPaused(false)}
        >
          <div className="af-wrap">
            <div className="af-reviews-head">
              <div>
                <span className="af-eyebrow">Students Feedback</span>
                <h2 className="af-sec-title">
                  Verified <span className="af-italic af-accent-text">Google Reviews</span>
                </h2>
              </div>

              <div className="af-review-nav">
                <button type="button" className="af-circle-btn" onClick={prevReview} aria-label="Previous reviews">
                  ←
                </button>
                <button type="button" className="af-circle-btn" onClick={nextReview} aria-label="Next reviews">
                  →
                </button>
                <a
                  href={GOOGLE_REVIEWS_LINK}
                  target="_blank"
                  rel="noreferrer"
                  className="af-btn af-btn--outline-light"
                >
                  All Google Reviews ↗
                </a>
              </div>
            </div>

            <div className="af-reviews-grid">
              {visibleReviews.map((rev) => (
                <article key={rev.id} className="af-review-card">
                  <div style={{ color: '#f59e0b', letterSpacing: '2px', fontSize: '0.95rem' }} aria-label={`${rev.rating} out of 5 stars`}>
                    {'★'.repeat(rev.rating)}
                  </div>
                  <p className="af-review-quote">“{rev.text}”</p>
                  <div className="af-review-by">
                    <span className="af-review-dot" style={{ background: rev.avatarBg }}>
                      {rev.name.charAt(0).toUpperCase()}
                    </span>
                    <div>
                      <div style={{ fontWeight: 700, fontSize: '0.94rem' }}>{rev.name}</div>
                      <div style={{ fontSize: '0.79rem', color: 'var(--af-ink-muted)' }}>
                        Verified Google Review • {rev.date}
                      </div>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ===================================================================
            ACT XII — FAQs (2-COLUMN ARCHITECTURAL SPLIT)
           =================================================================== */}
        <section className="af-sec-white" id="faqs">
          <div className="af-wrap af-faq-layout">
            <div className="af-faq-aside">
              <span className="af-eyebrow">FAQs</span>
              <h2 className="af-sec-title">
                Questions, <span className="af-italic af-accent-text">Answered Clearly.</span>
              </h2>
              <p className="af-sec-lead" style={{ color: 'var(--af-ink-muted)', marginTop: 0 }}>
                Straightforward answers on prerequisites, coding expectations, duration, and placement support.
              </p>

              <div className="af-faq-call-card">
                <strong style={{ fontSize: '1rem' }}>Still deciding between Data Analytics and APIDS?</strong>
                <p style={{ fontSize: '0.89rem', color: 'var(--af-ink-muted)' }}>
                  Speak directly with an academic counsellor for a 10-minute career fit check.
                </p>
                <a href={PHONE_HREF} className="af-btn af-btn--ink" style={{ alignSelf: 'flex-start' }}>
                  <PhoneIcon />
                  <span>Call {PHONE_DISPLAY}</span>
                </a>
              </div>
            </div>

            <div className="af-faq-list">
              <details className="af-faq-item" open>
                <summary>1. Data Science vs Data Analytics: Which career is better, and why?</summary>
                <div className="af-faq-body">
                  <p>
                    Both are valuable careers. The right path depends on whether you prefer business
                    reporting or building and deploying predictive AI systems.
                  </p>
                  <div className="af-faq-table-wrap">
                    <table className="af-faq-table">
                      <thead>
                        <tr>
                          <th>Area</th>
                          <th>Data Analytics</th>
                          <th>Data Science &amp; AI Deployment (APIDS)</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr>
                          <td><strong>Main focus</strong></td>
                          <td>Analyze data &amp; explain business performance</td>
                          <td>Build predictive models &amp; deploy AI solutions</td>
                        </tr>
                        <tr>
                          <td><strong>Typical work</strong></td>
                          <td>Reports, dashboards, KPI tracking</td>
                          <td>Prediction, GenAI/Agentic apps, MLOps &amp; LLMOps</td>
                        </tr>
                        <tr>
                          <td><strong>Core skills</strong></td>
                          <td>SQL, Excel, Power BI/Tableau, statistics</td>
                          <td>Python, SQL, ML, DL, LLMs, Agentic AI, MLOps &amp; DE</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>
              </details>

              <details className="af-faq-item">
                <summary>2. Can I join APIDS as a non-technical graduate?</summary>
                <div className="af-faq-body">
                  Yes. Graduates from commerce, management, arts, science, and engineering backgrounds
                  can start from the foundations and progress systematically to deployment.
                </div>
              </details>

              <details className="af-faq-item">
                <summary>3. How much coding is required?</summary>
                <div className="af-faq-body">
                  Coding is taught step by step — SQL, Python, APIs, and deployment workflows. You do
                  not need to arrive as a programmer, but consistent weekly practice is essential.
                </div>
              </details>

              <details className="af-faq-item">
                <summary>4. Is advanced mathematics required before joining?</summary>
                <div className="af-faq-body">
                  No. Practical probability, statistics, hypothesis testing, and applied linear algebra
                  are built cleanly during the program.
                </div>
              </details>

              <details className="af-faq-item">
                <summary>5. How long does the program take to complete?</summary>
                <div className="af-faq-body">
                  APIDS runs for 6–8 months of structured mentor-led training, with a recommended
                  10–15 hours per week of personal practice and project work.
                </div>
              </details>

              <details className="af-faq-item">
                <summary>6. What does 100% placement support include?</summary>
                <div className="af-faq-body">
                  Structured placement support under written enrollment terms — resume &amp; portfolio
                  reviews, mock interviews, assessment practice, and hiring coordination. Hiring
                  decisions depend on employers and individual interview performance.
                </div>
              </details>

              <details className="af-faq-item">
                <summary>7. What salary package can I expect?</summary>
                <div className="af-faq-body">
                  Packages up to ₹40 LPA are achievable depending on individual technical mastery,
                  prior domain experience, project quality, and employer criteria.
                </div>
              </details>

              <details className="af-faq-item">
                <summary>8. What laptop configuration is recommended?</summary>
                <div className="af-faq-body">
                  A laptop with 16 GB RAM and SSD storage (Windows, macOS, or Linux) is recommended,
                  while cloud notebooks and browser-based coding tools are also supported.
                </div>
              </details>
            </div>
          </div>
        </section>

        {/* ===================================================================
            ACT XIII — CLOSING APPLICATION ATELIER & GLOBAL CENTERS
           =================================================================== */}
        <section className="af-sec-obsidian" id="contact">
          <div className="af-wrap">
            <div className="af-closing-banner">
              <div>
                <span className="af-eyebrow">Admissions &amp; Counselling</span>
                <h2 className="af-closing-title">
                  Start Building <span className="af-italic af-accent-text">Production AI.</span>
                </h2>
              </div>

              <div className="af-closing-actions">
                <a href={PHONE_HREF} className="af-btn af-btn--ghost-dark">
                  <PhoneIcon />
                  <span>Call {PHONE_DISPLAY}</span>
                </a>
                <button
                  type="button"
                  onClick={() => setIsBrochureOpen(true)}
                  className="af-btn af-btn--ghost-dark"
                >
                  <DownloadIcon />
                  <span>Download Brochure</span>
                </button>
                <button type="button" onClick={scrollToForm} className="af-btn af-btn--primary">
                  Apply for APIDS →
                </button>
              </div>
            </div>

            <div className="af-offices-grid">
              {OFFICES.map((office) => (
                <article key={office.city} className="af-office-card">
                  <span className="af-office-city">{office.city}</span>
                  <h3>{office.company}</h3>
                  <p className="af-office-meta">{office.address}</p>
                  <div>
                    {office.phones.map((p) => (
                      <a key={p.href} href={p.href} className="af-office-link">
                        {p.display}
                      </a>
                    ))}
                  </div>
                  <a href={`mailto:${office.email}`} className="af-office-meta" style={{ textDecoration: 'underline' }}>
                    {office.email}
                  </a>
                </article>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="af-footer">
        <div className="af-wrap">
          © {new Date().getFullYear()} DV Analytics. All rights reserved. Data Science &amp; AI
          Deployment Program (APIDS).
        </div>
      </footer>

      {/* MOBILE STICKY BOTTOM BAR (46px TAP TARGETS) */}
      <div className="af-mobile-bar" role="region" aria-label="Mobile quick actions">
        <div className="af-mobile-bar-grid">
          <a href={PHONE_HREF} className="af-btn af-btn--ghost-dark">
            <PhoneIcon />
            <span>Call</span>
          </a>
          <button type="button" className="af-btn af-btn--ghost-dark" onClick={() => setIsBrochureOpen(true)}>
            <DownloadIcon />
            <span>Brochure</span>
          </button>
          <button type="button" className="af-btn af-btn--primary" onClick={scrollToForm}>
            Apply Now →
          </button>
        </div>
      </div>

      {/* Brochure Modal */}
      <BrochureLeadModal
        isOpen={isBrochureOpen}
        courseId="apids"
        onClose={() => setIsBrochureOpen(false)}
      />
    </div>
  );
};

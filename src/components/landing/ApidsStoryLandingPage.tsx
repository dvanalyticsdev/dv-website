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
   MASTER APIDS DOCUMENT CONTENT (PROGRESSIVE DISCLOSURE READY)
   -------------------------------------------------------------------------- */
const PHONE_DISPLAY = '+91 8095 881 188';
const PHONE_HREF = 'tel:+918095881188';

const NAV_ITEMS = [
  { id: 'about', label: 'Overview' },
  { id: 'curriculum', label: 'Curriculum' },
  { id: 'projects', label: 'Projects' },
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

const SIMPLE_HIGHLIGHTS = [
  { title: '6–8 Months Structured', desc: 'Complete progression from foundations to deployment.' },
  { title: 'Live Online & Offline', desc: 'Interactive faculty-led classes + campus labs.' },
  { title: '14 Modules • 10 Projects', desc: 'Analytics, ML, GenAI, Agentic AI, MLOps & Cloud.' },
  { title: 'Profile & Portfolio', desc: 'Resume, LinkedIn, GitHub & live deployed apps.' },
  { title: 'Industry Mentorship', desc: 'Direct guidance from founders & senior AI engineers.' },
  { title: '100% Placement Support', desc: 'Mock interviews, DV Elite tests & job assistance.' },
];

const MARKET_KPIS = [
  {
    value: '3.5 Lakh',
    target: 35,
    isDecimalTenths: true,
    prefix: '',
    suffix: ' Lakh',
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

const WHO_BACKGROUNDS = [
  {
    short: 'Fresh Graduates',
    background: 'BE, BTech, BSc, BCA, MCA, MSc, MBA graduates',
    outcome: 'Data Analytics & Data Science',
    note: 'Start from programming and data fundamentals and graduate with a deployed project portfolio.',
  },
  {
    short: 'Data Analysts',
    background: 'Data Analysts',
    outcome: 'Data Scientist or AI Engineer',
    note: 'Move beyond dashboards into Machine Learning, Deep Learning, LLMs, and cloud deployment.',
  },
  {
    short: 'Software Developers',
    background: 'Software Developers',
    outcome: 'ML & AI Engineering',
    note: 'Leverage your engineering base to master predictive modelling, RAG, Agentic AI, and MLOps.',
  },
  {
    short: 'Data Engineers',
    background: 'Data Engineers',
    outcome: 'AI Engineering & MLOps',
    note: 'Expand from ETL/cloud pipelines into model serving, LLMOps, and enterprise AI infrastructure.',
  },
  {
    short: 'Business Analysts',
    background: 'Business Analysts',
    outcome: 'Advanced Analytics & AI Consulting',
    note: 'Pair business domain clarity with Python, predictive modelling, and AI ROI consulting.',
  },
  {
    short: 'Testing & Support',
    background: 'Testing & Support Professionals',
    outcome: 'Data Science & AI Automation',
    note: 'Structured transition from QA/support workflows into analytics, Python automation, and AI agents.',
  },
  {
    short: 'BFSI Professionals',
    background: 'Banking, Finance & Insurance Professionals',
    outcome: 'Risk Analytics & AI Solutions',
    note: 'Apply SAS, SQL, Python, and ML directly to credit risk, fraud detection, and collections.',
  },
  {
    short: 'Marketing & Sales',
    background: 'Marketing & Sales Professionals',
    outcome: 'Customer Analytics & Predictive AI',
    note: 'Master segmentation, churn prediction, attribution, and AI-powered customer intelligence.',
  },
  {
    short: 'IT & Non-IT Switchers',
    background: 'Experienced IT & Non-IT Professionals',
    outcome: 'Data Science & AI Transition',
    note: 'Foundation-first progression designed specifically for smooth mid-career transitions.',
  },
  {
    short: 'Managers & Leaders',
    background: 'Managers & Business Leaders',
    outcome: 'AI-Driven Business Transformation',
    note: 'Understand end-to-end AI architecture, governance, ROI measurement, and enterprise rollout.',
  },
];

interface DetailedModule {
  num: string;
  title: string;
  tools: string[];
  topics: string[];
}

interface CurriculumPhaseGroup {
  id: string;
  tag: string;
  shortLabel: string;
  title: string;
  color: string;
  modules: DetailedModule[];
}

const CURRICULUM_PHASES: CurriculumPhaseGroup[] = [
  {
    id: 'phase-1',
    tag: 'PHASE 1',
    shortLabel: 'Data & BI Foundations',
    title: 'Data Management, BI & Programming Foundations',
    color: 'var(--af-p1)',
    modules: [
      {
        num: '01',
        title: 'Advanced Excel with AI',
        tools: ['Excel', 'Power Query', 'Power Pivot', 'Copilot'],
        topics: [
          'Data sourcing, management, cleaning and transformation',
          'Advanced formulas, logical and lookup functions',
          'Pivot tables, charts and interactive dashboards',
          'Descriptive statistics and exploratory analysis',
          'Power Query and Power Pivot data modelling',
          'AI-assisted analysis, reporting and automation',
        ],
      },
      {
        num: '02',
        title: 'SQL and Database Management',
        tools: ['SQL Server', 'SSMS', 'MySQL', 'PostgreSQL'],
        topics: [
          'Relational databases, data types, keys and constraints',
          'Data access, manipulation and transformation',
          'Joins, subqueries, CTEs and set operators',
          'Ranking and window functions',
          'User-defined functions, stored procedures and automation',
          'Fact and dimension data modelling',
          'Performance tuning, indexing and query optimization',
          'Enterprise database analytics projects',
        ],
      },
      {
        num: '03',
        title: 'Data Visualization and Business Intelligence',
        tools: ['Power BI', 'Tableau', 'DAX', 'Power Query'],
        topics: [
          'Connect and integrate multiple data sources',
          'Clean, transform and prepare data',
          'Relational modelling and BI architecture',
          'Advanced DAX and business KPIs',
          'Interactive dashboards and visual storytelling',
          'Row-level security, publishing and management',
          'AI-enabled BI and automated reporting',
        ],
      },
      {
        num: '04',
        title: 'Base and Advanced SAS',
        tools: ['SAS Studio', 'Base SAS', 'PROC SQL', 'SAS Macros'],
        topics: [
          'SAS fundamentals and data management',
          'Data sourcing, cleaning and transformation',
          'Advanced DATA steps, functions, loops and arrays',
          'Merging, appending and PROC SQL',
          'Statistical analysis and summarization',
          'Macro programming and automation',
          'Banking, insurance and healthcare applications',
        ],
      },
      {
        num: '05',
        title: 'Python Programming',
        tools: ['Python', 'Jupyter', 'VS Code', 'NumPy', 'Pandas'],
        topics: [
          'Programming fundamentals, data structures and functions',
          'Object-oriented programming and exception handling',
          'Data sourcing from files, databases and APIs',
          'Cleaning and transformation with Pandas',
          'Aggregation, merging and feature creation',
          'Matplotlib and Seaborn visualization',
          'Scripting, automation and reusable modules',
          'Industrial analytics projects',
        ],
      },
    ],
  },
  {
    id: 'phase-2',
    tag: 'PHASE 2',
    shortLabel: 'Stats, ML & Deep Learning',
    title: 'Statistics, Machine Learning & Deep Learning',
    color: 'var(--af-p2)',
    modules: [
      {
        num: '06',
        title: 'Statistics and Business Analytics',
        tools: ['Python', 'SAS', 'Excel', 'SciPy', 'Statsmodels'],
        topics: [
          'Descriptive statistics and exploratory analysis',
          'Probability and distributions',
          'Sampling and statistical inference',
          'Hypothesis testing and confidence intervals',
          'Correlation and covariance',
          'Regression and statistical modelling',
          'Business experimentation and A/B testing',
          'Statistical interpretation and decision-making',
        ],
      },
      {
        num: '07',
        title: 'Machine Learning',
        tools: ['Scikit-learn', 'XGBoost', 'LightGBM'],
        topics: [
          'ML lifecycle and feature engineering',
          'Regression and classification',
          'Decision Trees, Random Forest and ensembles',
          'Gradient Boosting, XGBoost and LightGBM',
          'Clustering and customer segmentation',
          'Cross-validation and hyperparameter tuning',
          'SHAP and model explainability',
          'Industrial predictive modelling',
        ],
      },
      {
        num: '08',
        title: 'Deep Learning',
        tools: ['TensorFlow', 'Keras', 'PyTorch'],
        topics: [
          'Neural network fundamentals',
          'Activation, loss and optimization',
          'Forward propagation and backpropagation',
          'CNNs for image processing',
          'RNN and LSTM architectures',
          'NLP and text classification',
          'Transfer learning and pretrained models',
          'Evaluation and deployment',
        ],
      },
    ],
  },
  {
    id: 'phase-3',
    tag: 'PHASE 3',
    shortLabel: 'GenAI & Agentic AI',
    title: 'Generative AI, LLMs & Agentic Automation',
    color: 'var(--af-p3)',
    modules: [
      {
        num: '09',
        title: 'Generative AI and LLMs',
        tools: ['OpenAI APIs', 'Hugging Face', 'LangChain', 'FAISS', 'ChromaDB'],
        topics: [
          'Generative AI and transformer architecture',
          'Large Language Models and foundation models',
          'Prompt engineering and structured outputs',
          'Embeddings, semantic search and vector databases',
          'Retrieval-Augmented Generation (RAG)',
          'Document intelligence and knowledge assistants',
          'LLM evaluation, hallucination mitigation and responsible AI',
          'Industry-specific Gen AI applications',
        ],
      },
      {
        num: '10',
        title: 'Agentic AI and Intelligent Automation',
        tools: ['LangGraph', 'LangChain', 'CrewAI', 'AutoGen', 'n8n'],
        topics: [
          'Agent architecture and autonomous workflows',
          'Tool calling and API integration',
          'Single-agent and multi-agent systems',
          'Memory, reasoning, planning and execution',
          'Business process automation',
          'Human-in-the-loop workflows and guardrails',
          'Evaluation, debugging and optimization',
          'Enterprise agent deployment',
        ],
      },
    ],
  },
  {
    id: 'phase-4',
    tag: 'PHASE 4',
    shortLabel: 'Data Eng, MLOps & Consulting',
    title: 'Data Engineering, MLOps, Deployment & Consulting',
    color: 'var(--af-p4)',
    modules: [
      {
        num: '11',
        title: 'Data Engineering and Cloud',
        tools: ['Spark', 'PySpark', 'Databricks', 'Airflow', 'AWS/Azure/GCP'],
        topics: [
          'Enterprise data architecture',
          'ETL and ELT pipelines',
          'Batch and distributed processing',
          'Big data with Spark and PySpark',
          'Warehouses, lakes and lakehouses',
          'Airflow orchestration',
          'Cloud storage, compute and processing',
          'Data quality, governance and AI-ready pipelines',
        ],
      },
      {
        num: '12',
        title: 'MLOps and LLMOps',
        tools: ['MLflow', 'Git', 'GitHub', 'DVC', 'Docker', 'CI/CD'],
        topics: [
          'ML and LLM operations lifecycle',
          'Experiment tracking and version management',
          'Data and model reproducibility',
          'Model registry and training pipelines',
          'Continuous integration and deployment',
          'Data drift and model drift monitoring',
          'LLM evaluation, observability, latency and cost',
          'Retraining and production maintenance',
        ],
      },
      {
        num: '13',
        title: 'AI Deployment Engineering',
        tools: ['FastAPI', 'Flask', 'Streamlit', 'Docker', 'Kubernetes', 'Cloud'],
        topics: [
          'AI application architecture and system design',
          'REST APIs for ML and AI models',
          'AI application user interfaces',
          'Docker containerization',
          'Kubernetes orchestration',
          'Cloud deployment of ML and Gen AI',
          'Security, authentication and scalability',
          'Monitoring, logging and optimization',
        ],
      },
      {
        num: '14',
        title: 'Business Consulting',
        tools: ['Analytics Frameworks', 'Power BI', 'Python', 'AI Strategy'],
        topics: [
          'Business objectives and industry challenges',
          'Translate problems into AI solutions',
          'Requirements gathering and solution design',
          'KPIs and analytical frameworks',
          'Model interpretation and recommendations',
          'Business impact and ROI measurement',
          'Stakeholder communication and presentations',
          'End-to-end AI implementation and consulting',
        ],
      },
    ],
  },
];

const PROJECT_LIFECYCLE = [
  'Business Problem',
  'Data Sourcing',
  'Cleaning & Modelling',
  'Statistical Analysis',
  'ML / GenAI / Agentic AI',
  'Evaluation',
  'API & Cloud Deploy',
  'Monitoring & ROI',
];

const INDUSTRY_PROJECTS = [
  {
    num: '01',
    cat: 'Analytics & ML',
    title: 'Banking Credit Risk',
    desc: 'Loan origination, performance and collection scorecards; risk segments and lending decision support.',
    tools: ['SQL', 'Python', 'SAS', 'ML', 'Power BI', 'FastAPI'],
  },
  {
    num: '02',
    cat: 'Analytics & ML',
    title: 'Insurance Fraud Detection',
    desc: 'Policy and claim analysis, suspicious claims triage and fraud probability scoring application.',
    tools: ['Python', 'SQL', 'ML', 'MLOps'],
  },
  {
    num: '03',
    cat: 'Analytics & ML',
    title: 'E-Commerce Customer Intelligence',
    desc: 'Customer segmentation, purchase propensity, recommendations and lifetime value modelling.',
    tools: ['Python', 'SQL', 'ML', 'Power BI'],
  },
  {
    num: '04',
    cat: 'Analytics & ML',
    title: 'Retail Demand Forecasting',
    desc: 'Sales trend forecasting, store demand prediction, inventory optimization and executive dashboards.',
    tools: ['Python', 'Time Series', 'SQL', 'Tableau'],
  },
  {
    num: '05',
    cat: 'Analytics & ML',
    title: 'Telecom Churn Prediction',
    desc: 'Subscriber churn prediction, key churn drivers and targeted retention strategy engine.',
    tools: ['Python', 'XGBoost', 'SQL', 'MLflow'],
  },
  {
    num: '06',
    cat: 'Analytics & ML',
    title: 'Healthcare Predictive Analytics',
    desc: 'Patient risk scoring and hospital resource utilization using anonymized/synthetic datasets.',
    tools: ['Python', 'SAS', 'ML', 'Power BI'],
  },
  {
    num: '07',
    cat: 'GenAI & Agentic',
    title: 'Enterprise Gen AI Assistant',
    desc: 'Enterprise document retrieval, semantic search and contextual RAG question answering.',
    tools: ['LLMs', 'RAG', 'LangChain', 'Vector DBs'],
  },
  {
    num: '08',
    cat: 'GenAI & Agentic',
    title: 'Agentic AI Automation',
    desc: 'Multi-step agents accessing data, analyzing, reporting and executing workflows with approvals.',
    tools: ['LangGraph', 'CrewAI', 'APIs', 'n8n'],
  },
  {
    num: '09',
    cat: 'Data Eng & Deploy',
    title: 'Enterprise Data Pipeline',
    desc: 'Automated cloud ingestion, transformation, quality validation and distributed data processing.',
    tools: ['PySpark', 'Databricks', 'Airflow', 'Cloud'],
  },
  {
    num: '10',
    cat: 'Data Eng & Deploy',
    title: 'AI Deployment Capstone',
    desc: 'Full lifecycle: requirements, data, models, FastAPI endpoints, cloud deployment and drift monitoring.',
    tools: ['Python', 'FastAPI', 'Docker', 'Kubernetes', 'MLflow'],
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
  'Business Analyst',
  'Data Scientist',
  'Machine Learning Engineer',
  'Generative AI Engineer',
  'Agentic AI Engineer',
  'Data Engineer',
  'MLOps Engineer',
  'AI Deployment Engineer',
  'AI Forward Deployment Engineer',
];

const ROLE_SKILL_MAP: Record<string, string[]> = {
  'Data Analyst': ['Data Management', 'Data Analytics', 'Data Visualization', 'Statistical Analysis'],
  'Business Analyst': ['Data Analytics', 'Data Visualization', 'Business Consulting'],
  'Data Scientist': ['Data Management', 'Statistical Analysis', 'Machine Learning', 'Deep Learning', 'Business Consulting'],
  'Machine Learning Engineer': ['Data Management', 'Machine Learning', 'Deep Learning', 'Deployment Engineering'],
  'Generative AI Engineer': ['Deep Learning', 'Generative AI', 'Agentic AI', 'Deployment Engineering'],
  'Agentic AI Engineer': ['Generative AI', 'Agentic AI', 'Deployment Engineering', 'Business Consulting'],
  'Data Engineer': ['Data Management', 'Data Engineering', 'Deployment Engineering'],
  'MLOps Engineer': ['Machine Learning', 'Deployment Engineering', 'Data Engineering'],
  'AI Deployment Engineer': ['Machine Learning', 'Generative AI', 'Deployment Engineering', 'Data Engineering'],
  'AI Forward Deployment Engineer': ['Generative AI', 'Agentic AI', 'Deployment Engineering', 'Business Consulting'],
};

const FACULTIES = [
  {
    name: 'Dr. Debendra D Das',
    role: 'Co-Founder & Director',
    edu: 'MBA in IT & Business Analytics • FPM from IIMB & ISBR',
    img: '/debendra-d-das.png',
    points: [
      '18+ years across Healthcare, Telecom, Retail, and Banking Credit Risk.',
      'Trained 1,800+ data science professionals across corporate and individual cohorts.',
    ],
    clientsLabel: 'Client Experience:',
    clientsList: 'UHG, Tata, IBM, HP & HSBC',
  },
  {
    name: 'Venkat Reddy Konasani',
    role: 'Co-Founder & Lead Data Scientist',
    edu: 'MSc Applied Mathematics • IIT Bombay',
    img: '/venkat.jpeg',
    points: [
      '12+ years in Data Science & Deep Learning, leading ~100 corporate batches.',
      'Published author on Business Analytics (SAS) and ML/Deep Learning (Python & TensorFlow).',
    ],
    clientsLabel: 'Core Focus:',
    clientsList: 'Credit Risk, Deep Learning, SAS, Python & TensorFlow',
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

const CLASSROOM_PHOTOS = [
  {
    src: '/classrooms/bangalore-classroom.jpg',
    alt: 'Students attending Data Science and AI Deployment classes at DV Analytics Bengaluru',
    title: 'Bengaluru Campus — Live Classroom Training',
    tag: 'In-Person & Hybrid',
  },
  {
    src: '/classrooms/bhubaneswar-classroom.jpg',
    alt: 'Students attending hands-on Data Science and AI sessions at DV Analytics Bhubaneswar',
    title: 'Bhubaneswar Campus — Hands-On Labs & Projects',
    tag: 'Mentor-Led Sessions',
  },
];

const FAQS_LIST = [
  {
    q: 'What is APIDS?',
    a: 'A comprehensive 6–8 month program covering Data Analytics, Machine Learning, Deep Learning, Generative AI, Agentic AI, Data Engineering, MLOps, LLMOps, and production AI deployment.',
  },
  {
    q: 'What is the duration of the program?',
    a: '6–8 months including live faculty-led training, hands-on assignments, 10 industry projects, and structured career preparation.',
  },
  {
    q: 'Can freshers and non-IT professionals join?',
    a: 'Yes. Graduates from engineering, computer science, mathematics, statistics, commerce, management, and other disciplines can join. Programming fundamentals are taught from scratch.',
  },
  {
    q: 'Is prior programming experience mandatory?',
    a: 'No. Programming fundamentals in SQL, SAS, and Python are included from day one, progressing step by step to advanced AI engineering.',
  },
  {
    q: 'Are both online and offline classes available?',
    a: 'Yes. Live instructor-led online batches and in-person classroom batches (Bengaluru & Bhubaneswar) are available depending on batch schedules.',
  },
  {
    q: 'Is placement support provided?',
    a: 'Yes — 100% placement support through resume & portfolio building, technical mock interviews, DV Elite assessments, and job opportunity assistance. Final hiring decisions depend on employers and interview performance.',
  },
  {
    q: 'What tools and technologies will I learn?',
    a: 'Excel + AI, SQL, SAS, Python, Power BI, Tableau, Scikit-learn, XGBoost, TensorFlow, PyTorch, OpenAI APIs, LangChain, LangGraph, CrewAI, Spark, Databricks, Airflow, FastAPI, Docker, Kubernetes, MLflow, and cloud platforms.',
  },
  {
    q: 'Will I learn Generative AI and Agentic AI?',
    a: 'Yes — including transformers, LLMs, prompt engineering, embeddings, RAG, vector databases, multi-agent systems, tool calling, and automated workflows.',
  },
  {
    q: 'Will I actually deploy AI models to production?',
    a: 'Yes — you build REST APIs with FastAPI/Flask, containerize with Docker, orchestrate with Kubernetes, deploy to cloud, and monitor with MLflow and LLMOps.',
  },
  {
    q: 'Will I work on real industry projects?',
    a: 'Yes — 10 hands-on projects spanning Banking, Insurance, E-Commerce, Retail, Telecom, Healthcare, Enterprise GenAI, Agentic AI, Data Pipelines, and a full AI Deployment Capstone.',
  },
  {
    q: 'How does Data Science differ from AI Deployment Engineering?',
    a: 'Data Science focuses on insights and predictive models; AI Deployment Engineering integrates, scales, secures, and monitors those models and GenAI apps in live production environments.',
  },
  {
    q: 'What job roles can I pursue after APIDS?',
    a: 'Data Analyst, Business Analyst, Data Scientist, Machine Learning Engineer, Generative AI Engineer, Agentic AI Engineer, Data Engineer, MLOps Engineer, AI Deployment Engineer, and AI Forward Deployment Engineer.',
  },
  {
    q: 'Can working professionals join?',
    a: 'Yes. Flexible live batch schedules and recorded session access are structured so working professionals can upskill smoothly alongside full-time jobs.',
  },
  {
    q: 'What salary package can I expect?',
    a: 'Indicative 2026–27 benchmarks range from ₹8–15 LPA for freshers to ₹20–40+ LPA for 3–5 years of experience and ₹50 LPA–1 Cr+ for senior AI & GenAI engineers, depending on skills and employer criteria.',
  },
  {
    q: 'How can I apply or book free counselling?',
    a: 'Fill out the quick registration form at the top of this page or call +91 8095 881 188 to speak directly with our admissions & career counselling team.',
  },
];

const OFFICES = [
  {
    city: 'Bengaluru, Karnataka',
    company: 'DV Data & Analytics Private Limited',
    address: '#52, 3rd Floor, Malleshpalya Maruthinagar, Bengaluru 560075, India',
    phones: [
      { display: '+91 8095 881 188', href: 'tel:+918095881188' },
      { display: '+91 9108 350 033', href: 'tel:+919108350033' },
    ],
    email: 'info@dvanalyticsmds.com',
  },
  {
    city: 'Bhubaneswar, Odisha',
    company: 'DV Data & Analytics Private Limited',
    address: 'Plot No A/7, Adjacent to Maharaja Cine Complex, Bhoinagar, Acharya Vihar, Bhubaneswar 751022',
    phones: [
      { display: '+91 8095 881 188', href: 'tel:+918095881188' },
      { display: '+91 9108 350 033', href: 'tel:+919108350033' },
    ],
    email: 'info@dvanalyticsmds.com',
  },
  {
    city: 'Cuttack, Odisha',
    company: 'DV Analytics — Cuttack Center',
    address: 'CDA Sector 9, Cuttack, Odisha, India',
    phones: [{ display: '+91 8095 881 188', href: 'tel:+918095881188' }],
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

  // Registration Form State (100% Intact CRM Connection)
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

  // Interactive Progressive-Disclosure State
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isBrochureOpen, setIsBrochureOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeNav, setActiveNav] = useState('about');
  const [marketTab, setMarketTab] = useState<'salary' | 'shortage' | 'roles'>('salary');
  const marketTabsRef = useRef<HTMLDivElement>(null);
  const [marketGlider, setMarketGlider] = useState({ left: 5, width: 160, ready: false });
  const [selectedBgIdx, setSelectedBgIdx] = useState(0);
  const [activePhase, setActivePhase] = useState<string>('phase-1');
  const [openModuleNum, setOpenModuleNum] = useState<string | null>('01');
  const [projectFilter, setProjectFilter] = useState<string>('featured');
  const [selectedRole, setSelectedRole] = useState<string | null>('Data Scientist');
  const [reviewIdx, setReviewIdx] = useState(0);
  const [reviewPaused, setReviewPaused] = useState(false);
  const [showAllFaqs, setShowAllFaqs] = useState(false);

  const totalReviews = googleReviewsData.length;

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

  // GSAP Entrance + Reliable IntersectionObserver Counters
  useEffect(() => {
    if (!pageRef.current) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let counterObserver: IntersectionObserver | null = null;
    const ctx = gsap.context(() => {
      const heroTl = gsap.timeline({ defaults: { ease: 'power3.out' } });
      heroTl
        .from('.af-hero-kicker', { y: 12, opacity: 0, duration: 0.3 })
        .from('.af-hero-title', { y: 20, opacity: 0, duration: 0.42 }, '-=0.2')
        .from('.af-hero-sub', { y: 14, opacity: 0, duration: 0.34 }, '-=0.26')
        .from('.af-hero-spec', { y: 10, opacity: 0, duration: 0.28, stagger: 0.035 }, '-=0.22')
        .from('.af-hero-ctas', { y: 10, opacity: 0, duration: 0.3 }, '-=0.2')
        .from('.af-dossier-card', { y: 20, opacity: 0, duration: 0.45 }, 0.08);

      const counterEls = Array.from(document.querySelectorAll<HTMLElement>('.af-counter'));
      const animateCounter = (el: HTMLElement) => {
        const target = Number(el.dataset.target || '0');
        const prefix = el.dataset.prefix || '';
        const suffix = el.dataset.suffix || '';
        const useComma = el.dataset.comma === 'true';
        const isDecimalTenths = el.dataset.tenths === 'true';
        const obj = { val: 0 };

        const formatVal = (v: number) => {
          if (isDecimalTenths) return `${prefix}${(v / 10).toFixed(1)}${suffix}`;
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

  const visibleProjects = useMemo(() => {
    if (projectFilter === 'featured') {
      return [INDUSTRY_PROJECTS[0], INDUSTRY_PROJECTS[6], INDUSTRY_PROJECTS[7], INDUSTRY_PROJECTS[9]];
    }
    if (projectFilter === 'all') return INDUSTRY_PROJECTS;
    return INDUSTRY_PROJECTS.filter((p) => p.cat === projectFilter);
  }, [projectFilter]);

  const visibleFaqs = useMemo(
    () => (showAllFaqs ? FAQS_LIST : FAQS_LIST.slice(0, 5)),
    [showAllFaqs],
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
  const activeBg = WHO_BACKGROUNDS[selectedBgIdx];

  return (
    <div ref={pageRef} className="af-page">
      {/* FLOATING LIGHT GLASS PILL NAVIGATION */}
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
              <span>Curriculum</span>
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
                <span>Curriculum</span>
              </button>
            </div>
          </div>
        )}
      </header>

      <main>
        {/* ===================================================================
            1. TITLE — HERO + REGISTRATION FORM
           =================================================================== */}
        <section className="af-hero" id="title">
          <div className="af-hero-mesh" aria-hidden="true" />
          <svg className="af-hero-svg" viewBox="0 0 1280 680" fill="none" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
            <path
              className="af-stream-line"
              d="M -40 160 C 200 160, 280 280, 500 260 C 700 240, 820 100, 1080 140 L 1320 170"
              stroke="rgba(42, 82, 196, 0.2)"
              strokeWidth="1.5"
            />
            <path
              className="af-stream-line"
              d="M -40 480 C 220 460, 340 340, 580 390 C 800 435, 920 530, 1140 450 L 1320 410"
              stroke="rgba(239, 83, 35, 0.18)"
              strokeWidth="1.5"
            />
          </svg>

          <div className="af-wrap af-hero-grid">
            <div className="af-hero-copy">
              <span className="af-hero-kicker">
                <span className="af-live-dot" />
                DV Analytics | Transforming You
              </span>

              <h1 className="af-hero-title">
                Industrial Data Science &amp;{' '}
                <span className="af-italic">AI Deployment</span>{' '}
                Engineering (APIDS)
              </h1>

              <p className="af-hero-sub">
                Master Data Science. Build Intelligent AI Solutions. Deploy Real-World Applications.
              </p>

              <div className="af-hero-specs">
                <div className="af-hero-spec">
                  <span className="af-hero-spec-label">Duration</span>
                  <span className="af-hero-spec-val">6–8 Months</span>
                </div>
                <div className="af-hero-spec">
                  <span className="af-hero-spec-label">Classes</span>
                  <span className="af-hero-spec-val">Live Online &amp; Offline</span>
                </div>
                <div className="af-hero-spec">
                  <span className="af-hero-spec-label">Practical</span>
                  <span className="af-hero-spec-val">14 Modules • 10 Projects</span>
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
                  <span>Download Curriculum</span>
                </button>
                <a href={PHONE_HREF} className="af-btn af-btn--ghost-dark">
                  <PhoneIcon />
                  <span>Call Advisor: {PHONE_DISPLAY}</span>
                </a>
              </div>

              <div className="af-hero-proof">
                <span><strong>16+ Years</strong> Expertise</span>
                <span><strong>10,000+</strong> Trained</span>
                <span><strong>300+</strong> Batches</span>
                <span><strong>India &amp; Dubai</strong></span>
              </div>
            </div>

            {/* Crisp White Application Dossier (Intact CRM Connection) */}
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
                    <span className="af-dossier-code">FREE COUNSELLING</span>
                  </div>

                  <h2>Apply / Book Free Counselling</h2>
                  <p className="af-dossier-sub">
                    Reserve your seat or speak with our admissions advisors.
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
                    {isSubmitting ? 'Submitting Registration...' : 'APPLY NOW →'}
                  </button>

                  <p className="af-privacy">Your information is strictly confidential. No spam.</p>
                </form>
              )}
            </div>
          </div>
        </section>

        {/* ===================================================================
            2. ABOUT THE PROGRAM & KEY HIGHLIGHTS (UNIFIED, ZERO REPETITION)
           =================================================================== */}
        <section className="af-sec-paper" id="about">
          <div className="af-wrap">
            <span className="af-eyebrow">About The Program &amp; Key Highlights</span>
            <div className="af-about-spread">
              <div className="af-about-copy">
                <h2 className="af-sec-title">
                  Learn Data Science. Build AI.{' '}
                  <span className="af-italic af-accent-text">Deploy to Production.</span>
                </h2>
                <p className="af-about-p">
                  APIDS prepares graduates and working professionals for modern AI careers — combining
                  Data Analytics, Machine Learning, Generative AI, Agentic AI, Data Engineering, and
                  cloud deployment into one clear program.
                </p>

                <button
                  type="button"
                  onClick={scrollToForm}
                  className="af-btn af-btn--primary"
                  style={{ alignSelf: 'flex-start' }}
                >
                  Book Free Career Counselling →
                </button>
              </div>

              <div className="af-simple-highlights">
                {SIMPLE_HIGHLIGHTS.map((item) => (
                  <div key={item.title} className="af-simple-hl-item">
                    <strong>{item.title}</strong>
                    <span>{item.desc}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ===================================================================
            4. CURRENT JOB MARKET & FUTURE DEMAND (QUESS 2026–27 BENCHMARKS)
           =================================================================== */}
        <section className="af-sec-obsidian" id="why-this-course">
          <div className="af-wrap">
            <span className="af-eyebrow">Job Market &amp; Future Demand</span>
            <h2 className="af-sec-title">
              Why Enterprises Hire{' '}
              <span className="af-italic af-accent-text">AI Deployment</span> Engineers
            </h2>
            <p className="af-sec-lead">
              Hiring is shifting from standalone reporting toward end-to-end AI development,
              automation, and production deployment.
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

            <div className="af-market-explorer">
              <div className="af-market-head">
                <div>
                  <h3 style={{ fontSize: '1.2rem', fontWeight: 800 }}>
                    India AI &amp; Data Science Benchmarks (2026–27)
                  </h3>
                  <p style={{ fontSize: '0.86rem', color: 'var(--af-ink-muted)', marginTop: '2px' }}>
                    Switch tabs to inspect salary progression, skill shortages, and role-wise CTC.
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
          </div>
        </section>

        {/* ===================================================================
            5. LEARNING PATH (VISUAL ISOMETRIC FLOWCHART)
           =================================================================== */}
        <div className="af-roadmap-plate" id="learning-path">
          <CourseRoadmapFlowchart course="apids" showDetailCards={false} />
        </div>

        {/* ===================================================================
            6. WHO CAN JOIN (INTERACTIVE 10-BACKGROUND PICKER — ZERO WALL)
           =================================================================== */}
        <section className="af-sec-paper" id="who-can">
          <div className="af-wrap af-who-grid">
            <div className="af-who-sticky">
              <span className="af-eyebrow">Who Can Join</span>
              <h2 className="af-sec-title">
                Built for Freshers &amp;{' '}
                <span className="af-italic af-accent-text">Working Professionals.</span>
              </h2>
              <p className="af-sec-lead" style={{ marginTop: 0 }}>
                Select your current background to see your career transformation path with APIDS.
              </p>
            </div>

            <div className="af-bg-picker-wrap">
              <div className="af-bg-pills" role="tablist" aria-label="Select your background">
                {WHO_BACKGROUNDS.map((item, idx) => (
                  <button
                    key={item.short}
                    type="button"
                    role="tab"
                    aria-selected={selectedBgIdx === idx}
                    className={`af-bg-pill ${selectedBgIdx === idx ? 'is-active' : ''}`}
                    onClick={() => setSelectedBgIdx(idx)}
                  >
                    {item.short}
                  </button>
                ))}
              </div>

              <div key={activeBg.short} className="af-bg-outcome-card">
                <span className="af-bg-outcome-kicker">Your Career Transformation</span>
                <div className="af-bg-outcome-arrow">
                  <span>{activeBg.background}</span>
                  <span style={{ color: 'var(--af-accent)' }}>→</span>
                  <span style={{ color: 'var(--af-accent-hover)' }}>{activeBg.outcome}</span>
                </div>
                <p style={{ fontSize: '0.93rem', color: 'var(--af-ink-body)' }}>{activeBg.note}</p>
              </div>
            </div>
          </div>
        </section>

        {/* ===================================================================
            7. DETAILED COURSE CURRICULUM (14 EXPANDABLE MODULES — ZERO OVERWHELM)
           =================================================================== */}
        <section className="af-sec-obsidian" id="curriculum">
          <div className="af-wrap">
            <span className="af-eyebrow">Detailed Course Curriculum</span>
            <h2 className="af-sec-title">
              14 Structured Modules. <span className="af-italic af-accent-text">Click Any Module to Inspect.</span>
            </h2>
            <p className="af-sec-lead">
              Filter by phase or tap any module row to view its exact syllabus topics and tools.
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
                  <span className="af-phase-nav-tag">COMPLETE SYLLABUS</span>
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
                    <span className="af-phase-nav-tag">
                      {phase.tag} • {phase.modules.length} MODULES
                    </span>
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
                      {phase.modules.map((m) => {
                        const isOpen = openModuleNum === m.num;
                        return (
                          <article key={m.num} className={`af-mod-row ${isOpen ? 'is-open' : ''}`}>
                            <button
                              type="button"
                              className="af-mod-trigger"
                              aria-expanded={isOpen}
                              onClick={() => setOpenModuleNum(isOpen ? null : m.num)}
                            >
                              <span className="af-mod-num">{m.num}</span>
                              <div className="af-mod-head-main">
                                <h3 className="af-mod-title">{m.title}</h3>
                                <div className="af-mod-tools">
                                  {m.tools.map((t) => (
                                    <span key={t} className="af-mod-tool-chip">{t}</span>
                                  ))}
                                </div>
                              </div>
                              <span className="af-mod-toggle" aria-hidden="true">
                                {isOpen ? '−' : '+'}
                              </span>
                            </button>

                            {isOpen && (
                              <ul className="af-mod-topics">
                                {m.topics.map((topic) => (
                                  <li key={topic}>{topic}</li>
                                ))}
                              </ul>
                            )}
                          </article>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="af-curr-note-bar">
              <p>
                <strong>Want the complete printable syllabus?</strong> Download the detailed APIDS
                curriculum PDF with week-by-week breakdown, tools, and project specifications.
              </p>
              <button
                type="button"
                onClick={() => setIsBrochureOpen(true)}
                className="af-btn af-btn--primary"
              >
                <DownloadIcon />
                <span>Download Detailed Curriculum</span>
              </button>
            </div>
          </div>
        </section>

        {/* ===================================================================
            8. 10 HANDS-ON INDUSTRY PROJECTS (FILTERABLE + LIFECYCLE STRIP)
           =================================================================== */}
        <section className="af-sec-white" id="projects">
          <div className="af-wrap">
            <span className="af-eyebrow">Hands-On Industry Projects</span>
            <h2 className="af-sec-title">
              10 End-to-End <span className="af-italic af-accent-text">Production Projects.</span>
            </h2>

            <div className="af-lifecycle-strip" aria-label="Project lifecycle">
              {PROJECT_LIFECYCLE.map((step, i) => (
                <React.Fragment key={step}>
                  <span className="af-lifecycle-step">{step}</span>
                  {i < PROJECT_LIFECYCLE.length - 1 && (
                    <span className="af-lifecycle-sep" aria-hidden="true">→</span>
                  )}
                </React.Fragment>
              ))}
            </div>

            <div className="af-bg-pills" role="tablist" aria-label="Filter industry projects">
              {[
                { id: 'featured', label: 'Featured (4)' },
                { id: 'all', label: 'All 10 Projects' },
                { id: 'Analytics & ML', label: 'Analytics & ML (6)' },
                { id: 'GenAI & Agentic', label: 'GenAI & Agentic (2)' },
                { id: 'Data Eng & Deploy', label: 'Data Eng & Cloud (2)' },
              ].map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={projectFilter === tab.id}
                  className={`af-bg-pill ${projectFilter === tab.id ? 'is-active' : ''}`}
                  onClick={() => setProjectFilter(tab.id)}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <div className="af-projects-grid">
              {visibleProjects.map((proj) => (
                <article key={proj.num} className="af-project-card">
                  <div className="af-project-top">
                    <span className="af-project-num">PROJECT {proj.num}</span>
                    <span className="af-project-cat">{proj.cat}</span>
                  </div>
                  <h3>{proj.title}</h3>
                  <p>{proj.desc}</p>
                  <div className="af-mod-tools">
                    {proj.tools.map((t) => (
                      <span key={t} className="af-mod-tool-chip">{t}</span>
                    ))}
                  </div>
                </article>
              ))}
            </div>

            <div className="af-curr-note-bar" style={{ marginTop: '24px' }}>
              <p>
                <strong>See how our students build &amp; deploy live projects.</strong> Attend a free
                interactive demo class with our lead faculty.
              </p>
              <button type="button" onClick={scrollToForm} className="af-btn af-btn--primary">
                Attend Free Demo Class →
              </button>
            </div>
          </div>
        </section>

        {/* ===================================================================
            9. LEARNING OUTCOMES & CAREER OPPORTUNITIES (ROLE-TO-SKILL MATCHER)
           =================================================================== */}
        <section className="af-sec-paper" id="outcomes">
          <div className="af-wrap">
            <span className="af-eyebrow">Learning Outcomes &amp; Career Roles</span>
            <h2 className="af-sec-title">
              11 Core Competencies. <span className="af-italic af-accent-text">10 Target AI Roles.</span>
            </h2>
            <p className="af-sec-lead">
              Click any target role to highlight the exact competencies APIDS builds for that career.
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
                  <h3 style={{ fontSize: '1.25rem', fontWeight: 800 }}>Career Opportunities</h3>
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

                <button type="button" onClick={scrollToForm} className="af-btn af-btn--primary" style={{ width: '100%' }}>
                  Talk to Career Experts →
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* ===================================================================
            10. KNOW YOUR FACULTIES
           =================================================================== */}
        <section className="af-sec-white" id="faculty">
          <div className="af-wrap">
            <span className="af-eyebrow">Our Faculties</span>
            <h2 className="af-sec-title">
              Mentored by <span className="af-italic af-accent-text">Industry Veterans.</span>
            </h2>
            <p className="af-sec-lead">
              Learn from practicing Data Scientists, AI Engineers, founders, and academic leaders
              through live demonstrations and real case studies.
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
              <strong>Specialized AI &amp; Cloud Mentors:</strong> Generative AI, Agentic AI, Data
              Engineering, and MLOps modules are further supported by senior enterprise AI
              practitioners.
            </div>
          </div>
        </section>

        {/* ===================================================================
            11. WHY DV ANALYTICS, SUCCESS @ DV, HIRING PARTNERS & PLACEMENT STORIES
           =================================================================== */}
        <section className="af-sec-obsidian" id="success">
          <div className="af-wrap">
            <span className="af-eyebrow">Why DV Analytics • Our Success</span>
            <h2 className="af-sec-title">
              Proven Track Record &amp; <span className="af-italic af-accent-text">Verified Placements</span>
            </h2>

            <div className="af-legacy-strip">
              <div className="af-legacy-cell">
                <strong className="af-counter" data-target="16" data-suffix="+ Years">16+ Years</strong>
                <span>Expertise</span>
              </div>
              <div className="af-legacy-cell">
                <strong className="af-counter" data-target="10000" data-comma="true" data-suffix="+">10,000+</strong>
                <span>Learners Trained</span>
              </div>
              <div className="af-legacy-cell">
                <strong className="af-counter" data-target="300" data-suffix="+">300+</strong>
                <span>Batches Delivered</span>
              </div>
              <div className="af-legacy-cell">
                <strong className="af-counter" data-target="250" data-suffix="+">250+</strong>
                <span>Corporate Partners</span>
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
            12. STUDENTS FEEDBACK (VERIFIED GOOGLE REVIEWS)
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
                <span className="af-eyebrow">Student Feedback</span>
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
                  Read Student Reviews ↗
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
            13. CLASS PICTURES & LEARNING EXPERIENCE (HOMEPAGE CLASSROOM PHOTOS)
           =================================================================== */}
        <section className="af-sec-white" id="classrooms">
          <div className="af-wrap">
            <span className="af-eyebrow">Learning Experience</span>
            <h2 className="af-sec-title">
              Inside Our <span className="af-italic af-accent-text">Classrooms.</span>
            </h2>
            <p className="af-sec-lead">
              Experience practical, interactive, and mentor-led training across our campuses and live online cohorts.
            </p>

            <div className="af-classroom-grid">
              {CLASSROOM_PHOTOS.map((photo) => (
                <figure key={photo.src} className="af-classroom-card" style={{ margin: 0 }}>
                  <img src={photo.src} alt={photo.alt} loading="lazy" />
                  <figcaption className="af-classroom-cap">
                    <strong>{photo.title}</strong>
                    <span>{photo.tag}</span>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        {/* ===================================================================
            14. FREQUENTLY ASKED QUESTIONS (COMPACT 6 + EXPAND ALL 15)
           =================================================================== */}
        <section className="af-sec-paper" id="faqs">
          <div className="af-wrap af-faq-layout">
            <div className="af-faq-aside">
              <span className="af-eyebrow">Frequently Asked Questions</span>
              <h2 className="af-sec-title">
                Questions, <span className="af-italic af-accent-text">Answered Clearly.</span>
              </h2>
              <p className="af-sec-lead" style={{ marginTop: 0 }}>
                Straightforward answers on curriculum, prerequisites, projects, and placement support.
              </p>

              <div className="af-faq-call-card" style={{ background: '#ffffff' }}>
                <strong style={{ fontSize: '1rem' }}>Need a quick career fit check?</strong>
                <p style={{ fontSize: '0.89rem', color: 'var(--af-ink-muted)' }}>
                  Speak directly with a DV Analytics academic counsellor.
                </p>
                <a href={PHONE_HREF} className="af-btn af-btn--primary" style={{ alignSelf: 'flex-start' }}>
                  <PhoneIcon />
                  <span>Call {PHONE_DISPLAY}</span>
                </a>
              </div>
            </div>

            <div>
              <div className="af-faq-list">
                {visibleFaqs.map((faq, idx) => (
                  <details key={faq.q} className="af-faq-item" open={idx === 0}>
                    <summary>
                      <span>{idx + 1}. {faq.q}</span>
                    </summary>
                    <div className="af-faq-body">{faq.a}</div>
                  </details>
                ))}
              </div>

              {FAQS_LIST.length > 6 && (
                <button
                  type="button"
                  onClick={() => setShowAllFaqs((prev) => !prev)}
                  className="af-btn af-btn--outline-light af-faq-more-btn"
                >
                  {showAllFaqs ? 'Show Fewer Questions' : `View All ${FAQS_LIST.length} Questions →`}
                </button>
              )}
            </div>
          </div>
        </section>

        {/* ===================================================================
            15. CONTACT DETAILS & CLOSING APPLICATION CTA
           =================================================================== */}
        <section className="af-sec-obsidian" id="contact">
          <div className="af-wrap">
            <div className="af-closing-banner">
              <div>
                <span className="af-eyebrow">DV Analytics – Transforming You</span>
                <h2 className="af-closing-title">
                  Don&apos;t Just Learn Data Science.{' '}
                  <span className="af-italic af-accent-text">Build &amp; Deploy</span> the Future of AI.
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
                  <span>Download Curriculum</span>
                </button>
                <button type="button" onClick={scrollToForm} className="af-btn af-btn--primary">
                  Apply for Upcoming Batch →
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
          © {new Date().getFullYear()} DV Analytics. All rights reserved. Advanced Program in Industrial
          Data Science with AI Deployment Engineering (APIDS).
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
            <span>Curriculum</span>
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

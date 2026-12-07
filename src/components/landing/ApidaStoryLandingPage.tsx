import { facultyFounders, facultyIntroduction } from '../../data/facultyFounders';
import { ganeshRath } from '../../data/ganeshRath';
import React, { useState, useEffect, useCallback, useMemo, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { googleReviewsData, GOOGLE_REVIEWS_LINK } from '../../data/googleReviewsData';
import { CompaniesSection } from '../CompaniesSection';
import { BrochureLeadModal } from '../BrochureLeadModal';
import { DemandSalaryExplorer } from '../DemandSalaryExplorer';
import { LearningPathExplorer } from '../LearningPathExplorer';
import { SampleVideoSection } from '../SampleVideoSection';
import { LEFT_HIGHLIGHTS, RIGHT_HIGHLIGHTS } from '../KeyHighlightsSection';
import { ClassroomGallery } from '../ClassroomGallery';
import { WhyDvBenefitsGrid } from '../RoadmapSection';
import { CourseRoadmapFlowchart } from './CourseRoadmapFlowchart';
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
import { FoundryFonts } from './FoundryFonts';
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
  hasError?: boolean;
  onChange: (val: string) => void;
}

const FoundrySelect: React.FC<FoundrySelectProps> = ({
  options,
  value,
  placeholder,
  hasError,
  onChange,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const wrapRef = useRef<HTMLDivElement>(null);
  const selected = options.find((o) => o.value === value);

  useEffect(() => {
    const onOutside = (e: MouseEvent) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', onOutside);
    return () => document.removeEventListener('mousedown', onOutside);
  }, []);

  return (
    <div className="af-select-wrap" ref={wrapRef}>
      <div
        className={`af-select-btn ${!selected ? 'is-placeholder' : ''} ${hasError ? 'is-error' : ''}`}
        onClick={() => setIsOpen((p) => !p)}
        role="button"
        tabIndex={0}
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            setIsOpen((p) => !p);
          } else if (e.key === 'Escape') {
            setIsOpen(false);
          }
        }}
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
    </div>
  );
};

/* --------------------------------------------------------------------------
   DATA — APIDA (CONFIRMED DURATION: 5 MONTHS)
   -------------------------------------------------------------------------- */
const APIDA_DURATION = '5 Months';
const PHONE_DISPLAY = '+91 8095 881 188';
const PHONE_HREF = 'tel:+918095881188';

const QUALIFICATION_OPTIONS: SelectOption[] = [
  'BTech / BE',
  'BSc / BCA',
  'BCom / BBA / BA',
  'MTech / ME',
  'MSc / MCA',
  'MBA / PGDM',
  'PhD / Research Scholar',
  'Other',
].map((v) => ({ value: v, label: v }));

const EXPERIENCE_OPTIONS: SelectOption[] = [
  'Fresher (0 Years)',
  '1 – 3 Years',
  '3 – 5 Years',
  '5 – 8 Years',
  '8+ Years',
].map((v) => ({ value: v, label: v }));

const STATE_OPTIONS: SelectOption[] = [
  'Andhra Pradesh', 'Arunachal Pradesh', 'Assam', 'Bihar', 'Chhattisgarh',
  'Delhi / NCR', 'Goa', 'Gujarat', 'Haryana', 'Himachal Pradesh', 'Jharkhand',
  'Karnataka', 'Kerala', 'Madhya Pradesh', 'Maharashtra', 'Manipur',
  'Meghalaya', 'Mizoram', 'Nagaland', 'Odisha', 'Punjab', 'Rajasthan',
  'Sikkim', 'Tamil Nadu', 'Telangana', 'Tripura', 'Uttar Pradesh',
  'Uttarakhand', 'West Bengal', 'International / UAE',
].map((v) => ({ value: v, label: v }));

const WHO_BACKGROUNDS = [
  {
    short: 'Fresh Graduates',
    background: 'Engineering, Science, Commerce, Management, Economics, Maths & Statistics',
    outcome: 'Data Analyst & BI Analyst',
    note: 'Start from Excel, SQL, and Python foundations and graduate with deployed analytics dashboards and AI projects.',
  },
  {
    short: 'Data Analysts',
    background: 'Working analysts building reports and ad-hoc queries',
    outcome: 'AI Data Analyst & Predictive Specialist',
    note: 'Upgrade from static reporting to Machine Learning, Generative AI, Agentic AI workflows, and MLOps deployment.',
  },
  {
    short: 'Business Analysts',
    background: 'Functional BAs, domain consultants, product analysts',
    outcome: 'Business Analytics & AI Consultant',
    note: 'Combine KPI frameworks and domain insight with Python, SQL, Power BI, Tableau, and predictive modelling.',
  },
  {
    short: 'MIS & Reporting',
    background: 'MIS executives, Excel reporting & operations analysts',
    outcome: 'Business Intelligence Developer',
    note: 'Automate manual Excel workflows using Power Query, SQL, Power BI, Tableau, and AI-assisted reporting.',
  },
  {
    short: 'Banking & Finance',
    background: 'BFSI, credit risk, underwriting, accounting & collections teams',
    outcome: 'Risk Analyst & Credit Analytics Specialist',
    note: 'Master SAS, SQL, credit risk scorecards, fraud detection, and automated portfolio monitoring.',
  },
  {
    short: 'Marketing & Sales',
    background: 'Digital marketing, CRM, growth & revenue teams',
    outcome: 'Marketing Analytics Specialist',
    note: 'Build customer segmentation, campaign attribution, churn prediction, and ROI dashboards.',
  },
  {
    short: 'Operations & Supply Chain',
    background: 'Operations, logistics, manufacturing & quality professionals',
    outcome: 'Analytics Engineer & Ops Specialist',
    note: 'Apply demand forecasting, inventory optimization, quality analytics, and automated ETL pipelines.',
  },
  {
    short: 'IT & Non-IT Switchers',
    background: 'Software, QA, support, HR & non-IT career transition aspirants',
    outcome: 'Full-Stack Data Analytics & AI Professional',
    note: 'No prior coding required — structured step-by-step mentorship from basics to production deployment.',
  },
  {
    short: 'Managers & Leaders',
    background: 'Team leads, delivery managers & business decision-makers',
    outcome: 'Data & AI Strategy Leader',
    note: 'Lead enterprise BI modernization, Gen AI adoption, agentic automation, and ROI-driven analytics initiatives.',
  },
];

interface CurriculumModule {
  num: string;
  name: string;
  phase: string;
  topics: string[];
  tools: string[];
}

interface CurriculumPhase {
  id: string;
  badge: string;
  shortLabel: string;
  title: string;
  color: string;
  modules: CurriculumModule[];
}

const CURRICULUM_PHASES: CurriculumPhase[] = [
  {
    id: 'phase-1',
    badge: 'PHASE 1',
    shortLabel: 'Data & SQL Foundations',
    title: 'Data Management & Analytics Foundations',
    color: '#2a52c4',
    modules: [
      {
        num: '01',
        name: 'Excel + AI',
        phase: 'Phase 1',
        topics: [
          'Data sourcing, cleaning, validation, and transformation',
          'Advanced formulas, lookup functions, and conditional calculations',
          'Pivot tables, pivot charts, dynamic reporting, and KPI dashboards',
          'Power Query, Power Pivot, and statistical exploratory analysis',
          'AI-assisted formulas and automated business reporting workflows',
        ],
        tools: ['Advanced Excel', 'Power Query', 'Pivot Tables', 'AI Automation'],
      },
      {
        num: '02',
        name: 'SQL — Database Programming',
        phase: 'Phase 1',
        topics: [
          'Relational databases, data types, keys, constraints, and schema design',
          'Extraction, filtering, sorting, aggregation, and conditional logic',
          'Joins, subqueries, CTEs, and analytical window functions',
          'User-defined functions (UDFs), stored procedures, and automation',
          'Enterprise fact-dimension data modelling and query optimization',
        ],
        tools: ['SQL Server', 'PostgreSQL', 'CTEs & Window Functions', 'Stored Procedures'],
      },
    ],
  },
  {
    id: 'phase-2',
    badge: 'PHASE 2',
    shortLabel: 'BI & Visualization',
    title: 'Business Intelligence & Data Visualization',
    color: '#0e7490',
    modules: [
      {
        num: '03',
        name: 'Power BI / Tableau',
        phase: 'Phase 2',
        topics: [
          'Power BI: Data connectivity, Power Query, star-schema data modelling, and relationships',
          'Power BI: DAX measures, time intelligence, Power BI Service, scheduled refresh, and RLS',
          'Tableau: Calculated fields, parameters, groups, sets, and LOD expressions',
          'Tableau: Table calculations, geographic & customer analytics, and executive storytelling',
          'AI-assisted BI insights and enterprise dashboard publishing',
        ],
        tools: ['Power BI', 'Tableau', 'DAX', 'Power Query', 'LOD Expressions'],
      },
    ],
  },
  {
    id: 'phase-3',
    badge: 'PHASE 3',
    shortLabel: 'SAS & Python Analytics',
    title: 'Advanced Analytical & Statistical Programming',
    color: '#0f766e',
    modules: [
      {
        num: '04',
        name: 'SAS — Base & Advanced Programming',
        phase: 'Phase 3',
        topics: [
          'DATA and PROC steps: importing, cleaning, and data transformation',
          'SAS functions, conditional programming, merging, and appending',
          'PROC SQL for industrial querying and dataset integration',
          'Arrays, loops, and reusable SAS Macros for business process automation',
          'Statistical reporting for Banking, Insurance, and Healthcare domains',
        ],
        tools: ['Base SAS', 'Advanced SAS', 'PROC SQL', 'SAS Macros'],
      },
      {
        num: '05',
        name: 'Python — Data Analytics & Statistical Programming',
        phase: 'Phase 3',
        topics: [
          'Python programming fundamentals, data structures, and user-defined functions',
          'Data wrangling with NumPy and Pandas; missing values and feature transformation',
          'Exploratory Data Analysis (EDA), aggregation, and database connectivity',
          'Visualizations with Matplotlib, Seaborn, and interactive Plotly charts',
          'Inferential statistics, hypothesis testing, automated reporting, and API integration',
        ],
        tools: ['Python', 'Pandas', 'NumPy', 'SciPy', 'Matplotlib & Seaborn'],
      },
    ],
  },
  {
    id: 'phase-4',
    badge: 'PHASE 4',
    shortLabel: 'Data Engineering & AI',
    title: 'Data Engineering & Automation',
    color: '#b45309',
    modules: [
      {
        num: '06',
        name: 'Data Engineering & AI',
        phase: 'Phase 4',
        topics: [
          'Enterprise data architecture: structured and unstructured data sourcing',
          'Automated ETL and ELT pipeline design and orchestration with Airflow',
          'Distributed data processing at scale with PySpark',
          'Data warehouses, data lakes, and cloud data platform integration',
          'Data quality validation, automation, and AI-ready dataset engineering',
        ],
        tools: ['ETL / ELT', 'PySpark', 'Airflow', 'Cloud Data Platforms'],
      },
    ],
  },
  {
    id: 'phase-5',
    badge: 'PHASE 5',
    shortLabel: 'ML, Gen AI & Agentic AI',
    title: 'Predictive Analytics & Artificial Intelligence',
    color: '#7c3aed',
    modules: [
      {
        num: '07',
        name: 'Python — Machine Learning, Generative AI & Agentic AI',
        phase: 'Phase 5',
        topics: [
          'Predictive analytics lifecycle, feature engineering, linear & logistic regression, forecasting',
          'Decision trees, Random Forest, XGBoost ensembles, clustering, and customer segmentation',
          'Generative AI: Large Language Models (LLMs), prompt engineering, LLM APIs, and AI-powered SQL',
          'Embeddings, vector databases, Retrieval-Augmented Generation (RAG), and document analysis',
          'Agentic AI: LangChain & LangGraph, single/multi-agent workflows, tool & DB integration, evaluation, security, and human-in-the-loop approvals',
        ],
        tools: ['Scikit-learn', 'XGBoost', 'LLMs & RAG', 'LangChain', 'LangGraph'],
      },
    ],
  },
  {
    id: 'phase-6',
    badge: 'PHASE 6',
    shortLabel: 'MLOps & LLMOps',
    title: 'AI Deployment & Operational Automation',
    color: '#c2410c',
    modules: [
      {
        num: '08',
        name: 'MLOps & LLMOps — Machine Learning Operations',
        phase: 'Phase 6',
        topics: [
          'Deployment fundamentals, version control with Git & GitHub, and experiment tracking with MLflow',
          'Building interactive analytics & AI web apps with Streamlit and REST APIs with FastAPI',
          'Containerizing models and AI services with Docker for reproducible deployment',
          'Cloud deployment workflows and automated model execution pipelines',
          'LLMOps & model monitoring: drift tracking, latency, token cost, and reliability guardrails',
        ],
        tools: ['FastAPI', 'Streamlit', 'Docker', 'MLflow', 'Git', 'Cloud Deployment'],
      },
    ],
  },
  {
    id: 'phase-7',
    badge: 'PHASE 7',
    shortLabel: 'Business Consulting',
    title: 'Business Consulting & Strategic Decision-Making',
    color: '#047857',
    modules: [
      {
        num: '09',
        name: 'Business Consulting & AI Strategy',
        phase: 'Phase 7',
        topics: [
          'Client discovery, problem framing, and business requirement gathering',
          'KPI definition, analytical framework design, and industry opportunity analysis',
          'Translating predictive models and AI automation into actionable business strategies',
          'Executive data storytelling, stakeholder presentations, and strategic recommendations',
          'Measuring business impact, adoption metrics, and return on investment (ROI)',
        ],
        tools: ['Business Requirements', 'KPI Frameworks', 'Data Storytelling', 'ROI Analysis'],
      },
    ],
  },
];

const EXECUTION_LIFECYCLE = [
  { num: '01', title: 'Business Problem Identification', desc: 'Understand business objectives, challenges and client requirements.' },
  { num: '02', title: 'Data Access & Management', desc: 'Extract, clean, integrate and manage data from multiple sources.' },
  { num: '03', title: 'Data Engineering', desc: 'Build automated data pipelines and analytical datasets.' },
  { num: '04', title: 'Data Analysis & Statistical Analysis', desc: 'Identify trends, patterns, relationships and business opportunities.' },
  { num: '05', title: 'Data Visualization & Reporting', desc: 'Develop interactive dashboards and monitor business performance.' },
  { num: '06', title: 'Predictive Analytics & AI', desc: 'Build machine learning models to predict future business outcomes.' },
  { num: '07', title: 'Strategic Recommendations', desc: 'Translate analytical findings into actionable business strategies.' },
  { num: '08', title: 'Automation & Model Deployment', desc: 'Automate analytical workflows and deploy predictive models.' },
  { num: '09', title: 'Business Impact & ROI', desc: 'Monitor outcomes, improve business performance and measure ROI.' },
];

const PROJECT_LIFECYCLE = [
  'Business Problem',
  'Data Sourcing',
  'Cleaning & Transformation',
  'Statistical Analysis',
  'Dashboards & ML',
  'Gen AI & Agents',
  'Deployment & Monitoring',
  'Business Recommendations',
];

const INDUSTRY_PROJECTS = [
  {
    num: '01',
    industry: 'Banking',
    cat: 'BFSI & Risk',
    title: 'Credit Risk Analytics & Loan Default Prediction',
    desc: 'Loan origination scoring, credit risk scorecards, default probability modelling, and automated portfolio monitoring.',
    tools: ['SQL', 'SAS', 'Python', 'Power BI', 'ML', 'AI Agents'],
  },
  {
    num: '02',
    industry: 'Banking Collection',
    cat: 'BFSI & Risk',
    title: 'Collection & Recovery Strategy Optimization',
    desc: 'Delinquency bucket analytics, recovery propensity scoring, and optimized collector outreach prioritization.',
    tools: ['SQL', 'SAS', 'Python', 'Power BI', 'XGBoost'],
  },
  {
    num: '03',
    industry: 'Insurance',
    cat: 'BFSI & Risk',
    title: 'Claim Analytics & Fraud Detection',
    desc: 'Policy performance monitoring, anomaly-based claims fraud detection, and agentic claims triage workflows.',
    tools: ['SQL', 'SAS', 'Python', 'ML', 'Agentic AI'],
  },
  {
    num: '04',
    industry: 'Finance',
    cat: 'BFSI & Risk',
    title: 'Revenue Forecasting & Profitability Analytics',
    desc: 'Time-series revenue projection, margin driver decomposition, and executive financial KPI dashboards.',
    tools: ['Excel + AI', 'SQL', 'Power BI', 'Python'],
  },
  {
    num: '05',
    industry: 'Retail',
    cat: 'Retail & Growth',
    title: 'Sales Analytics & Demand Forecasting',
    desc: 'Store-level sales tracking, seasonality forecasting, profitability analysis, and inventory optimization.',
    tools: ['Excel', 'SQL', 'Python', 'Power BI', 'Tableau'],
  },
  {
    num: '06',
    industry: 'E-Commerce',
    cat: 'Retail & Growth',
    title: 'Customer Segmentation & Purchase Prediction',
    desc: 'RFM clustering, next-purchase propensity modelling, and Gen AI-assisted personalization insights.',
    tools: ['SQL', 'Python', 'Scikit-learn', 'Tableau', 'Gen AI'],
  },
  {
    num: '07',
    industry: 'Marketing',
    cat: 'Retail & Growth',
    title: 'Campaign Performance & Customer Response Prediction',
    desc: 'Multi-channel attribution, customer acquisition funnel analytics, conversion prediction, and campaign ROI.',
    tools: ['SQL', 'Python', 'Power BI', 'ML', 'Gen AI'],
  },
  {
    num: '08',
    industry: 'Telecom',
    cat: 'Enterprise Ops',
    title: 'Customer Churn Prediction & Retention Strategy',
    desc: 'Early churn risk identification, customer lifetime value (CLV) modelling, and AI-automated retention triggers.',
    tools: ['SQL', 'Python', 'ML', 'Tableau', 'AI Automation'],
  },
  {
    num: '09',
    industry: 'Healthcare',
    cat: 'Enterprise Ops',
    title: 'Patient Risk & Healthcare Cost Analytics',
    desc: 'Patient readmission risk scoring, hospital resource utilization, and healthcare cost optimization dashboards.',
    tools: ['SQL', 'SAS', 'Python', 'Power BI', 'Gen AI'],
  },
  {
    num: '10',
    industry: 'Manufacturing',
    cat: 'Enterprise Ops',
    title: 'Quality Analytics & Predictive Maintenance',
    desc: 'Production yield tracking, supplier quality scorecards, defect root-cause analysis, and equipment maintenance forecasting.',
    tools: ['Excel', 'SQL', 'Power BI', 'Python', 'ML'],
  },
  {
    num: '11',
    industry: 'Human Resources',
    cat: 'Enterprise Ops',
    title: 'Employee Performance & Attrition Prediction',
    desc: 'Workforce engagement analytics, attrition risk modelling, and executive people-analytics dashboards.',
    tools: ['Excel + AI', 'SQL', 'Python', 'Power BI', 'ML'],
  },
];

const SUCCESS_AT_DV_STEPS = [
  { num: '01', title: 'Conceptual learning', desc: 'Strong analytics, programming and AI foundations.' },
  { num: '02', title: 'Practical assignments', desc: 'Regular hands-on coding and business exercises.' },
  { num: '03', title: 'Technical assessments', desc: 'Coding challenges and structured evaluations.' },
  { num: '04', title: 'Learning performance monitoring', desc: 'Attendance, assignments and test progress tracking.' },
  { num: '05', title: 'Industrial project experience', desc: 'End-to-end development and production deployment.' },
  { num: '06', title: 'DV Elite evaluation', desc: 'Technical competency and industry readiness benchmarks.' },
  { num: '07', title: 'Professional profile building', desc: 'ATS resume, LinkedIn, GitHub and project portfolio.' },
  { num: '08', title: 'Placement and career support', desc: 'Counselling, mock interviews and job opportunity assistance.' },
];

const FACULTIES = [
  ...facultyFounders,
  {
    name: 'Dr. Lakshmi NR',
    role: 'Data Science & AI Faculty',
    edu: 'PhD in ECE • MTech (University First Rank) • Researcher & Industry Consultant',
    img: '/dr-lakshmi-nr.jpg',
    points: [
      '15+ years of experience in teaching, training, and consulting projects, including 10 years in engineering education and 5 years at DV Analytics.',
      'Eight international SCIE-indexed journal publications and one patent; serves as an international journal reviewer.',
      'Holds a PhD in Electronics and Communication Engineering, an MTech with University First Rank, and a BTech in ECE.',
    ],
    clientsLabel: 'Core Expertise:',
    clientsList: 'Advanced Excel, SQL, Python, Tableau & Machine Learning',
  },
  {
    name: 'Dr. Suresh D. R.',
    role: 'Senior Data Science & AI Trainer | Industry Expert | Career Advisor & Mentor',
    edu: "Master's degree and PhD in Artificial Intelligence from premier Indian institutes",
    img: '/dr-suresh-dr.jpg',
    points: [
      '8+ years of industry experience as a Data Science and AI professional.',
      'He has contributed to large-scale AI initiatives at leading global technology companies and mentored hundreds of learners.',
      'As a strategic advisor and student mentor, he is passionate about shaping Indian talent through industry-oriented training, career guidance, and practical AI deployment skills to seize emerging global AI job opportunities.',
    ],
    clientsLabel: 'Core Expertise:',
    clientsList: 'Python, SQL, Machine Learning, Deep Learning, Generative AI, Agentic AI, MLOps, LLM Deployment, AI System Design, and Forward Deployment Engineering',
  },
  ganeshRath,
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

const FAQS_LIST = [
  {
    q: 'What is Industrial Data Analytics with Gen AI & Agentic AI (APIDA)?',
    a: 'APIDA combines enterprise data management, business intelligence (Power BI & Tableau), statistical programming (SAS & Python), data engineering, predictive machine learning, Generative AI, and intelligent agents to solve real business problems.',
  },
  {
    q: 'What is the duration of the APIDA program?',
    a: `The program duration is ${APIDA_DURATION}, covering structured technical training across 9 skill modules and 7 learning phases, real-world industry projects, and career preparation.`,
  },
  {
    q: 'Can freshers join APIDA?',
    a: 'Yes. The curriculum progresses step by step from foundational Excel, SQL, and Python programming to advanced analytics, AI workflows, and deployment.',
  },
  {
    q: 'Can non-IT professionals join?',
    a: 'Yes. Professionals from finance, commerce, banking, marketing, sales, operations, HR, and management can successfully transition into Data Analytics & AI roles.',
  },
  {
    q: 'Is prior programming knowledge required?',
    a: 'No prior coding experience is required. Foundational SQL, SAS, and Python programming are taught from scratch with guided labs and 1-on-1 doubt clearing.',
  },
  {
    q: 'Which tools and technologies will I learn?',
    a: 'You will master Advanced Excel with AI, SQL Server & PostgreSQL, Power BI, Tableau, Base & Advanced SAS, Python (Pandas, NumPy, SciPy, Matplotlib, Seaborn), PySpark, Airflow, Scikit-learn, XGBoost, LLMs, RAG, LangChain, LangGraph, MLflow, Git, Docker, FastAPI, and Streamlit.',
  },
  {
    q: 'Will I learn Machine Learning in APIDA?',
    a: 'Yes. Phase 5 covers the full predictive analytics lifecycle including regression, classification, clustering, forecasting, ensemble models (XGBoost/Random Forest), and model evaluation.',
  },
  {
    q: 'What is the difference between Generative AI and Agentic AI?',
    a: 'Generative AI produces content, SQL queries, and analytical summaries using LLMs and RAG; Agentic AI connects models with tools, databases, and guardrails to plan and execute multi-step analytical workflows with human oversight.',
  },
  {
    q: 'Will I build AI agents during the program?',
    a: 'Yes. You will design single-agent and multi-agent analytics assistants using LangChain and LangGraph for automated reporting, knowledge retrieval, and workflow automation.',
  },
  {
    q: 'Will I work on real industry projects?',
    a: 'Yes. You will build projects across domains such as Banking, Banking Collections, Insurance, Retail, E-Commerce, Telecom, Healthcare, Manufacturing, Marketing, Finance, and HR using realistic business datasets.',
  },
  {
    q: 'Will I learn deployment and MLOps / LLMOps?',
    a: 'Yes. Phase 6 teaches FastAPI, Streamlit, Docker, MLflow, Git, cloud deployment fundamentals, and model/LLM monitoring for performance, cost, and reliability.',
  },
  {
    q: 'Are both online and offline classes available?',
    a: 'Yes. Live instructor-led online cohorts and in-person classroom sessions (Bengaluru & Bhubaneswar) are available based on batch schedule.',
  },
  {
    q: 'Is placement assistance available?',
    a: 'Yes. DV Analytics provides 100% placement support — including ATS resume building, LinkedIn & GitHub portfolio setup, DV Elite skill assessments, mock interviews, and job referrals (placement support is not a job guarantee).',
  },
  {
    q: 'What career roles can I apply for after APIDA?',
    a: 'Graduates target roles including Data Analyst, AI Data Analyst, Advanced Data Analyst, BI Analyst, Business Analyst, BI Developer, Predictive Analytics Specialist, Statistical Analyst, Risk Analyst, Marketing Analytics Specialist, Analytics Engineer, Data Science Analyst, and Data & AI Consultant.',
  },
  {
    q: 'What salary can I expect?',
    a: 'Compensation depends on your prior experience, technical mastery, portfolio strength, employer tier, location, and interview performance. You can inspect current India benchmarks via the Demand & Salary explorer above.',
  },
  {
    q: 'How can I enroll in the upcoming APIDA batch?',
    a: `Fill out the Admission Enquiry form at the top of this page or call ${PHONE_DISPLAY} to book a free career counselling session and confirm upcoming batch schedules.`,
  },
];

const OFFICES = [
  {
    city: 'Bengaluru, Karnataka',
    company: 'DV Data & Analytics Private Limited',
    address: '#52, 3rd Floor, Malleshpalya Maruthinagar, Bengaluru 560075, India',
    image: '/office-bg/bangalore.png',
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
    image: '/office-bg/bhubneshwar.png',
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
    image: '/office-bg/dubai.png',
    phones: [{ display: '+971 52 553 3211', href: 'tel:+971525533211' }],
    email: 'Sales@agentifyaiglobal.com',
  },
];

/* --------------------------------------------------------------------------
   COMPONENT
   -------------------------------------------------------------------------- */
export interface ApidaStoryLandingPageProps {
  onNavigateHome?: () => void;
  onRegistrationSuccess?: () => void;
}

export const ApidaStoryLandingPage: React.FC<ApidaStoryLandingPageProps> = ({
  onNavigateHome,
  onRegistrationSuccess,
}) => {
  const pageRef = useRef<HTMLDivElement>(null);

  // Registration Form State (APIDA CRM Connection)
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    qualification: '',
    experience: '',
    state: '',
  });
  const [honeypot, setHoneypot] = useState('');
  const [formErrors, setFormErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isBrochureOpen, setIsBrochureOpen] = useState(false);

  // Interactive UI states
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeNav, setActiveNav] = useState('about');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [selectedBgIdx, setSelectedBgIdx] = useState(0);
  const [activePhase, setActivePhase] = useState<string>('phase-1');
  const [openModuleNum, setOpenModuleNum] = useState<string | null>('01');
  const [openLifecycleSteps, setOpenLifecycleSteps] = useState<string[]>([]);
  const [projectFilter, setProjectFilter] = useState<string>('all');
  const [reviewIdx, setReviewIdx] = useState(0);
  const [reviewPaused, setReviewPaused] = useState(false);
  const [showAllFaqs, setShowAllFaqs] = useState(false);

  const totalReviews = googleReviewsData.length;

  const nextReview = useCallback(() => {
    setReviewIdx((p) => (p + 1) % totalReviews);
  }, [totalReviews]);

  const prevReview = useCallback(() => {
    setReviewIdx((p) => (p - 1 + totalReviews) % totalReviews);
  }, [totalReviews]);

  useEffect(() => {
    if (reviewPaused) return;
    const t = window.setInterval(nextReview, 6500);
    return () => window.clearInterval(t);
  }, [reviewPaused, nextReview]);

  // Scroll Progress + Active Nav Highlight
  useEffect(() => {
    const onScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(docHeight > 0 ? Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)) : 0);

      const anchors = ['about', 'curriculum', 'projects', 'success', 'faqs'];
      for (let i = anchors.length - 1; i >= 0; i--) {
        const el = document.getElementById(anchors[i]);
        if (el && el.getBoundingClientRect().top <= 160) {
          setActiveNav(anchors[i]);
          break;
        }
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // GSAP Hero Entrance + KPI Counters
  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !pageRef.current) return;

    const ctx = gsap.context(() => {
      const heroTl = gsap.timeline({ defaults: { ease: 'power3.out' } });
      heroTl
        .from('.af-hero-title', { y: 20, opacity: 0, duration: 0.42 }, 0.02)
        .from('.af-hero-sub', { y: 14, opacity: 0, duration: 0.34 }, '-=0.26')
        .from('.af-hero-spec', { y: 10, opacity: 0, duration: 0.28, stagger: 0.035 }, '-=0.22')
        .from('.af-hero-ctas', { y: 10, opacity: 0, duration: 0.3 }, '-=0.2')
        .from('.af-dossier-card', { y: 20, opacity: 0, duration: 0.45 }, 0.08);

      const counterEls = Array.from(document.querySelectorAll<HTMLElement>('.af-counter'));
      counterEls.forEach((el) => {
        const target = Number(el.dataset.target || '0');
        const prefix = el.dataset.prefix || '';
        const suffix = el.dataset.suffix || '';
        const useComma = el.dataset.comma === 'true';
        const isDecimalTenths = el.dataset.tenths === 'true';
        const obj = { val: 0 };

        ScrollTrigger.create({
          trigger: el,
          start: 'top 90%',
          once: true,
          onEnter: () => {
            gsap.to(obj, {
              val: target,
              duration: 1.05,
              ease: 'power2.out',
              onUpdate: () => {
                if (isDecimalTenths) {
                  el.textContent = `${prefix}${(obj.val / 10).toFixed(1)}${suffix}`;
                } else {
                  const rounded = Math.round(obj.val);
                  el.textContent = `${prefix}${useComma ? rounded.toLocaleString('en-IN') : rounded}${suffix}`;
                }
              },
            });
          },
        });
      });
    }, pageRef);

    return () => ctx.revert();
  }, []);

  const visiblePhases = useMemo(
    () => (activePhase === 'all' ? CURRICULUM_PHASES : CURRICULUM_PHASES.filter((p) => p.id === activePhase)),
    [activePhase],
  );

  const visibleProjects = useMemo(() => {
    if (projectFilter === 'all') return INDUSTRY_PROJECTS;
    return INDUSTRY_PROJECTS.filter((p) => p.cat === projectFilter);
  }, [projectFilter]);

  const visibleFaqs = useMemo(
    () => (showAllFaqs ? FAQS_LIST : FAQS_LIST.slice(0, 5)),
    [showAllFaqs],
  );

  const handlePhaseChange = (phaseId: string) => {
    setActivePhase(phaseId);
    if (phaseId === 'all') {
      setOpenModuleNum('01');
    } else {
      const found = CURRICULUM_PHASES.find((p) => p.id === phaseId);
      setOpenModuleNum(found?.modules[0]?.num || null);
    }
  };

  const scrollToForm = () => {
    const el = document.getElementById('apida-hero-lead-form');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      const firstInput = el.querySelector('input');
      if (firstInput) window.setTimeout(() => (firstInput as HTMLInputElement).focus(), 550);
    }
  };

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  /* ---- Form Validation & APIDA CRM Submission ---- */
  const validateForm = () => {
    const errs: Record<string, string> = {};
    const nameErr = validateName(formData.name);
    if (nameErr) errs.name = nameErr;
    const emailErr = validateEmail(formData.email);
    if (emailErr) errs.email = emailErr;
    const phoneErr = validateIndianPhone(formData.phone);
    if (phoneErr) errs.phone = phoneErr;
    if (!formData.qualification) errs.qualification = 'Please select your highest qualification';
    if (!formData.experience) errs.experience = 'Please select your work experience';
    if (!formData.state) errs.state = 'Please select your state';
    setFormErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    const nextVal = name === 'phone' ? value.replace(/\D/g, '').slice(0, PHONE_EXACT_LENGTH) : value;
    setFormData((p) => ({ ...p, [name]: nextVal }));
    if (formErrors[name]) setFormErrors((p) => ({ ...p, [name]: '' }));
    if (submitError) setSubmitError(null);
  };

  const handleSelectChange = (name: string, val: string) => {
    setFormData((p) => ({ ...p, [name]: val }));
    if (formErrors[name]) setFormErrors((p) => ({ ...p, [name]: '' }));
    if (submitError) setSubmitError(null);
  };

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isSubmitting) return;
    if (isHoneypotTriggered(honeypot)) {
      setIsSubmitted(true);
      return;
    }
    if (!validateForm()) return;

    const normalizedName = formData.name.trim().replace(/\s+/g, ' ');
    const normalizedEmail = formData.email.trim();
    const normalizedPhone = formData.phone.replace(/\D/g, '');
    const now = new Date();
    const payload = new URLSearchParams();

    payload.set('form_id', 'dv_website_lp_apida_registration');
    payload.set('form_name', 'DV Website APIDA Landing Page Registration');
    payload.set('lead_type', 'admission');
    payload.set('intent', 'registration');
    payload.set('source_type', 'website');
    payload.set('pipeline', 'main-admission');
    payload.set('name', normalizedName);
    payload.set('email', normalizedEmail);
    payload.set('phone', normalizedPhone);
    payload.set('course', 'APIDA');
    payload.set('course_id', 'apida');
    payload.set('course_code', 'APIDA');
    payload.set('course_name', 'APIDA');
    payload.set('program', 'APIDA');
    payload.set('crm_course_id', 'apida');
    payload.set('crm_course_label', 'APIDA');
    payload.set('crm_course_name', 'Advance Program in Industrial Data Analytics with Gen AI & Agentic AI');
    payload.set('highest_qualification', formData.qualification);
    payload.set('experience', formData.experience);
    payload.set('state', formData.state);
    payload.set('page_url', window.location.href);
    appendAttributionToPayload(payload);
    payload.set('date', now.toISOString().slice(0, 10));
    payload.set('time', now.toTimeString().slice(0, 5));

    setIsSubmitting(true);
    setSubmitError(null);

    try {
      const response = await fetch('https://dv-analytics-crm.vercel.app/api/website-lead', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded;charset=UTF-8' },
        body: payload.toString(),
      });
      const result = await response.json().catch(() => null);
      if (!response.ok || (result && result.success === false)) {
        throw new Error(result?.message || 'Unable to submit your application right now.');
      }

      recordLeadSubmission({
        name: normalizedName,
        email: normalizedEmail,
        phone: normalizedPhone,
        course: 'APIDA',
        formType: 'hero-registration',
        formLabel: 'Landing Page Lead Registration',
      });

      saveLandingRegistration({
        courseId: 'apida',
        course: 'Advanced Program in Industrial Data Analytics with Gen AI & Agentic AI (APIDA)',
        name: normalizedName,
        email: normalizedEmail,
        phone: normalizedPhone,
        submittedAt: now.toISOString(),
      });

      trackEvent('form_submit', {
        form_name: 'lp_apida_registration',
        course_id: 'apida',
        course_name: 'APIDA',
        qualification: formData.qualification,
        experience: formData.experience,
        state: formData.state,
      });

      setIsSubmitted(true);
      if (onRegistrationSuccess) {
        onRegistrationSuccess();
      } else {
        window.location.assign('/lp/apida/thank-you/');
      }
    } catch (err) {
      trackEvent('form_submit_error', { form_name: 'lp_apida_registration', course_id: 'apida' });
      setSubmitError(err instanceof Error ? err.message : 'Unable to submit right now. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const PhoneIcon = () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
    </svg>
  );

  const DownloadIcon = () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
      <polyline points="7 10 12 15 17 10" />
      <line x1="12" y1="15" x2="12" y2="3" />
    </svg>
  );

  const activeBg = WHO_BACKGROUNDS[selectedBgIdx];

  return (
    <div ref={pageRef} className="af-page">
      <FoundryFonts />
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

          <nav className="af-nav-links" aria-label="APIDA sections">
            {[
              { id: 'about', label: 'Overview' },
              { id: 'curriculum', label: 'Curriculum' },
              { id: 'projects', label: 'Projects' },
              { id: 'success', label: 'Placements' },
              { id: 'faqs', label: 'FAQs' },
            ].map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={`af-nav-link ${activeNav === item.id ? 'is-active' : ''}`}
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection(item.id);
                }}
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
            style={{ transform: `scaleX(${scrollProgress / 100})` }}
            aria-hidden="true"
          />
        </div>

        {mobileMenuOpen && (
          <div className="af-mobile-menu">
            {[
              { id: 'about', label: 'Overview' },
              { id: 'curriculum', label: 'Curriculum' },
              { id: 'projects', label: 'Projects' },
              { id: 'success', label: 'Placements' },
              { id: 'faqs', label: 'FAQs' },
            ].map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className="af-m-link"
                onClick={(e) => {
                  e.preventDefault();
                  setMobileMenuOpen(false);
                  scrollToSection(item.id);
                }}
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
            1. HERO — APIDA (ADVANCED DATA ANALYTICS + GEN AI & AGENTIC AI)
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
                Advanced Program in Industrial{' '}
                <span className="af-italic">Data Analytics</span> with Gen AI &amp; Agentic AI (APIDA)
              </h1>

              <p className="af-hero-sub">
                <strong>Beyond Reporting &amp; Visualization. Driving Business Decisions with AI.</strong>{' '}
                Progress from managing business data and building dashboards to developing
                predictive models, automating workflows, and deploying AI solutions.
              </p>

              <div className="af-hero-specs" role="list" aria-label="APIDA program snapshot">
                <div className="af-hero-spec" role="listitem">
                  <span className="af-hero-spec-label">Duration</span>
                  <span className="af-hero-spec-val">{APIDA_DURATION}</span>
                </div>
                <div className="af-hero-spec" role="listitem">
                  <span className="af-hero-spec-label">Classes</span>
                  <span className="af-hero-spec-val">Live Online &amp; Offline</span>
                </div>
                <div className="af-hero-spec" role="listitem">
                  <span className="af-hero-spec-label">Practical</span>
                  <span className="af-hero-spec-val">9 Modules • 11 Projects</span>
                </div>
                <div className="af-hero-spec" role="listitem">
                  <span className="af-hero-spec-label">Career</span>
                  <span className="af-hero-spec-val">100% Placement Support</span>
                </div>
              </div>

              <div className="af-hero-ctas">
                <a href={PHONE_HREF} className="af-btn af-btn--ghost-dark">
                  <PhoneIcon />
                  <span>Call Advisor: {PHONE_DISPLAY}</span>
                </a>
              </div>

              <div className="hero-cta-actions hero-cta-row-3 af-hero-explorer-row">
                <DemandSalaryExplorer />
                <LearningPathExplorer course="apida" />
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

              <div className="af-hero-proof">
                <span><strong>16+ Years</strong> Expertise</span>
                <span><strong>10,000+</strong> Trained</span>
                <span><strong>300+</strong> Batches</span>
                <span><strong>India &amp; Dubai</strong></span>
              </div>
            </div>

            {/* Crisp White Application Dossier (APIDA CRM Connection) */}
            <div className="af-dossier-card" id="apida-hero-lead-form">
              {isSubmitted ? (
                <div className="af-success-box">
                  <h3 style={{ color: '#065f46' }}>Redirecting to Thank You Page...</h3>
                  <p style={{ color: '#047857', fontSize: '0.92rem' }}>
                    Thank you, <strong>{formData.name}</strong>. Taking you to your APIDA
                    confirmation and brochure download page.
                  </p>
                  <button
                    type="button"
                    onClick={() => window.location.assign('/lp/apida/thank-you/')}
                    className="af-btn af-btn--primary af-submit"
                  >
                    Continue to Thank You Page →
                  </button>
                </div>
              ) : (
                <form onSubmit={handleFormSubmit} className="af-form" noValidate>
                  <div className="af-hp" aria-hidden="true">
                    <label htmlFor="apida-website-url">Website</label>
                    <input
                      id="apida-website-url"
                      name="website"
                      type="text"
                      value={honeypot}
                      onChange={(e) => setHoneypot(e.target.value)}
                      tabIndex={-1}
                      autoComplete="off"
                    />
                  </div>

                  <div className="af-dossier-top">
                    <span className="af-dossier-tag">APIDA • Data Analytics &amp; AI</span>
                    <span className="af-dossier-code">FREE COUNSELLING</span>
                  </div>

                  <h2>Apply / Book Free Counselling</h2>
                  <p className="af-dossier-sub">
                    Reserve your seat or speak with our admissions advisors.
                  </p>

                  {submitError && <div className="af-err-banner" role="alert">{submitError}</div>}

                  <div className="af-field">
                    <label className="af-label" htmlFor="apida-name">Full Name *</label>
                    <input
                      id="apida-name"
                      name="name"
                      type="text"
                      placeholder="Enter your full name"
                      maxLength={NAME_MAX_LENGTH}
                      value={formData.name}
                      onChange={handleInputChange}
                      className={`af-input ${formErrors.name ? 'is-error' : ''}`}
                    />
                    {formErrors.name && <span className="af-err" role="alert">{formErrors.name}</span>}
                  </div>

                  <div className="af-row-2">
                    <div className="af-field">
                      <label className="af-label" htmlFor="apida-email">Email *</label>
                      <input
                        id="apida-email"
                        name="email"
                        type="email"
                        placeholder="name@example.com"
                        maxLength={EMAIL_MAX_LENGTH}
                        value={formData.email}
                        onChange={handleInputChange}
                        className={`af-input ${formErrors.email ? 'is-error' : ''}`}
                      />
                      {formErrors.email && <span className="af-err" role="alert">{formErrors.email}</span>}
                    </div>

                    <div className="af-field">
                      <label className="af-label" htmlFor="apida-phone">Phone *</label>
                      <input
                        id="apida-phone"
                        name="phone"
                        type="tel"
                        inputMode="numeric"
                        placeholder="10-digit mobile"
                        maxLength={PHONE_EXACT_LENGTH}
                        value={formData.phone}
                        onChange={handleInputChange}
                        className={`af-input ${formErrors.phone ? 'is-error' : ''}`}
                      />
                      {formErrors.phone && <span className="af-err" role="alert">{formErrors.phone}</span>}
                    </div>
                  </div>

                  <div className="af-row-2">
                    <div className="af-field">
                      <label className="af-label">Qualification *</label>
                      <FoundrySelect
                        options={QUALIFICATION_OPTIONS}
                        value={formData.qualification}
                        placeholder="Select qualification"
                        hasError={Boolean(formErrors.qualification)}
                        onChange={(v) => handleSelectChange('qualification', v)}
                      />
                      {formErrors.qualification && <span className="af-err" role="alert">{formErrors.qualification}</span>}
                    </div>

                    <div className="af-field">
                      <label className="af-label">Experience *</label>
                      <FoundrySelect
                        options={EXPERIENCE_OPTIONS}
                        value={formData.experience}
                        placeholder="Select experience"
                        hasError={Boolean(formErrors.experience)}
                        onChange={(v) => handleSelectChange('experience', v)}
                      />
                      {formErrors.experience && <span className="af-err" role="alert">{formErrors.experience}</span>}
                    </div>
                  </div>

                  <div className="af-field">
                    <label className="af-label">State / Location *</label>
                    <FoundrySelect
                      options={STATE_OPTIONS}
                      value={formData.state}
                      placeholder="Select your state / location"
                      hasError={Boolean(formErrors.state)}
                      onChange={(v) => handleSelectChange('state', v)}
                    />
                    {formErrors.state && <span className="af-err" role="alert">{formErrors.state}</span>}
                  </div>

                  <button
                    type="submit"
                    className="af-btn af-btn--primary af-submit"
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? 'Submitting Registration...' : 'APPLY NOW →'}
                  </button>

                  <p className="af-privacy">
                    Your information is strictly confidential. No spam.
                  </p>
                </form>
              )}
            </div>
          </div>
        </section>

        {/* ===================================================================
            2. ABOUT THE PROGRAM & KEY HIGHLIGHTS & BENEFITS
           =================================================================== */}
        <section className="af-sec-paper" id="about">
          <div className="af-wrap">
            <span className="af-eyebrow">About The Program &amp; Key Highlights</span>
            <div className="af-khb-head">
              <div className="af-khb-head-copy">
                <h2 className="af-sec-title">
                  Key Highlights &amp;{' '}
                  <span className="af-italic af-accent-text">Benefits.</span>
                </h2>
                <p className="af-about-p af-khb-lead">
                  Experience industry-leading Data Analytics &amp; AI training at DV Analytics with
                  expert faculty, industry-aligned curriculum, real-world projects, personalised
                  mentorship, 24/7 LMS access, DV Elite assessments, and dedicated placement
                  assistance.
                </p>
              </div>

              <button
                type="button"
                onClick={scrollToForm}
                className="af-btn af-btn--primary af-khb-cta"
              >
                Book Free Career Counselling →
              </button>
            </div>

            <div className="af-khb-grid">
              <ul className="af-khb-col">
                {LEFT_HIGHLIGHTS.map((item) => (
                  <li key={item.title} className="af-khb-card">
                    <div className="af-khb-card-text">
                      <strong>{item.title}</strong>
                      <span>{item.subtitle}</span>
                    </div>
                    <div className="af-khb-icon" aria-hidden="true">
                      {item.icon}
                    </div>
                  </li>
                ))}
              </ul>

              <ul className="af-khb-col">
                {RIGHT_HIGHLIGHTS.map((item) => (
                  <li key={item.title} className="af-khb-card">
                    <div className="af-khb-card-text">
                      <strong>{item.title}</strong>
                      <span>{item.subtitle}</span>
                    </div>
                    <div className="af-khb-icon" aria-hidden="true">
                      {item.icon}
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* ===================================================================
            3. APIDA LEARNING PATH (MAIN WEBSITE DA-AI 9-MODULE / 7-PHASE ROADMAP)
           =================================================================== */}
        <div className="af-roadmap-plate" id="learning-path">
          <CourseRoadmapFlowchart course="apida" showDetailCards={false} />
        </div>

        {/* ===================================================================
            4. WHY CHOOSE DV ANALYTICS? (8-CARD BENEFITS GRID)
           =================================================================== */}
        <section className="af-sec-white" id="why-dv-analytics">
          <div className="af-wrap">
            <div style={{ textAlign: 'center', marginBottom: '2.25rem' }}>
              <h2 className="af-sec-title" style={{ marginBottom: '0.65rem' }}>
                Why Choose <span className="af-italic af-accent-text">DV Analytics?</span>
              </h2>
              <div className="title-underline center" />
            </div>
            <WhyDvBenefitsGrid />
          </div>
        </section>

        {/* ===================================================================
            5. WHO CAN JOIN (INTERACTIVE BACKGROUND PICKER)
           =================================================================== */}
        <section className="af-sec-paper" id="who-can">
          <div className="af-wrap af-who-grid">
            <div className="af-who-sticky">
              <span className="af-eyebrow">Who Can Join</span>
              <h2 className="af-sec-title">
                Built for Freshers &amp;{' '}
                <span className="af-italic af-accent-text">Working Professionals.</span>
              </h2>
              <p className="af-sec-lead" style={{ marginTop: '14px' }}>
                Select your current background to see your career transformation path with APIDA.
              </p>
            </div>

            <div className="af-bg-picker-wrap">
              <div className="af-bg-pills" role="tablist" aria-label="Learner backgrounds">
                {WHO_BACKGROUNDS.map((bg, idx) => (
                  <button
                    key={bg.short}
                    type="button"
                    role="tab"
                    aria-selected={selectedBgIdx === idx}
                    className={`af-bg-pill ${selectedBgIdx === idx ? 'is-active' : ''}`}
                    onClick={() => setSelectedBgIdx(idx)}
                  >
                    {bg.short}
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
            6. DETAILED COURSE CURRICULUM (7 PHASES, 9 MODULES) + TECH STACK
           =================================================================== */}
        <section className="af-sec-obsidian" id="curriculum">
          <div className="af-wrap">
            <span className="af-eyebrow">Detailed Course Curriculum</span>
            <h2 className="af-sec-title">
              9 Skill Modules. <span className="af-italic af-accent-text">7 Progressive Phases.</span>
            </h2>
            <p className="af-sec-lead">
              Data Engineering &amp; AI is positioned before Machine Learning, followed by MLOps
              and Business Consulting — ensuring you prepare data, build predictive &amp; Gen AI
              models, and deploy them in the right sequence.
            </p>

            <div className="af-curr-layout">
              <aside className="af-curr-sidebar" role="tablist" aria-label="Curriculum phases">
                <button
                  type="button"
                  role="tab"
                  aria-selected={activePhase === 'all'}
                  className={`af-phase-nav-btn ${activePhase === 'all' ? 'is-active' : ''}`}
                  onClick={() => handlePhaseChange('all')}
                >
                  <span className="af-phase-nav-tag">COMPLETE SYLLABUS</span>
                  <span className="af-phase-nav-title">All 9 Modules</span>
                </button>
                {CURRICULUM_PHASES.map((phase) => (
                  <button
                    key={phase.id}
                    type="button"
                    role="tab"
                    aria-selected={activePhase === phase.id}
                    className={`af-phase-nav-btn ${activePhase === phase.id ? 'is-active' : ''}`}
                    onClick={() => handlePhaseChange(phase.id)}
                  >
                    <span className="af-phase-nav-tag">
                      {phase.badge} • {phase.modules.length}{' '}
                      {phase.modules.length === 1 ? 'MODULE' : 'MODULES'}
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
                        <span className="af-phase-badge">{phase.badge}</span>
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
                                <h3 className="af-mod-title">{m.name}</h3>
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
                                {m.topics.map((t) => (
                                  <li key={t}>{t}</li>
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
                <strong>Want the complete printable syllabus?</strong> Download the detailed APIDA
                curriculum brochure with module-by-module breakdown, tools, and project specifications.
              </p>
              <button
                type="button"
                onClick={() => setIsBrochureOpen(true)}
                className="af-btn af-btn--primary"
              >
                <DownloadIcon />
                <span>Download APIDA Brochure</span>
              </button>
            </div>
          </div>
        </section>

        {/* ===================================================================
            7. BUSINESS EXECUTION LIFECYCLE (9 COLLAPSIBLE ANIMATED STEPS)
           =================================================================== */}
        <section className="af-sec-paper" id="lifecycle">
          <div className="af-wrap">
            <div className="af-lifecycle-head">
              <div>
                <span className="af-eyebrow">Data Analytics &amp; AI — Business Execution Lifecycle</span>
                <h2 className="af-sec-title">
                  From Business Problem to{' '}
                  <span className="af-italic af-accent-text">Measurable ROI.</span>
                </h2>
                <p className="af-sec-lead">
                  Click any step below to explore how APIDA learners execute the complete 9-step
                  enterprise analytics and AI delivery lifecycle.
                </p>
              </div>
              <button
                type="button"
                className="af-btn af-btn--ghost-dark af-lifecycle-all-btn"
                onClick={() =>
                  setOpenLifecycleSteps((prev) =>
                    prev.length === EXECUTION_LIFECYCLE.length
                      ? []
                      : EXECUTION_LIFECYCLE.map((s) => s.num),
                  )
                }
              >
                {openLifecycleSteps.length === EXECUTION_LIFECYCLE.length
                  ? 'Collapse All Steps'
                  : 'Expand All 9 Steps'}
              </button>
            </div>

            <ol className="af-lifecycle-grid af-lifecycle-grid--accordion">
              {EXECUTION_LIFECYCLE.map((step) => {
                const isOpen = openLifecycleSteps.includes(step.num);
                return (
                  <li key={step.num} className={`af-lifecycle-item ${isOpen ? 'is-open' : ''}`}>
                    <button
                      type="button"
                      className="af-lifecycle-trigger"
                      aria-expanded={isOpen}
                      aria-controls={`af-lc-panel-${step.num}`}
                      onClick={() =>
                        setOpenLifecycleSteps((prev) =>
                          prev.includes(step.num)
                            ? prev.filter((n) => n !== step.num)
                            : [...prev, step.num],
                        )
                      }
                    >
                      <span className="af-lifecycle-num" aria-hidden="true">
                        {step.num}
                      </span>
                      <span className="af-lifecycle-title">{step.title}</span>
                      <span className="af-lifecycle-chevron" aria-hidden="true">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                          <polyline points="6 9 12 15 18 9" />
                        </svg>
                      </span>
                    </button>

                    <div
                      id={`af-lc-panel-${step.num}`}
                      className="af-lifecycle-collapse"
                      aria-hidden={!isOpen}
                    >
                      <div className="af-lifecycle-collapse-inner">
                        <p className="af-lifecycle-desc">{step.desc}</p>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ol>
          </div>
        </section>

        {/* ===================================================================
            8. 11 HANDS-ON INDUSTRY PROJECTS (FILTERABLE + LIFECYCLE STRIP)
           =================================================================== */}
        <section className="af-sec-white" id="projects">
          <div className="af-wrap">
            <span className="af-eyebrow">Hands-On Industry Projects</span>
            <h2 className="af-sec-title">
              11 Industry Projects.{' '}
              <span className="af-italic af-accent-text">Production-Grade Portfolios.</span>
            </h2>

            <div className="af-lifecycle-strip" aria-label="End-to-end project methodology">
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
                { id: 'all', label: 'All 11 Projects' },
                { id: 'BFSI & Risk', label: 'BFSI & Finance (4)' },
                { id: 'Retail & Growth', label: 'Retail & Marketing (3)' },
                { id: 'Enterprise Ops', label: 'Telecom, Health & Ops (4)' },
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
                    <span className="af-project-cat">{proj.industry}</span>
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
                <strong>See how our students build &amp; deploy live APIDA projects.</strong> Attend
                a free interactive demo class with our lead faculty.
              </p>
              <button type="button" onClick={scrollToForm} className="af-btn af-btn--primary">
                Attend Free Demo Class →
              </button>
            </div>
          </div>
        </section>

        {/* ===================================================================
            9. SUCCESS AT DV ANALYTICS (8-STEP FRAMEWORK)
           =================================================================== */}
        <section className="af-sec-paper" id="outcomes">
          <div className="af-wrap">
            <span className="af-eyebrow">Student Success Framework</span>
            <h2 className="af-sec-title">
              Success at <span className="af-italic af-accent-text">DV Analytics.</span>
            </h2>
            <p className="af-sec-lead">
              An 8-step structured journey from foundational training to enterprise AI deployment
              and career placement.
            </p>

            <ol className="af-success-steps">
              {SUCCESS_AT_DV_STEPS.map((step) => (
                <li key={step.num} className="af-success-step">
                  <span className="af-success-step-num" aria-hidden="true">
                    {step.num}
                  </span>
                  <div className="af-success-step-body">
                    <h3 className="af-success-step-title">{step.title}</h3>
                    <p className="af-success-step-desc">{step.desc}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* ===================================================================
            10. OUR FACULTIES
           =================================================================== */}
        <section className="af-sec-white" id="faculty">
          <div className="af-wrap">
            <span className="af-eyebrow">Our Faculties</span>
            <h2 className="af-sec-title">
              Mentored by <span className="af-italic af-accent-text">Industry Veterans.</span>
            </h2>
            <p className="af-sec-lead">{facultyIntroduction}</p>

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
            12. OUR SUCCESS & CORPORATES THAT HIRE YOU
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
                <span>Professionals Trained</span>
              </div>
              <div className="af-legacy-cell">
                <strong className="af-counter" data-target="300" data-suffix="+">300+</strong>
                <span>Batches Delivered</span>
              </div>
              <div className="af-legacy-cell">
                <strong className="af-counter" data-target="95" data-suffix="%+">95%+</strong>
                <span>Reported Success Rate</span>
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
              {[0, 1, 2].map((offset) => {
                const rev = googleReviewsData[(reviewIdx + offset) % totalReviews];
                return (
                  <article key={`${rev.id}-${offset}`} className="af-review-card">
                    <div style={{ color: '#f59e0b', letterSpacing: '2px', fontSize: '0.95rem' }} aria-label={`${rev.rating} out of 5 stars`}>
                      {'★'.repeat(rev.rating)}
                    </div>
                    <p className="af-review-quote">&ldquo;{rev.text}&rdquo;</p>
                    <div className="af-review-by">
                      <span className="af-review-dot" style={{ background: rev.avatarBg }}>
                        {(rev.name || 'D').charAt(0).toUpperCase()}
                      </span>
                      <div>
                        <div style={{ fontWeight: 700, fontSize: '0.94rem' }}>{rev.name}</div>
                        <div style={{ fontSize: '0.79rem', color: 'var(--af-ink-muted)' }}>
                          Verified Google Review • {rev.date}
                        </div>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* ===================================================================
            14. INSIDE OUR CLASSROOMS (AUTO-ROTATING 6-PHOTO GALLERY)
           =================================================================== */}
        <section className="af-sec-white" id="classrooms">
          <div className="af-wrap">
            <span className="af-eyebrow">Learning Experience</span>
            <h2 className="af-sec-title">
              Inside Our <span className="af-italic af-accent-text">Classrooms.</span>
            </h2>
            <p className="af-sec-lead">
              Experience practical, interactive, and mentor-led training across our campuses and
              live online cohorts.
            </p>

            <ClassroomGallery embedded />
          </div>
        </section>

        {/* ===================================================================
            14. FREQUENTLY ASKED QUESTIONS (APIDA-SPECIFIC, 16 QUESTIONS)
           =================================================================== */}
        <section className="af-sec-paper" id="faqs">
          <div className="af-wrap af-faq-layout">
            <div className="af-faq-aside">
              <span className="af-eyebrow">Frequently Asked Questions</span>
              <h2 className="af-sec-title">
                Questions, <span className="af-italic af-accent-text">Answered Clearly.</span>
              </h2>
              <p className="af-sec-lead" style={{ marginTop: 0 }}>
                Straightforward answers on APIDA curriculum, prerequisites, projects, and placement
                support.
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

              {FAQS_LIST.length > 5 && (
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
            16. CONTACT DETAILS & CLOSING APPLICATION CTA
           =================================================================== */}
        <section className="af-sec-obsidian" id="contact">
          <div className="af-wrap">
            <div className="af-closing-banner">
              <div>
                <span className="af-eyebrow">DV Analytics – Transforming You</span>
                <h2 className="af-closing-title">
                  Don&apos;t Just Analyze Data.{' '}
                  <span className="af-italic af-accent-text">Build Intelligent</span> Business Solutions.
                </h2>
              </div>

              <div className="af-closing-actions">
                <a href={PHONE_HREF} className="af-btn af-btn--ghost-dark">
                  <PhoneIcon />
                  <span>Call {PHONE_DISPLAY}</span>
                </a>
                <button type="button" onClick={scrollToForm} className="af-btn af-btn--primary">
                  Book Free Career Counselling →
                </button>
              </div>
            </div>

            <div className="af-offices-grid">
              {OFFICES.map((office) => (
                <article key={office.city} className="af-office-card">
                  <div className="af-office-media">
                    <img
                      src={office.image}
                      alt={`${office.company} — ${office.city}`}
                      className="af-office-img"
                      loading="lazy"
                    />
                  </div>
                  <div className="af-office-body">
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
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="af-footer">
        <div className="af-wrap">
          © {new Date().getFullYear()} DV Analytics. All rights reserved. Advanced Program in
          Industrial Data Analytics with Gen AI &amp; Agentic AI (APIDA).
        </div>
      </footer>

      {/* MOBILE STICKY BOTTOM BAR */}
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

      {/* APIDA Brochure Modal */}
      <BrochureLeadModal
        isOpen={isBrochureOpen}
        courseId="apida"
        onClose={() => setIsBrochureOpen(false)}
      />

      {/* Free Demo LMS Access Modal for "Sample Class Videos" */}
      <SampleVideoSection modalOnly />
    </div>
  );
};

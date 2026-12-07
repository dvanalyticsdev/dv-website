import React from 'react';
import './ApidaLearningRoadmap.css';

interface ApidaRoadmapModule {
  num: string;
  title: string;
  subtitle: string;
  icon: React.ReactNode;
}

interface ApidaRoadmapPhase {
  phaseNum: number;
  name: string;
  tone: 'blue' | 'indigo' | 'violet' | 'cyan' | 'purple' | 'orange' | 'emerald';
  milestone?: string;
  modules: ApidaRoadmapModule[];
}

const OpenAILogo = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="alr-svg alr-svg--openai">
    <path d="M22.2819 9.8211a5.9847 5.9847 0 0 0-.5157-4.9108 6.0462 6.0462 0 0 0-6.5098-2.9A6.0651 6.0651 0 0 0 4.9807 4.1818a5.9847 5.9847 0 0 0-3.9977 2.9 6.0462 6.0462 0 0 0 .7427 7.0966 5.98 5.98 0 0 0 .511 4.9107 6.051 6.051 0 0 0 6.5146 2.9001A5.9847 5.9847 0 0 0 13.2599 24a6.0557 6.0557 0 0 0 5.7718-4.2058 5.9894 5.9894 0 0 0 3.9977-2.9001 6.0557 6.0557 0 0 0-.7475-7.0729zm-9.022 12.6081a4.4755 4.4755 0 0 1-2.8764-1.0408l.1419-.0804 4.7783-2.7582a.7948.7948 0 0 0 .3927-.6813v-6.7369l2.02 1.1686a.071.071 0 0 1 .038.052v5.5826a4.504 4.504 0 0 1-4.4945 4.4944zm-9.6607-4.1254a4.4708 4.4708 0 0 1-.5346-3.0137l.142.0852 4.783 2.7582a.7712.7712 0 0 0 .7806 0l5.8428-3.3685v2.3324a.0804.0804 0 0 1-.0332.0615L9.74 19.9502a4.4992 4.4992 0 0 1-6.1408-1.6464zM2.3408 7.8956a4.485 4.485 0 0 1 2.3655-1.9728V11.6a.7664.7664 0 0 0 .3879.6765l5.8144 3.3543-2.0201 1.1685a.0757.0757 0 0 1-.071 0l-4.8303-2.7865A4.504 4.504 0 0 1 2.3408 7.872zm16.5963 3.8558L13.1038 8.364 15.1192 7.2a.0757.0757 0 0 1 .071 0l4.8303 2.7913a4.4944 4.4944 0 0 1-.6765 8.1042v-5.6772a.79.79 0 0 0-.407-.667zm2.0107-3.0231l-.142-.0852-4.7735-2.7818a.7759.7759 0 0 0-.7854 0L9.409 9.2297V6.8974a.0662.0662 0 0 1 .0284-.0615l4.8303-2.7866a4.4992 4.4992 0 0 1 6.6802 4.66zM8.3065 12.863l-2.02-1.1638a.0804.0804 0 0 1-.038-.0567V6.0742a4.4992 4.4992 0 0 1 7.3757-3.4537l-.142.0805L8.704 5.459a.7948.7948 0 0 0-.3927.6813zm1.0976-2.3654l2.602-1.4998 2.6069 1.4998v2.9994l-2.5974 1.4997-2.6067-1.4997Z" />
  </svg>
);

const SqlSvg = () => (
  <svg viewBox="12 5 40 46" fill="none" className="alr-svg" aria-hidden="true">
    <path d="M16 7C25 11 40 12 49 16C43 22 31 24 21 29C14 33 12 39 19 45C25 50 37 49 41 44" stroke="#CC292B" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M20 9L38 45M26 11L32 47M33 12L25 46M40 14L19 43M46 16L15 39" stroke="#94A3B8" strokeWidth="1.4" strokeLinecap="round" />
    <path d="M17 16C26 17 37 18 46 21M16 24C25 24 36 25 43 28M15 33C23 32 33 33 41 36M17 41C24 41 33 41 39 43" stroke="#CC292B" strokeWidth="1.5" strokeLinecap="round" />
    <ellipse cx="32" cy="11.5" rx="16" ry="4.2" stroke="#CC292B" strokeWidth="2.2" fill="#FEF2F2" fillOpacity="0.45" />
  </svg>
);

const PythonSvg = () => (
  <svg viewBox="5 5 100 100" className="alr-svg" aria-hidden="true">
    <defs>
      <linearGradient id="alrPyBlue" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#387EB8" />
        <stop offset="100%" stopColor="#366994" />
      </linearGradient>
      <linearGradient id="alrPyYellow" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#FFE052" />
        <stop offset="100%" stopColor="#FFC331" />
      </linearGradient>
    </defs>
    <path fill="url(#alrPyBlue)" d="M54.9 6.5c-24.6 0-23.1 10.7-23.1 10.7l.03 11.1h23.5v3.3H22.5S6.5 29.8 6.5 55s14 24.3 14 24.3h8.3V67.6s-.45-14 13.8-14h23.8s13.4.2 13.4-12.9V19.6S81.8 6.5 54.9 6.5zM41.7 14.1a4.3 4.3 0 1 1 0 8.6 4.3 4.3 0 0 1 0-8.6z" />
    <path fill="url(#alrPyYellow)" d="M55.1 103.5c24.6 0 23.1-10.7 23.1-10.7l-.03-11.1H54.7v-3.3h32.8s16 1.8 16-23.4-14-24.3-14-24.3h-8.3v11.7s.45 14-13.8 14H43.6s-13.4-.2-13.4 12.9v21.1s-2 13.1 24.9 13.1zm13.2-7.6a4.3 4.3 0 1 1 0-8.6 4.3 4.3 0 0 1 0 8.6z" />
  </svg>
);

const SklearnSvg = () => (
  <svg viewBox="0 4.5 21.5 15" className="alr-svg alr-svg--wide" aria-hidden="true">
    <path fill="#3499CD" d="M3.116 10.806c-.863-.016-1.67.263-2.261.854-1.352 1.352-1.07 3.827.631 5.527 1.7 1.701 4.95 1.21 5.527.632.467-.466 1.07-3.827-.631-5.527-.957-.957-2.158-1.465-3.267-1.486z" />
    <path fill="#F7931E" d="M15.601 5.53c-1.91.035-3.981.91-5.63 2.56-2.93 2.93-2.083 8.53-1.088 9.525.805.804 6.595 1.843 9.526-1.088 2.93-2.93 2.66-8.04.888-9.812-1.019-1.02-2.209-1.214-3.696-1.185z" />
    <text x="15.2" y="12.2" textAnchor="middle" fontSize="3.4" fontWeight="700" fill="#111827" fontFamily="Inter, sans-serif">scikit</text>
    <text x="15.2" y="15.7" textAnchor="middle" fontSize="4.1" fontWeight="900" fill="#111827" fontFamily="Inter, sans-serif">learn</text>
  </svg>
);

const DataPipelineSvg = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="#0284c7" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" className="alr-svg" aria-hidden="true">
    <ellipse cx="12" cy="5" rx="7" ry="3" />
    <path d="M5 5v6c0 1.66 3.13 3 7 3s7-1.34 7-3V5" />
    <path d="M5 11v6c0 1.66 3.13 3 7 3s7-1.34 7-3v-6" />
  </svg>
);

const ConsultingSvg = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="#059669" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="alr-svg" aria-hidden="true">
    <polyline points="22 7 13.5 15.5 8.5 10.5 2 17" />
    <polyline points="16 7 22 7 22 13" />
  </svg>
);

const APIDA_PHASES: ApidaRoadmapPhase[] = [
  {
    phaseNum: 1,
    name: 'Data Management & Analytics Foundations',
    tone: 'blue',
    milestone: 'Foundations Ready',
    modules: [
      {
        num: '01',
        title: 'Excel + AI',
        subtitle: 'Data cleaning • Pivot Tables • Power Query • AI automation',
        icon: (
          <div className="alr-icon-pair">
            <img src="/tools/excel.png" alt="Microsoft Excel" className="alr-img" loading="lazy" />
            <OpenAILogo />
          </div>
        ),
      },
      {
        num: '02',
        title: 'SQL — Database Programming',
        subtitle: 'Joins • CTEs • Window Functions • Stored Procedures • Data Modelling',
        icon: <SqlSvg />,
      },
    ],
  },
  {
    phaseNum: 2,
    name: 'Business Intelligence & Data Visualization',
    tone: 'indigo',
    milestone: 'BI Dashboards Ready',
    modules: [
      {
        num: '03',
        title: 'Power BI / Tableau',
        subtitle: 'DAX • Power Query • LOD Expressions • Interactive KPI Dashboards',
        icon: (
          <div className="alr-icon-pair">
            <img src="/tools/power-bi.svg" alt="Power BI" className="alr-img" loading="lazy" />
            <img src="/tools/tableau.svg" alt="Tableau" className="alr-img" loading="lazy" />
          </div>
        ),
      },
    ],
  },
  {
    phaseNum: 3,
    name: 'Advanced Analytical & Statistical Programming',
    tone: 'violet',
    milestone: 'Statistical Mastery',
    modules: [
      {
        num: '04',
        title: 'SAS — Base & Advanced Programming',
        subtitle: 'DATA/PROC Steps • PROC SQL • SAS Macros • Statistical Reporting',
        icon: <img src="/tools/sas.png" alt="SAS" className="alr-img alr-img--wide" loading="lazy" />,
      },
      {
        num: '05',
        title: 'Python — Data Analytics & Statistical Programming',
        subtitle: 'Pandas • NumPy • SciPy • EDA • Hypothesis Testing • Automation',
        icon: <PythonSvg />,
      },
    ],
  },
  {
    phaseNum: 4,
    name: 'Data Engineering & Automation',
    tone: 'cyan',
    milestone: 'AI-Ready Pipelines',
    modules: [
      {
        num: '06',
        title: 'Data Engineering & AI',
        subtitle: 'ETL/ELT Pipelines • PySpark • Airflow • Cloud Data Platforms',
        icon: <DataPipelineSvg />,
      },
    ],
  },
  {
    phaseNum: 5,
    name: 'Predictive Analytics & Artificial Intelligence',
    tone: 'purple',
    milestone: 'Models & Agents Ready',
    modules: [
      {
        num: '07',
        title: 'Python — Machine Learning & AI (Gen AI & Agentic AI)',
        subtitle: 'Scikit-learn • XGBoost • LLMs • Prompting • RAG • LangChain • LangGraph',
        icon: (
          <div className="alr-icon-pair">
            <SklearnSvg />
            <OpenAILogo />
          </div>
        ),
      },
    ],
  },
  {
    phaseNum: 6,
    name: 'AI Deployment & Operational Automation',
    tone: 'orange',
    milestone: 'Production Deployed',
    modules: [
      {
        num: '08',
        title: 'MLOps & LLMOps — Operational Automation',
        subtitle: 'FastAPI • Streamlit • Docker • MLflow • Git • Cloud Monitoring',
        icon: (
          <div className="alr-icon-pair alr-icon-pair--triple">
            <img src="/tools/fastapi.svg" alt="FastAPI" className="alr-img" loading="lazy" />
            <img src="/tools/docker.svg" alt="Docker" className="alr-img" loading="lazy" />
            <img src="/tools/aws.svg" alt="AWS Cloud" className="alr-img" loading="lazy" />
          </div>
        ),
      },
    ],
  },
  {
    phaseNum: 7,
    name: 'Business Consulting & Strategic Decision-Making',
    tone: 'emerald',
    modules: [
      {
        num: '09',
        title: 'Business Consulting & AI Strategy',
        subtitle: 'Client Requirements • KPI Frameworks • Data Storytelling • Business ROI',
        icon: <ConsultingSvg />,
      },
    ],
  },
];

export const ApidaLearningRoadmap: React.FC = () => {
  return (
    <div className="alr-shell">
      <div className="alr-header">
        <span className="af-eyebrow">Data Analytics &amp; AI — Learning Flowchart</span>
        <h2 className="af-sec-title">
          9 Skill Modules Across{' '}
          <span className="af-italic af-accent-text">7 Learning Phases.</span>
        </h2>
        <p className="af-sec-lead">
          Data Management • Analytics • Visualization • AI • Deployment • Consulting — sequenced so
          you prepare data, build predictive &amp; Gen AI solutions, and deploy them in production.
        </p>
      </div>

      <div className="alr-canvas">
        <div className="alr-phases">
          {APIDA_PHASES.map((phase, pIdx) => (
            <React.Fragment key={phase.phaseNum}>
              <div className={`alr-phase-row alr-tone-${phase.tone}`}>
                <div className={`alr-phase-badge alr-badge-${phase.tone}`}>
                  <span className="alr-phase-pill">Phase {phase.phaseNum}</span>
                  <strong>{phase.name}</strong>
                </div>

                <div className="alr-arrow-h" aria-hidden="true">
                  <svg viewBox="0 0 36 16" fill="none">
                    <path
                      d="M2 8h28"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeDasharray="4 4"
                      strokeLinecap="round"
                      className="alr-dash-anim"
                    />
                    <path
                      d="M25 3l6 5-6 5"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>

                <div
                  className={`alr-phase-box alr-box-${phase.tone} ${
                    phase.modules.length === 1 ? 'is-single' : 'is-pair'
                  }`}
                >
                  {phase.modules.map((mod, mIdx) => (
                    <React.Fragment key={mod.num}>
                      <article className="alr-node">
                        <span className={`alr-node-num alr-num-${phase.tone}`}>{mod.num}</span>
                        <div className="alr-node-icon">{mod.icon}</div>
                        <div className="alr-node-copy">
                          <h3>{mod.title}</h3>
                          <p>{mod.subtitle}</p>
                        </div>
                      </article>
                      {mIdx < phase.modules.length - 1 && (
                        <div className="alr-node-arrow" aria-hidden="true">
                          <svg viewBox="0 0 32 16" fill="none">
                            <path
                              d="M2 8h24"
                              stroke="currentColor"
                              strokeWidth="2"
                              strokeDasharray="4 4"
                              strokeLinecap="round"
                              className="alr-dash-anim"
                            />
                            <path
                              d="M21 3l6 5-6 5"
                              stroke="currentColor"
                              strokeWidth="2"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />
                          </svg>
                        </div>
                      )}
                    </React.Fragment>
                  ))}
                </div>
              </div>

              {pIdx < APIDA_PHASES.length - 1 && (
                <div className={`alr-connector-v alr-tone-${phase.tone}`} aria-hidden="true">
                  <svg viewBox="0 0 24 34" fill="none" className="alr-v-svg">
                    <path
                      d="M12 2v26"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeDasharray="4 4"
                      strokeLinecap="round"
                      className="alr-dash-anim"
                    />
                    <path
                      d="M6 23l6 7 6-7"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                  {phase.milestone && (
                    <span className={`alr-milestone alr-ms-${phase.tone}`}>{phase.milestone}</span>
                  )}
                </div>
              )}
            </React.Fragment>
          ))}
        </div>

        <div className="alr-outcome-banner">
          <span className="alr-outcome-kicker">Program Outcome</span>
          <h3 className="alr-outcome-title">Industry-Ready Data Analytics &amp; AI Professional</h3>
          <p className="alr-outcome-pillars">
            Manage • Analyze • Visualize • Engineer • Predict • Automate • Deploy • Consult
          </p>
        </div>
      </div>
    </div>
  );
};

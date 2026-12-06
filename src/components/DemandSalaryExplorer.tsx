import React, { useEffect, useId, useState } from 'react';
import { createPortal } from 'react-dom';
import './DemandSalaryExplorer.css';

interface DemandSalaryExplorerProps {
  className?: string;
}

interface MarketKpi {
  label: string;
  target: number;
  decimals: number;
  suffix: string;
  note?: string;
  accent: 'navy' | 'orange';
}

const MARKET_KPIS: MarketKpi[] = [
  {
    label: 'Active AI-related job roles',
    target: 3.5,
    decimals: 1,
    suffix: ' Lakh',
    note: 'India – 2026',
    accent: 'navy',
  },
  {
    label: 'AI deployment engineering talent gap',
    target: 72.4,
    decimals: 1,
    suffix: '%',
    note: 'Significant skills shortage',
    accent: 'orange',
  },
  {
    label: 'Generative AI talent gap',
    target: 82.9,
    decimals: 1,
    suffix: '%',
    accent: 'orange',
  },
  {
    label: "Hiring demand for 3–5 years' experience",
    target: 49.5,
    decimals: 1,
    suffix: '%',
    accent: 'navy',
  },
];

const EXPERIENCE_SALARY_ROWS = [
  { experience: 'Fresher (0–1 year)', demand: 'High', demandLevel: 'high', salary: '₹8–15 LPA', rangeLabel: '₹8–15 L', min: 8, max: 15 },
  { experience: '1–3 years', demand: 'Very High', demandLevel: 'very-high', salary: '₹12–25 LPA', rangeLabel: '₹12–25 L', min: 12, max: 25 },
  { experience: '3–5 years', demand: 'Extremely High', demandLevel: 'extreme', salary: '₹20–40 LPA', rangeLabel: '₹20–40 L', min: 20, max: 40 },
  { experience: '5–8 years', demand: 'Very High', demandLevel: 'very-high', salary: '₹30–60 LPA', rangeLabel: '₹30–60 L', min: 30, max: 60 },
  { experience: '8–12 years', demand: 'High', demandLevel: 'high', salary: '₹45–90 LPA', rangeLabel: '₹45–90 L', min: 45, max: 90 },
  { experience: '12–15 years', demand: 'High – Specialist', demandLevel: 'specialist', salary: '₹60 LPA–1.2 Cr', rangeLabel: '₹60–120 L', min: 60, max: 120 },
  { experience: '15+ years', demand: 'Selective – Leadership', demandLevel: 'leadership', salary: '₹75 LPA–1.5 Cr+', rangeLabel: '₹75–150+ L', min: 75, max: 150 },
];

const SKILL_SHORTAGES = [
  { skill: 'Generative AI Deployment', percent: 82.9, display: '82.9%' },
  { skill: 'AI Deployment Engineering', percent: 72.4, display: '72.4%' },
  { skill: 'AI Governance', percent: 70, display: '70%' },
  { skill: 'MLOps', percent: 68, display: '68%' },
  { skill: 'AI Security', percent: 67, display: '67%' },
  { skill: 'Natural Language Processing', percent: 63, display: '63%' },
  { skill: 'Core Machine Learning', percent: 29, display: '29%' },
  { skill: 'Decision Intelligence', percent: 17, display: '17%' },
];

const JOB_ROLE_SALARIES = [
  { role: 'Data Analyst', mid: '₹8–16 LPA', senior: '₹18–35 LPA' },
  { role: 'Data Engineer', mid: '₹14–26 LPA', senior: '₹35–65 LPA' },
  { role: 'Data Scientist', mid: '₹18–32 LPA', senior: '₹38–65 LPA' },
  { role: 'Machine Learning Engineer', mid: '₹25–45 LPA', senior: '₹55–95 LPA' },
  { role: 'MLOps Engineer', mid: '₹22–45 LPA', senior: '₹50–90 LPA' },
  { role: 'GenAI Engineer', mid: '₹30–55 LPA', senior: '₹70 LPA–1.3 Cr' },
  { role: 'AI Deployment Engineer', mid: '₹25–45 LPA', senior: '₹45–90 LPA' },
  { role: 'Agentic AI Engineer', mid: '₹25–50 LPA', senior: '₹50 LPA–1 Cr+' },
];

const REQUIRED_SKILLS = [
  { step: '01', title: 'Data Management & Programming', detail: 'Python, SQL, statistical programming and automation' },
  { step: '02', title: 'Data Analytics & Visualization', detail: 'Power BI, Tableau, statistics and business insights' },
  { step: '03', title: 'Data Science & Machine Learning', detail: 'Predictive modelling, deep learning and model evaluation' },
  { step: '04', title: 'Data Engineering', detail: 'ETL, data pipelines, Spark and cloud platforms' },
  { step: '05', title: 'Generative AI', detail: 'LLMs, RAG, embeddings and vector databases' },
  { step: '06', title: 'Agentic AI', detail: 'AI agents, tool integration and workflow automation' },
  { step: '07', title: 'AI Deployment Engineering', detail: 'APIs, Docker, Kubernetes, MLOps, LLMOps and monitoring' },
  { step: '08', title: 'Business Consulting', detail: 'Business problem-solving, AI strategy and ROI measurement' },
];

const HIRING_INDUSTRIES = [
  'Banking, Financial Services & Insurance',
  'Global Capability Centres (GCCs)',
  'IT Services & Technology Consulting',
  'Retail & E-commerce',
  'Healthcare & Pharmaceuticals',
  'Manufacturing & Supply Chain',
  'Telecom & Digital Services',
  'AI Product Companies & Startups',
];

const OUTLOOK_CAPABILITIES = [
  { capability: 'Data Science', value: 'Predict business outcomes' },
  { capability: 'Generative & Agentic AI', value: 'Automate intelligent decisions and workflows' },
  { capability: 'AI Deployment Engineering', value: 'Deliver scalable, reliable production solutions' },
];

const AnimatedCounter: React.FC<{
  target: number;
  decimals: number;
  suffix: string;
  active: boolean;
}> = ({ target, decimals, suffix, active }) => {
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!active) {
      setValue(0);
      return;
    }

    if (typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setValue(target);
      return;
    }

    let rafId = 0;
    const duration = 900;
    const startTime = performance.now();

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      // Ease out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(target * eased);
      if (progress < 1) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        setValue(target);
      }
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [active, target]);

  return (
    <>
      {value.toFixed(decimals)}
      {suffix}
    </>
  );
};

export const DemandSalaryExplorer: React.FC<DemandSalaryExplorerProps> = ({ className = '' }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [chartsAnimated, setChartsAnimated] = useState(false);
  const panelId = useId();
  const canUsePortal = typeof document !== 'undefined';

  useEffect(() => {
    if (!isOpen) {
      setChartsAnimated(false);
      return;
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsOpen(false);
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    const rafId = window.requestAnimationFrame(() => {
      setChartsAnimated(true);
    });

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
      window.cancelAnimationFrame(rafId);
    };
  }, [isOpen]);

  const modalContent = (
    <div
      className="demand-salary-modal"
      role="presentation"
      onClick={() => setIsOpen(false)}
    >
      <div
        className="demand-salary-panel"
        id={panelId}
        role="dialog"
        aria-modal="true"
        aria-labelledby={`${panelId}-title`}
        onClick={(event) => event.stopPropagation()}
      >
        {/* Sticky Header */}
        <div className="demand-salary-header">
          <div className="demand-salary-header-text">
            <span className="demand-salary-badge">India 2026–27 Market Report</span>
            <h2 id={`${panelId}-title`}>Data Science &amp; AI Deployment Engineering</h2>
            <p>Job demand and salary by experience – India, 2026–27</p>
          </div>
          <button
            type="button"
            className="skill-package-close demand-salary-close"
            aria-label="Close Demand and Salary report"
            onClick={() => setIsOpen(false)}
          >
            X
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="demand-salary-body">
          <div className="ds-intro-banner">
            <p>
              The demand for Data Science professionals is increasingly shifting from traditional data analysis and standalone machine learning towards <strong>end-to-end AI solution development, deployment, automation and business integration</strong>. Professionals who can build, deploy, scale and monitor AI solutions have access to a wider range of career opportunities.
            </p>
          </div>

          {/* 1. Current AI job market in India */}
          <section className="ds-section">
            <h3 className="ds-section-title">
              <span className="ds-sec-num">01</span>
              Current AI Job Market in India
            </h3>
            <div className="ds-kpi-grid">
              {MARKET_KPIS.map((kpi) => (
                <article key={kpi.label} className={`ds-kpi-card accent-${kpi.accent}`}>
                  <div className="ds-kpi-label">{kpi.label}</div>
                  <div className="ds-kpi-value">
                    <AnimatedCounter
                      target={kpi.target}
                      decimals={kpi.decimals}
                      suffix={kpi.suffix}
                      active={chartsAnimated}
                    />
                  </div>
                  {kpi.note && <div className="ds-kpi-note">{kpi.note}</div>}
                </article>
              ))}
            </div>
            <p className="ds-source-note">
              Source: Quess India AI Workforce Analysis Report, June 2026.
            </p>
          </section>

          {/* 2. Demand and salary by experience */}
          <section className="ds-section">
            <h3 className="ds-section-title">
              <span className="ds-sec-num">02</span>
              Demand and Salary by Experience
            </h3>
            <p className="ds-section-desc">
              Indicative annual CTC for professionals with Data Science, Machine Learning, GenAI and AI deployment capabilities in India&apos;s major technology hubs.
            </p>
            <div className="ds-table-wrap">
              <table className="ds-table">
                <thead>
                  <tr>
                    <th>Experience</th>
                    <th>Job Demand*</th>
                    <th className="ds-col-right">Expected Salary</th>
                  </tr>
                </thead>
                <tbody>
                  {EXPERIENCE_SALARY_ROWS.map((row) => (
                    <tr key={row.experience}>
                      <td className="ds-td-strong">{row.experience}</td>
                      <td>
                        <span className={`ds-demand-pill level-${row.demandLevel}`}>
                          {row.demand}
                        </span>
                      </td>
                      <td className="ds-col-right ds-td-salary">{row.salary}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="ds-source-note">
              *Demand ratings are qualitative assessments. Salary bands are indicative estimates synthesized from Naukri, Instahyre and other 2026 salary reports, not guaranteed packages or nationwide averages.
            </p>
          </section>

          {/* 3. Salary growth by experience */}
          <section className="ds-section">
            <h3 className="ds-section-title">
              <span className="ds-sec-num">03</span>
              Salary Growth by Experience
            </h3>
            <p className="ds-section-desc">Indicative annual CTC range in ₹ lakh</p>
            <div className="ds-chart-card">
              <div className="ds-range-list">
                {EXPERIENCE_SALARY_ROWS.map((row, idx) => {
                  const minPct = (row.min / 150) * 100;
                  const extraPct = ((row.max - row.min) / 150) * 100;
                  return (
                    <div key={row.experience} className="ds-range-row">
                      <div className="ds-range-meta">
                        <span className="ds-range-exp">{row.experience.replace('Fresher (', '').replace(')', '')}</span>
                        <span className="ds-range-val">{row.rangeLabel}</span>
                      </div>
                      <div className="ds-range-track">
                        <div
                          className="ds-range-bar-min"
                          style={{
                            width: chartsAnimated ? `${minPct}%` : '0%',
                            transitionDelay: `${idx * 65}ms`,
                          }}
                        />
                        <div
                          className="ds-range-bar-extra"
                          style={{
                            width: chartsAnimated ? `${extraPct}%` : '0%',
                            transitionDelay: `${idx * 65 + 90}ms`,
                          }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
              <div className="ds-chart-legend">
                <span className="ds-legend-item">
                  <span className="ds-legend-dot dot-min" />
                  Lower estimate
                </span>
                <span className="ds-legend-item">
                  <span className="ds-legend-dot dot-extra" />
                  Additional earning potential
                </span>
              </div>
            </div>
          </section>

          {/* 4. Demand by AI skill set */}
          <section className="ds-section">
            <h3 className="ds-section-title">
              <span className="ds-sec-num">04</span>
              Demand by AI Skill Set
            </h3>
            <p className="ds-section-desc">Reported talent shortage in India – 2026</p>
            <div className="ds-chart-card">
              <div className="ds-skill-bars">
                {SKILL_SHORTAGES.map((item, idx) => (
                  <div key={item.skill} className="ds-skill-bar-row">
                    <div className="ds-skill-bar-head">
                      <span className="ds-skill-bar-name">{item.skill}</span>
                      <span className="ds-skill-bar-pct">{item.display}</span>
                    </div>
                    <div className="ds-skill-bar-track">
                      <div
                        className={`ds-skill-bar-fill ${item.percent >= 60 ? 'is-high' : 'is-moderate'}`}
                        style={{
                          width: chartsAnimated ? `${item.percent}%` : '0%',
                          transitionDelay: `${idx * 55}ms`,
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <p className="ds-source-note">
              Source: Quess India AI Workforce Analysis Report. Talent shortage is not the percentage of available jobs.
            </p>
          </section>

          {/* 5. Job roles and salary opportunities */}
          <section className="ds-section">
            <h3 className="ds-section-title">
              <span className="ds-sec-num">05</span>
              Job Roles and Salary Opportunities
            </h3>
            <div className="ds-table-wrap">
              <table className="ds-table">
                <thead>
                  <tr>
                    <th>Job Role</th>
                    <th className="ds-col-right">3–5 Years</th>
                    <th className="ds-col-right">7+ Years</th>
                  </tr>
                </thead>
                <tbody>
                  {JOB_ROLE_SALARIES.map((item) => (
                    <tr key={item.role}>
                      <td className="ds-td-strong">{item.role}</td>
                      <td className="ds-col-right ds-td-mid">{item.mid}</td>
                      <td className="ds-col-right ds-td-salary">{item.senior}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="ds-source-note">
              Salary benchmarks are based on published hiring reports, with estimates for emerging deployment and agentic AI roles. Higher packages are more common in leading product companies and GCCs.
            </p>
          </section>

          {/* 6. Skills required to capture these opportunities */}
          <section className="ds-section">
            <h3 className="ds-section-title">
              <span className="ds-sec-num">06</span>
              Skills Required to Capture These Opportunities
            </h3>
            <div className="ds-skills-grid">
              {REQUIRED_SKILLS.map((item) => (
                <div key={item.step} className="ds-skill-card">
                  <span className="ds-skill-step">{item.step}</span>
                  <div>
                    <h4>{item.title}</h4>
                    <p>{item.detail}</p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* 7. Industries with strong AI career opportunities */}
          <section className="ds-section">
            <h3 className="ds-section-title">
              <span className="ds-sec-num">07</span>
              Industries with Strong AI Career Opportunities
            </h3>
            <div className="ds-industries-grid">
              {HIRING_INDUSTRIES.map((industry) => (
                <div key={industry} className="ds-industry-chip">
                  <span className="ds-industry-dot" aria-hidden="true" />
                  <span>{industry}</span>
                </div>
              ))}
            </div>
          </section>

          {/* 8. Career outlook for 2027–2030 */}
          <section className="ds-section">
            <h3 className="ds-section-title">
              <span className="ds-sec-num">08</span>
              Career Outlook for 2027–2030
            </h3>
            <p className="ds-section-desc">
              The strongest career positioning is likely to come from combining three capabilities:
            </p>
            <div className="ds-outlook-grid">
              {OUTLOOK_CAPABILITIES.map((item) => (
                <div key={item.capability} className="ds-outlook-card">
                  <span className="ds-outlook-cap">{item.capability}</span>
                  <p className="ds-outlook-val">{item.value}</p>
                </div>
              ))}
            </div>
            <div className="ds-closing-callout">
              The future of Data Science is not just building models. It is building, deploying and managing intelligent AI solutions that deliver measurable business outcomes.
            </div>
          </section>

          {/* Disclaimer */}
          <div className="ds-disclaimer-box" role="note">
            <strong>Indicative Estimate Notice:</strong> All salary figures and ranges shown are indicative annual CTC estimates synthesized from 2026 industry salary reports and are not guaranteed packages or nationwide averages. Actual offers vary by company, location, role, experience, and interview performance.
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className={`demand-salary-explorer ${className}`}>
      <div className="demand-salary-cta-wrap">
        <button
          type="button"
          className="demand-salary-trigger"
          aria-haspopup="dialog"
          aria-expanded={isOpen}
          aria-controls={panelId}
          onClick={() => setIsOpen(true)}
        >
          Demand &amp; Salary
        </button>
      </div>

      {isOpen && canUsePortal && createPortal(modalContent, document.body)}
    </div>
  );
};

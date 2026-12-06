import React, { useRef, useState } from 'react';
import { useGlowCard } from '../hooks/useGlowCard';
import { getPathFromPage } from '../utils/routes';
import './ProgramsSection.css';

interface LearningArea {
  number: string;
  title: string;
  description: string;
}

interface Program {
  id: 'apids' | 'apida' | 'fde';
  title: string;
  posterImage: string;
  theme: 'blue' | 'purple' | 'indigo';
  overview: string;
  learningAreas: LearningArea[];
  whoCanJoin: string;
}

interface ProgramsSectionProps {
  onViewDetails?: (courseId: string) => void;
}

const PROGRAMS: Program[] = [
  {
    id: 'apids',
    title: 'Advanced Program in Industrial Data Science with AI Deployment Engineering (APIDS)',
    posterImage: '/course-posters/apids-poster.jpg',
    theme: 'blue',
    overview:
      'Transform your career with DV Analytics’ Advanced Program in Industrial Data Science with AI Deployment Engineering. Master data analytics, machine learning, Generative AI, Agentic AI, data engineering, and enterprise AI deployment through industry-oriented training, real-world projects, expert mentorship, and dedicated placement assistance to build future-ready skills for global career opportunities.',
    learningAreas: [
      {
        number: '1',
        title: 'Data Management, Analytics & Visualisation',
        description:
          'Master Excel AI, SQL, SAS, Python, Power BI and Tableau for data management, statistical analysis, automation and interactive dashboard development.',
      },
      {
        number: '2',
        title: 'Data Science & Machine Learning',
        description:
          'Build predictive models, forecasting solutions and deep learning applications using Python, Scikit-learn, TensorFlow and PyTorch.',
      },
      {
        number: '3',
        title: 'Generative AI & Agentic AI',
        description:
          'Develop intelligent applications, RAG solutions, autonomous AI agents and automated business workflows using OpenAI, Gemini, LangChain, LangGraph and CrewAI.',
      },
      {
        number: '4',
        title: 'Data Engineering & AI Deployment Engineering',
        description:
          'Build scalable data pipelines and deploy enterprise AI solutions using PySpark, Databricks, Airflow, FastAPI, Docker, Kubernetes, MLOps, LLMOps, AWS and Azure.',
      },
      {
        number: '5',
        title: 'Industrial Projects & Business Consulting',
        description:
          'Solve real-world business problems across Banking, Insurance, Retail, Healthcare, Telecom and Manufacturing through end-to-end AI implementation and strategic decision-making.',
      },
    ],
    whoCanJoin:
      'Graduates, postgraduates, freshers, working professionals, software engineers, analysts, managers, and aspiring Data Science and AI professionals.',
  },
  {
    id: 'apida',
    title: 'Advanced Program in Data Analytics with Gen AI & Agentic AI (APIDA)',
    posterImage: '/course-posters/apida-poster.jpg',
    theme: 'purple',
    overview:
      'DV Analytics’ Advanced Program in Data Analytics with Gen AI & Agentic AI empowers learners to transform data into actionable business intelligence. Master advanced analytics, statistical programming, data visualisation, machine learning, Generative AI, and Agentic AI through industry projects, expert mentorship, and intelligent automation to accelerate career growth across industries.',
    learningAreas: [
      {
        number: '1',
        title: 'Data Management & Analytics',
        description:
          'Master Excel AI, SQL and SAS for data extraction, cleaning, transformation, statistical analysis, database programming and intelligent automation.',
      },
      {
        number: '2',
        title: 'Business Intelligence & Data Visualisation',
        description:
          'Develop interactive dashboards, automated reports, KPI monitoring and advanced business intelligence solutions using Power BI, Tableau, DAX and Power Query.',
      },
      {
        number: '3',
        title: 'Python Programming & Machine Learning',
        description:
          'Perform exploratory data analysis, statistical modelling, predictive analytics, customer segmentation and forecasting using Python, Pandas, NumPy and Scikit-learn.',
      },
      {
        number: '4',
        title: 'Generative AI & Agentic AI',
        description:
          'Build AI-powered analytics solutions, conversational dashboards, intelligent reporting systems and autonomous business workflows using OpenAI, Gemini, LangChain, LangGraph and n8n.',
      },
      {
        number: '5',
        title: 'Data Engineering, Deployment & Business Consulting',
        description:
          'Develop automated data pipelines, deploy analytical applications using PySpark, Databricks, Streamlit and FastAPI, and solve real-world business problems through industrial projects.',
      },
    ],
    whoCanJoin:
      'Graduates, postgraduates, freshers, working professionals, software engineers, analysts, managers, and aspiring Data Science and AI professionals.',
  },
  {
    id: 'fde',
    title: 'AI Forward Deployment Engineering Program (AI FDE)',
    posterImage: '/course-posters/fde-poster.jpg',
    theme: 'indigo',
    overview:
      'DV Analytics’ AI Forward Deployment Engineering Program empowers professionals to design, develop, integrate, and deploy enterprise AI solutions. Master Generative AI, Agentic AI, Large Language Models, Data Engineering, and Cloud Deployment through practical industry projects, expert mentorship, and business consulting, developing future-ready skills to drive intelligent automation and enterprise AI transformation.',
    learningAreas: [
      {
        number: '1',
        title: 'Python, SQL Programming & Data Engineering',
        description:
          'Master Python, SQL, Pandas, PySpark, Databricks and Airflow for data processing, automation, ETL and scalable data pipeline development.',
      },
      {
        number: '2',
        title: 'Machine Learning & Generative AI',
        description:
          'Build intelligent solutions using Scikit-learn, PyTorch, Hugging Face, OpenAI, Gemini and Claude, covering LLMs, prompt engineering, fine-tuning, vector databases and RAG applications.',
      },
      {
        number: '3',
        title: 'Agentic AI & Intelligent Automation',
        description:
          'Develop autonomous AI agents, multi-agent systems and enterprise workflow automation using LangChain, LangGraph, CrewAI, AutoGen, MCP and n8n.',
      },
      {
        number: '4',
        title: 'AI Application Development & Deployment Engineering',
        description:
          'Build, integrate, deploy and monitor scalable AI applications using FastAPI, Streamlit, GitHub, Docker, Kubernetes, MLflow, MLOps, LLMOps, AWS, Azure and GCP.',
      },
      {
        number: '5',
        title: 'Enterprise AI Implementation & Business Consulting',
        description:
          'Understand client requirements, design AI architectures, integrate enterprise systems, implement industry-specific AI solutions, ensure AI governance and deliver measurable business outcomes.',
      },
    ],
    whoCanJoin:
      'Graduates, postgraduates, freshers, working professionals, software engineers, analysts, managers, and aspiring Data Science and AI professionals.',
  },
];

export const ProgramsSection: React.FC<ProgramsSectionProps> = ({ onViewDetails }) => {
  const sliderRef = useRef<HTMLDivElement>(null);

  const slide = (direction: 'left' | 'right') => {
    if (sliderRef.current) {
      const container = sliderRef.current;
      const clientWidth = container.clientWidth;
      const scrollAmount = direction === 'left' ? -clientWidth : clientWidth;
      container.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    }
  };

  return (
    <section className="programs-section" id="courses">
      <div className="programs-section-header reveal-on-scroll">
        <div className="section-title-wrapper">
          <h2 className="section-title-divider">Explore Our Industry-Oriented Data Science and AI Courses</h2>
        </div>
      </div>

      <div className="slider-outer-wrapper">
        <button className="side-slider-arrow prev" onClick={() => slide('left')} aria-label="Previous programs">
          <svg viewBox="0 0 24 24">
            <path d="M15 19l-7-7 7-7" stroke="currentColor" strokeWidth="2.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>

        <div className="slider-container">
          <div className="slider-track program-cards-redesigned-track" ref={sliderRef}>
            {PROGRAMS.map((program, idx) => (
              <ProgramCard
                key={program.id}
                program={program}
                onViewDetails={onViewDetails}
                index={idx}
              />
            ))}
          </div>
        </div>

        <button className="side-slider-arrow next" onClick={() => slide('right')} aria-label="Next programs">
          <svg viewBox="0 0 24 24">
            <path d="M9 5l7 7-7 7" stroke="currentColor" strokeWidth="2.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
      </div>
    </section>
  );
};

interface ProgramCardProps {
  program: Program;
  onViewDetails?: (courseId: string) => void;
  index: number;
}

const ProgramCard: React.FC<ProgramCardProps> = ({ program, onViewDetails, index }) => {
  const cardRef = useGlowCard();
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const glowColors = {
    blue: 'rgba(2, 132, 199, 0.12)',
    purple: 'rgba(124, 58, 237, 0.12)',
    indigo: 'rgba(79, 70, 229, 0.12)',
  };

  const toggleArea = (idx: number) => {
    setOpenIndex((current) => (current === idx ? null : idx));
  };

  return (
    <div
      className="program-card-wrapper program-card-wrapper-v2"
      style={{ transitionDelay: `${0.05 * (index + 1)}s` }}
    >
      <div
        ref={cardRef}
        className={`program-card program-card-v2 glow-card ${program.theme}`}
        style={{ '--glow-color': glowColors[program.theme] } as React.CSSProperties}
      >
        {/* Square Course Poster Artwork at Top */}
        <div className="program-card-poster-frame">
          <img
            src={program.posterImage}
            alt={program.title}
            className="program-card-poster-img"
            loading="lazy"
          />
        </div>

        {/* Structured Course Details Below Poster */}
        <div className="program-card-body-v2">
          <h3 className="program-card-full-title">{program.title}</h3>
          <p className="program-card-overview">{program.overview}</p>

          <div className="program-learning-areas" role="region" aria-label={`${program.title} key learning areas`}>
            {program.learningAreas.map((area, idx) => {
              const isExpanded = openIndex === idx;
              return (
                <div
                  key={area.number}
                  className={`program-area-item ${isExpanded ? 'is-expanded' : ''}`}
                >
                  <button
                    type="button"
                    className="program-area-trigger"
                    aria-expanded={isExpanded}
                    onClick={() => toggleArea(idx)}
                  >
                    <span className="program-area-num">{area.number}.</span>
                    <span className="program-area-title">{area.title}</span>
                    <svg
                      className="program-area-chevron"
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.4"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <polyline points="6 9 12 15 18 9" />
                    </svg>
                  </button>
                  {isExpanded && (
                    <div className="program-area-desc">
                      <p>{area.description}</p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <div className="program-who-can-join">
            <h4>Who Can Join?</h4>
            <p>{program.whoCanJoin}</p>
          </div>
        </div>

        <a
          className="view-details-btn program-explore-more-btn"
          href={getPathFromPage(`course-${program.id}`)}
          onClick={(event) => {
            event.preventDefault();
            onViewDetails?.(program.id);
          }}
        >
          Explore More
        </a>
      </div>
    </div>
  );
};

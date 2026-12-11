import { DottedArrowDown } from '../DottedArrowDown';
import '../HomeLearningRoadmap.css';
import { fdeLanding } from '../../data/fdeLanding';
import { apidaPhases } from '../../data/apidaPhases';
import { getCourseRoadmapDetails } from '../../data/courseRoadmapDetails';
import React, { useEffect, useId, useRef, useState } from 'react';
import { RoadmapNodeIcon, type RoadmapGlyphType } from './RoadmapNodeIcons';
import './CourseRoadmapFlowchart.css';

export type CourseRoadmapKey = 'apida' | 'apids' | 'fde';

interface CubePalette {
  accent: string;
  top: string;
  left: string;
  right: string;
}

const PALETTES: Record<string, CubePalette> = {
  blue: { accent: '#2a52c4', top: '#4a74ea', left: '#2f55c8', right: '#1f3b99' },
  violet: { accent: '#7c3aed', top: '#9a6bf0', left: '#7a49d6', right: '#5b32a8' },
  teal: { accent: '#0f766e', top: '#34a893', left: '#1f8574', right: '#13604f' },
  emerald: { accent: '#047857', top: '#2cb68a', left: '#16926c', right: '#0d6b4e' },
  orange: { accent: '#c2410c', top: '#f0883a', left: '#cc6a1f', right: '#9a4d12' },
  rose: { accent: '#be123c', top: '#f05a7e', left: '#cf345a', right: '#9b1c3b' },
  indigo: { accent: '#1d4ed8', top: '#4e7ef5', left: '#2b5cd6', right: '#1e3fa1' },
  gold: { accent: '#d97706', top: '#f5b942', left: '#e09a1a', right: '#b07410' },
};

type GlyphType = RoadmapGlyphType;

interface PhaseBox {
  x: number;
  y: number;
  width: number;
  height: number;
  color: string;
  label: string;
  labelX: number;
  labelY: number;
  labelAnchor?: 'start' | 'end' | 'middle';
}

interface RoadmapNode {
  index: number;
  badge?: string;
  x: number;
  y: number; // cube top-center y (e.g. 156, 556, 956)
  palette: keyof typeof PALETTES;
  glyph: GlyphType;
  titleLines: string[];
  subtitle: string;
  phaseLabel?: string;
  fullTitle?: string;
  description?: string;
}

interface ConnectorSegment {
  d: string;
  color: string;
  label?: string;
  labelX?: number;
  labelY?: number;
  labelAnchor?: 'start' | 'end' | 'middle';
}

interface CalloutCard {
  x: number;
  y: number;
  width: number;
  height: number;
  lines: string[];
}

interface CourseRoadmapConfig {
  idPrefix: string;
  eyebrow: string;
  heading: string;
  subheading: string;
  ariaLabel: string;
  viewBoxWidth: number;
  viewBoxHeight: number;
  staggerSeconds: number;
  orbDurationSeconds: number;
  routePath: string;
  phases: PhaseBox[];
  connectors: ConnectorSegment[];
  nodes: RoadmapNode[];
  callouts: CalloutCard[];
  detailHeading: string;
}

// ============================================================================
// COURSE CONFIG 1: APIDS — Data Science & AI Deployment Program (14 Modules)
// Exact 1:1 layout match with reference HTML
// ============================================================================
const APIDS_CONFIG: CourseRoadmapConfig = {
  idPrefix: 'apids-rm',
  eyebrow: 'END-TO-END LEARNING ROADMAP',
  heading: 'Data Science & AI Deployment Program',
  subheading: 'From Data Foundations to Enterprise AI Deployment & Business Consulting — 14 Skill Modules across 5 Learning Phases.',
  ariaLabel: 'Roadmap flow of the 14 Data Science and AI Deployment modules in five phases',
  viewBoxWidth: 1500,
  viewBoxHeight: 1370,
  staggerSeconds: 0.18,
  orbDurationSeconds: 32,
  routePath:
    'M190 164L262 166L398 166L470 164L542 166L678 166L750 164L822 166L958 166L1030 164L1102 166L1238 166L1310 164L1310 310L1310 518L1310 564L1238 566L1102 566L1030 564L958 566L822 566L750 564L678 566L542 566L470 564L398 566L262 566L190 564L190 710L190 918L190 964L262 966L398 966L470 964L542 966L678 966L750 964L822 966L958 966L1030 964L1102 966L1238 966L1310 964',
  phases: [
    { x: 80, y: 60, width: 1340, height: 300, color: '#2a52c4', label: 'PHASE 1 · Data Foundations & Analytics', labelX: 110, labelY: 344, labelAnchor: 'start' },
    { x: 80, y: 460, width: 1340, height: 300, color: '#7c3aed', label: 'PHASE 2 · Machine Learning & Artificial Intelligence', labelX: 1394, labelY: 744, labelAnchor: 'end' },
    { x: 80, y: 860, width: 800, height: 300, color: '#0f766e', label: 'PHASE 3 · Deployment & Data Engineering', labelX: 854, labelY: 1144, labelAnchor: 'end' },
    { x: 900, y: 860, width: 260, height: 300, color: '#c2410c', label: 'PHASE 4 · Consulting', labelX: 1134, labelY: 1144, labelAnchor: 'end' },
  ],
  connectors: [
    { d: 'M262 166L398 166', color: '#2a52c4' },
    { d: 'M542 166L678 166', color: '#2a52c4' },
    { d: 'M822 166L958 166', color: '#2a52c4' },
    { d: 'M1102 166L1238 166', color: '#2a52c4' },
    { d: 'M1310 310L1310 518', color: '#2a52c4', label: 'foundations done', labelX: 1326, labelY: 420, labelAnchor: 'start' },
    { d: 'M1238 566L1102 566', color: '#7c3aed' },
    { d: 'M958 566L822 566', color: '#7c3aed' },
    { d: 'M678 566L542 566', color: '#7c3aed' },
    { d: 'M398 566L262 566', color: '#7c3aed' },
    { d: 'M190 710L190 918', color: '#7c3aed', label: 'models ready', labelX: 206, labelY: 820, labelAnchor: 'start' },
    { d: 'M262 966L398 966', color: '#0f766e' },
    { d: 'M542 966L678 966', color: '#0f766e' },
    { d: 'M822 966L958 966', color: '#0f766e', label: 'in production', labelX: 890, labelY: 952, labelAnchor: 'middle' },
    { d: 'M1102 966L1238 966', color: '#c2410c', label: 'ready for work', labelX: 1170, labelY: 952, labelAnchor: 'middle' },
  ],
  nodes: [
    { index: 1, badge: '01', x: 190, y: 156, palette: 'blue', glyph: 'excel', titleLines: ['Excel + AI'], subtitle: 'data + AI automation', phaseLabel: 'Phase 1 · Data Foundations & Analytics', fullTitle: 'Excel + AI', description: 'Data management, analysis, visualization, statistical analysis and AI-powered automation.' },
    { index: 2, badge: '02', x: 470, y: 156, palette: 'blue', glyph: 'sql', titleLines: ['SQL'], subtitle: 'query + transform', phaseLabel: 'Phase 1 · Data Foundations & Analytics', fullTitle: 'SQL Programming', description: 'Database management, data extraction, transformation, analysis and reporting.' },
    { index: 3, badge: '03', x: 750, y: 156, palette: 'blue', glyph: 'bi', titleLines: ['Power BI'], subtitle: 'dashboards + BI', phaseLabel: 'Phase 1 · Data Foundations & Analytics', fullTitle: 'Power BI', description: 'Advanced data visualization, data modelling, interactive dashboards and business intelligence.' },
    { index: 4, badge: '04', x: 1030, y: 156, palette: 'blue', glyph: 'sas', titleLines: ['SAS'], subtitle: 'stats + automation', phaseLabel: 'Phase 1 · Data Foundations & Analytics', fullTitle: 'SAS Programming', description: 'Base to advanced data management, statistical programming and process automation.' },
    { index: 5, badge: '05', x: 1310, y: 156, palette: 'blue', glyph: 'python', titleLines: ['Python'], subtitle: 'EDA + DSA', phaseLabel: 'Phase 1 · Data Foundations & Analytics', fullTitle: 'Python Programming', description: 'Data management, exploratory data analysis, statistical analysis, data structures and algorithms (DSA).' },
    { index: 6, badge: '06', x: 1310, y: 556, palette: 'violet', glyph: 'ml', titleLines: ['Machine Learning'], subtitle: 'predict + forecast', phaseLabel: 'Phase 2 · Machine Learning & Artificial Intelligence', fullTitle: 'Python — Machine Learning (ML)', description: 'Build predictive models, forecast business outcomes, identify risks and recommend strategic actions.' },
    { index: 7, badge: '07', x: 1030, y: 556, palette: 'violet', glyph: 'dl', titleLines: ['Deep Learning'], subtitle: 'neural networks', phaseLabel: 'Phase 2 · Machine Learning & Artificial Intelligence', fullTitle: 'Python — Deep Learning (DL)', description: 'Build neural networks for complex pattern recognition, image processing and advanced predictions.' },
    { index: 8, badge: '08', x: 750, y: 556, palette: 'violet', glyph: 'nlp', titleLines: ['NLP'], subtitle: 'text + sentiment', phaseLabel: 'Phase 2 · Machine Learning & Artificial Intelligence', fullTitle: 'Natural Language Processing (NLP)', description: 'Process unstructured text, perform sentiment analysis, extract information and understand human language.' },
    { index: 9, badge: '09', x: 470, y: 556, palette: 'violet', glyph: 'llm', titleLines: ['LLM'], subtitle: 'GenAI, RAG, fine-tuning', phaseLabel: 'Phase 2 · Machine Learning & Artificial Intelligence', fullTitle: 'Large Language Models (LLM)', description: 'Develop Generative AI applications using prompt engineering, embeddings, RAG and model fine-tuning.' },
    { index: 10, badge: '10', x: 190, y: 556, palette: 'violet', glyph: 'agent', titleLines: ['Agentic AI'], subtitle: 'agents + workflows', phaseLabel: 'Phase 2 · Machine Learning & Artificial Intelligence', fullTitle: 'Agentic AI', description: 'Build intelligent AI agents capable of reasoning, planning, using tools and executing multi-step business workflows.' },
    { index: 11, badge: '11', x: 190, y: 956, palette: 'teal', glyph: 'mlops', titleLines: ['MLOps'], subtitle: 'deploy + monitor models', phaseLabel: 'Phase 3 · Deployment & Data Engineering', fullTitle: 'MLOps — Machine Learning Operations', description: 'Deploy, version, monitor, maintain and automate machine learning models in production environments.' },
    { index: 12, badge: '12', x: 470, y: 956, palette: 'teal', glyph: 'llmops', titleLines: ['LLMOps'], subtitle: 'deploy + secure LLM apps', phaseLabel: 'Phase 3 · Deployment & Data Engineering', fullTitle: 'LLMOps — Large Language Model Operations', description: 'Deploy, evaluate, monitor, secure and optimize enterprise Generative AI and LLM applications.' },
    { index: 13, badge: '13', x: 750, y: 956, palette: 'teal', glyph: 'dataeng', titleLines: ['Data Engineering', '& AI'], subtitle: 'pipelines + cloud', phaseLabel: 'Phase 3 · Deployment & Data Engineering', fullTitle: 'Data Engineering & AI', description: 'Build scalable data pipelines, ETL/ELT workflows, cloud data platforms, AI-ready infrastructure and automated data processing systems.' },
    { index: 14, badge: '14', x: 1030, y: 956, palette: 'orange', glyph: 'consult', titleLines: ['Business Consulting', '& AI Strategy'], subtitle: 'ROI + strategy', phaseLabel: 'Phase 4 · Consulting & Industry Impact', fullTitle: 'Business Consulting & AI Strategy', description: 'Understand business problems, gather client requirements, design data-driven solutions, evaluate ROI, present strategic recommendations and drive enterprise AI transformation.' },
    { index: 15, x: 1310, y: 956, palette: 'gold', glyph: 'star', titleLines: ['Industry-Ready', 'Professional'], subtitle: 'Manage to Consult' },
  ],
  callouts: [
    { x: 70, y: 1225, width: 440, height: 108, lines: ['14 structured skill modules organized', 'across four progressive enterprise', 'learning phases.'] },
    { x: 520, y: 1225, width: 440, height: 108, lines: ['From Raw Data to Business Intelligence.', 'From Predictive Models to Autonomous AI.', 'From Learning to Enterprise Deployment.'] },
    { x: 970, y: 1225, width: 440, height: 108, lines: ['End result: an industry-ready Data', 'Science & AI professional who can manage,', 'analyze, predict, engineer, deploy & consult.'] },
  ],
  detailHeading: 'The 14 Skill Modules in Detail',
};

// ============================================================================
// COURSE CONFIG 2: APIDA — Data Analytics & AI Program (9 Modules, 4 Phases)
// Clean 2 rows × 5 columns serpentine layout
// ============================================================================
const APIDA_CONFIG: CourseRoadmapConfig = {
  idPrefix: 'apida-rm',
  eyebrow: 'END-TO-END LEARNING ROADMAP',
  heading: 'Data Analytics & AI Program (DA-AI)',
  subheading: 'From Data Management & Business Intelligence to Predictive Analytics, AI Deployment and Business Consulting — 9 Skill Modules across 4 Learning Phases.',
  ariaLabel: 'Roadmap flow of the 9 Data Analytics and AI modules across 4 learning phases',
  viewBoxWidth: 1500,
  viewBoxHeight: 970,
  staggerSeconds: 0.18,
  orbDurationSeconds: 22,
  routePath:
    'M190 164L262 166L398 166L470 164L542 166L678 166L750 164L822 166L958 166L1030 164L1102 166L1238 166L1310 164L1310 310L1310 518L1310 564L1238 566L1102 566L1030 564L958 566L822 566L750 564L678 566L542 566L470 564L398 566L262 566L190 564',
  phases: [
    { x: 55, y: 65, width: 540 },
    { x: 620, y: 65, width: 825 },
    { x: 620, y: 465, width: 825 },
    { x: 335, y: 465, width: 265 },
  ].map((box, index) => ({
    ...box,
    height: 290,
    color: apidaPhases[index].color,
    label: apidaPhases[index].title,
    labelX: box.x + 18,
    labelY: box.y,
  })),
  connectors: [
    { d: 'M262 166L398 166', color: '#2a52c4' },
    { d: 'M542 166L678 166', color: '#2a52c4' },
    { d: 'M822 166L958 166', color: '#0f766e' },
    { d: 'M1102 166L1238 166', color: '#047857' },
    { d: 'M1310 310L1310 518', color: '#047857', label: 'analytics ready', labelX: 1326, labelY: 405, labelAnchor: 'start' },
    { d: 'M1238 566L1102 566', color: '#c2410c' },
    { d: 'M958 566L822 566', color: '#7c3aed', label: 'models built', labelX: 890, labelY: 552, labelAnchor: 'middle' },
    { d: 'M678 566L542 566', color: '#be123c' },
    { d: 'M398 566L262 566', color: '#1d4ed8', label: 'ready for work', labelX: 330, labelY: 552, labelAnchor: 'middle' },
  ],
  nodes: [
    { index: 1, badge: '01', x: 190, y: 156, palette: 'blue', glyph: 'excel', titleLines: ['Excel + AI'], subtitle: 'cleaning + AI automation', phaseLabel: apidaPhases[0].title, fullTitle: 'Excel + AI', description: 'Foundation in data management, data cleaning, data analysis, visualization, statistical analysis, business reporting and AI-powered automation.' },
    { index: 2, badge: '02', x: 470, y: 156, palette: 'blue', glyph: 'sql', titleLines: ['SQL'], subtitle: 'database programming', phaseLabel: apidaPhases[0].title, fullTitle: 'SQL — Database Programming', description: 'Database management, data access, extraction, transformation, data modelling, analytical programming, query optimization and business reporting.' },
    { index: 3, badge: '03', x: 750, y: 156, palette: 'teal', glyph: 'bi', titleLines: ['Power BI /', 'Tableau'], subtitle: 'KPI dashboards + BI', phaseLabel: apidaPhases[1].title, fullTitle: 'Power BI / Tableau', description: 'Advanced data visualization, data modelling, calculated measures, interactive dashboard development, KPI monitoring and business intelligence reporting.' },
    { index: 4, badge: '04', x: 1030, y: 156, palette: 'emerald', glyph: 'sas', titleLines: ['SAS'], subtitle: 'Base & Advanced', phaseLabel: apidaPhases[1].title, fullTitle: 'SAS — Base & Advanced Programming', description: 'Base to advanced data management, statistical programming, data transformation, analytical reporting and business process automation using SAS macros.' },
    { index: 5, badge: '05', x: 1310, y: 156, palette: 'emerald', glyph: 'python', titleLines: ['Python'], subtitle: 'EDA + statistics', phaseLabel: apidaPhases[1].title, fullTitle: 'Python — Data Analytics & Statistical Programming', description: 'Database connectivity, data management, exploratory data analysis, statistical analysis, data visualization, user-defined functions and analytical process automation.' },
    { index: 6, badge: '06', x: 1310, y: 556, palette: 'orange', glyph: 'dataeng', titleLines: ['Data Engineering', '& AI'], subtitle: 'ETL/ELT pipelines', phaseLabel: apidaPhases[2].title, fullTitle: 'Data Engineering & AI', description: 'Build automated data pipelines, ETL/ELT processes, integrate multiple data sources, optimize data processing and develop AI-ready datasets for enterprise analytics.' },
    { index: 7, badge: '07', x: 1030, y: 556, palette: 'violet', glyph: 'ml', titleLines: ['Python — ML', '& AI'], subtitle: 'predict + segment', phaseLabel: apidaPhases[2].title, fullTitle: 'Python — Machine Learning & AI', description: 'Build, validate and optimize machine learning models to predict business outcomes, forecast trends, segment customers, identify risks and recommend strategic business actions.' },
    { index: 8, badge: '08', x: 750, y: 556, palette: 'rose', glyph: 'mlops', titleLines: ['MLOps'], subtitle: 'APIs + cloud deploy', phaseLabel: apidaPhases[2].title, fullTitle: 'MLOps — Machine Learning Operations', description: 'Deploy predictive models using APIs and cloud platforms, automate model execution, track model versions, monitor performance and implement continuous model improvement.' },
    { index: 9, badge: '09', x: 470, y: 556, palette: 'indigo', glyph: 'consult', titleLines: ['Business Consulting', '& AI Strategy'], subtitle: 'KPIs + ROI strategy', phaseLabel: apidaPhases[3].title, fullTitle: 'Business Consulting & AI Strategy', description: 'Understand client requirements, identify business challenges, define KPIs, translate business problems into analytical solutions, present strategic recommendations and measure business impact and ROI.' },
    { index: 10, x: 190, y: 556, palette: 'gold', glyph: 'star', titleLines: ['Industry-Ready', 'Professional'], subtitle: 'Manage to Consult' },
  ],
  callouts: [
    { x: 70, y: 825, width: 440, height: 108, lines: ['9 industry skill modules sequenced', 'across 4 progressive phases from', 'foundations to AI deployment.'] },
    { x: 520, y: 825, width: 440, height: 108, lines: ['Beyond Reporting & Visualization.', 'Driving Business Decisions with AI.', 'Manage. Analyze. Predict. Deploy.'] },
    { x: 970, y: 825, width: 440, height: 108, lines: ['End result: an industry-ready Data', 'Analytics & AI professional ready to', 'engineer pipelines, predict & consult.'] },
  ],
  detailHeading: 'The 9 Skill Modules in Detail',
};

// ============================================================================
// COURSE CONFIG 3: FDE — AI Forward Deployment Engineering (25 Modules, 6 Phases)
// Clean 5-row serpentine on 6-column grid so EVERY phase is a single clean box
// ============================================================================
const fdePhases = fdeLanding.phases.map(phase => ({
  title: phase.title,
  color: phase.color,
  modules: phase.modules.map(module => module.num),
}));

const FDE_CONFIG: CourseRoadmapConfig = {
  idPrefix: 'fde-rm',
  eyebrow: 'END-TO-END LEARNING ROADMAP',
  heading: 'AI Forward Deployment Engineering (AI-FDE)',
  subheading: 'From Data & Software Engineering to Enterprise AI Deployment and Business Consulting — 25 Skill Modules across 6 Learning Phases.',
  ariaLabel: 'Roadmap flow of the 25 AI Forward Deployment Engineering modules across 6 learning phases',
  viewBoxWidth: 1720,
  viewBoxHeight: 2170,
  staggerSeconds: 0.09,
  orbDurationSeconds: 48,
  routePath:
    'M160 164L232 166L368 166L440 164L512 166L648 166L720 164L792 166L928 166L1000 164L1072 166L1208 166L1280 164L1352 166L1488 166L1560 164L1560 310L1560 518L1560 564L1488 566L1352 566L1280 564L1208 566L1072 566L1000 564L928 566L792 566L720 564L648 566L512 566L440 564L368 566L232 566L160 564L160 710L160 918L160 964L232 966L368 966L440 964L512 966L648 966L720 964L792 966L928 966L1000 964L1072 966L1280 966L1280 1318L1280 1364L1208 1366L1072 1366L1000 1364L928 1366L792 1366L720 1364L648 1366L512 1366L440 1364L368 1366L232 1366L160 1364L160 1510L160 1718L160 1764L232 1766L368 1766L440 1764L512 1766L648 1766L720 1764L792 1766L928 1766L1000 1764L1072 1766L1208 1766L1280 1764',
  phases: [
    { x: 50, y: 60, width: 1060 },
    { x: 1150, y: 60, width: 520 },
    { x: 50, y: 460, width: 1620 },
    { x: 50, y: 860, width: 1060 },
    { x: 50, y: 1260, width: 1340 },
    { x: 50, y: 1660, width: 1080 },
  ].map((box, index) => ({
    ...box,
    height: 300,
    color: fdePhases[index].color,
    label: fdePhases[index].title,
    labelX: box.x + (index === 3 || index === 5 ? 180 : 18),
    labelY: box.y,
  })),
  connectors: [
    // Row 1: 01 -> 06
    { d: 'M232 166L368 166', color: '#2a52c4' },
    { d: 'M512 166L648 166', color: '#2a52c4' },
    { d: 'M792 166L928 166', color: '#2a52c4' },
    { d: 'M1072 166L1208 166', color: '#2a52c4' },
    { d: 'M1352 166L1488 166', color: '#0f766e' },
    { d: 'M1560 310L1560 518', color: '#0f766e', label: 'data & cloud ready', labelX: 1542, labelY: 420, labelAnchor: 'end' },
    // Row 2: 07 -> 12 (R -> L)
    { d: 'M1488 566L1352 566', color: '#047857' },
    { d: 'M1208 566L1072 566', color: '#047857' },
    { d: 'M928 566L792 566', color: '#047857' },
    { d: 'M648 566L512 566', color: '#047857' },
    { d: 'M368 566L232 566', color: '#047857' },
    { d: 'M160 710L160 918', color: '#047857', label: 'AI & agents built', labelX: 178, labelY: 820, labelAnchor: 'start' },
    // Row 3: 13 -> 16 (L -> R) + turn to Row 4 col 4 (x=1280)
    { d: 'M232 966L368 966', color: '#c2410c' },
    { d: 'M512 966L648 966', color: '#c2410c' },
    { d: 'M792 966L928 966', color: '#c2410c' },
    { d: 'M1072 966H1280V1318', color: '#c2410c', label: 'full-stack integrated', labelX: 1298, labelY: 1140, labelAnchor: 'start' },
    // Row 4: 17 -> 21 (R -> L)
    { d: 'M1208 1366L1072 1366', color: '#7c3aed' },
    { d: 'M928 1366L792 1366', color: '#7c3aed' },
    { d: 'M648 1366L512 1366', color: '#7c3aed' },
    { d: 'M368 1366L232 1366', color: '#7c3aed' },
    { d: 'M160 1510L160 1718', color: '#7c3aed', label: 'deployed & governed', labelX: 178, labelY: 1620, labelAnchor: 'start' },
    // Row 5: 22 -> 25 -> Finale (L -> R)
    { d: 'M232 1766L368 1766', color: '#be123c' },
    { d: 'M512 1766L648 1766', color: '#be123c' },
    { d: 'M792 1766L928 1766', color: '#be123c', label: 'client ready', labelX: 860, labelY: 1752, labelAnchor: 'middle' },
    { d: 'M1072 1766L1208 1766', color: '#1d4ed8', label: 'enterprise impact', labelX: 1140, labelY: 1752, labelAnchor: 'middle' },
  ],
  nodes: [
    // Phase 1
    { index: 1, badge: '01', x: 160, y: 156, palette: 'blue', glyph: 'sql', titleLines: ['SQL & Database'], subtitle: 'architecture + queries', phaseLabel: fdePhases[0].title, fullTitle: 'SQL & Database Programming', description: 'Database architecture, data access, management, transformation, analysis, query optimization and data presentation.' },
    { index: 2, badge: '02', x: 440, y: 156, palette: 'blue', glyph: 'python', titleLines: ['Python'], subtitle: 'OOP + stats + DSA', phaseLabel: fdePhases[0].title, fullTitle: 'Python Programming', description: 'Database connectivity, data manipulation, statistical analysis, object-oriented programming, data structures and algorithms (DSA).' },
    { index: 3, badge: '03', x: 720, y: 156, palette: 'blue', glyph: 'math', titleLines: ['Statistics &', 'Math'], subtitle: 'inference + linear algebra', phaseLabel: fdePhases[0].title, fullTitle: 'Statistics & Mathematical Foundations', description: 'Probability, statistical inference, hypothesis testing, linear algebra, calculus and optimization for AI model development.' },
    { index: 4, badge: '04', x: 1000, y: 156, palette: 'blue', glyph: 'git', titleLines: ['Software Eng,', 'Git & Linux'], subtitle: 'testing + collaboration', phaseLabel: fdePhases[0].title, fullTitle: 'Software Engineering, Git & Linux', description: 'Version control, GitHub, Linux commands, modular programming, debugging, testing and collaborative software development.' },
    // Phase 2
    { index: 5, badge: '05', x: 1280, y: 156, palette: 'teal', glyph: 'dataeng', titleLines: ['Data Engineering', '& AI'], subtitle: 'Spark, Airflow, Kafka', phaseLabel: fdePhases[1].title, fullTitle: 'Data Engineering & AI', description: 'Build automated ETL/ELT pipelines, data ingestion frameworks, batch and real-time processing using tools such as Spark, Airflow and Kafka.' },
    { index: 6, badge: '06', x: 1560, y: 156, palette: 'teal', glyph: 'cloud', titleLines: ['Cloud & Data', 'Platforms'], subtitle: 'AWS, Azure, GCP', phaseLabel: fdePhases[1].title, fullTitle: 'Cloud Computing & Data Platforms', description: 'Work with AWS, Azure or GCP, cloud storage, compute services, data warehouses, data lakes and scalable AI infrastructure.' },
    // Phase 3 (R -> L)
    { index: 7, badge: '07', x: 1560, y: 556, palette: 'emerald', glyph: 'ml', titleLines: ['Machine', 'Learning'], subtitle: 'supervised + risks', phaseLabel: fdePhases[2].title, fullTitle: 'Python — Machine Learning', description: 'Build supervised and unsupervised learning models to predict business outcomes, identify risks and recommend strategic actions.' },
    { index: 8, badge: '08', x: 1280, y: 556, palette: 'emerald', glyph: 'dl', titleLines: ['Deep Learning'], subtitle: 'CNNs, RNNs, Transformers', phaseLabel: fdePhases[2].title, fullTitle: 'Python — Deep Learning', description: 'Develop neural networks, CNNs, RNNs, LSTMs and transformer architectures for complex AI applications.' },
    { index: 9, badge: '09', x: 1000, y: 556, palette: 'emerald', glyph: 'nlp', titleLines: ['NLP'], subtitle: 'text + semantics', phaseLabel: fdePhases[2].title, fullTitle: 'Natural Language Processing (NLP)', description: 'Process unstructured text, perform sentiment analysis, text classification, information extraction and semantic understanding.' },
    { index: 10, badge: '10', x: 720, y: 556, palette: 'emerald', glyph: 'llm', titleLines: ['LLMs'], subtitle: 'prompts + fine-tuning', phaseLabel: fdePhases[2].title, fullTitle: 'Large Language Models (LLM)', description: 'Understand transformer-based models, tokenization, embeddings, inference, prompt engineering and model fine-tuning.' },
    { index: 11, badge: '11', x: 440, y: 556, palette: 'emerald', glyph: 'rag', titleLines: ['GenAI & RAG'], subtitle: 'vector DBs + search', phaseLabel: fdePhases[2].title, fullTitle: 'Generative AI & RAG Engineering', description: 'Build enterprise knowledge assistants using vector databases, document processing, semantic search and Retrieval-Augmented Generation.' },
    { index: 12, badge: '12', x: 160, y: 556, palette: 'emerald', glyph: 'agent', titleLines: ['Agentic AI'], subtitle: 'multi-agent + tools', phaseLabel: fdePhases[2].title, fullTitle: 'Agentic AI Engineering', description: 'Develop intelligent agents and multi-agent systems with reasoning, memory, planning, tool calling, human oversight and workflow orchestration.' },
    // Phase 4 (L -> R)
    { index: 13, badge: '13', x: 160, y: 956, palette: 'orange', glyph: 'arch', titleLines: ['System Design', '& Architecture'], subtitle: 'microservices + scale', phaseLabel: fdePhases[3].title, fullTitle: 'System Design & Solution Architecture', description: 'Design scalable, secure and reliable enterprise systems, microservices, distributed architectures, databases and AI application workflows.' },
    { index: 14, badge: '14', x: 440, y: 956, palette: 'orange', glyph: 'api', titleLines: ['Backend & API', 'Engineering'], subtitle: 'FastAPI, Flask, Django', phaseLabel: fdePhases[3].title, fullTitle: 'Backend Development & API Engineering', description: 'Develop backend services, REST APIs, authentication and business logic using FastAPI, Flask or Django.' },
    { index: 15, badge: '15', x: 720, y: 956, palette: 'orange', glyph: 'frontend', titleLines: ['Frontend &', 'UI/UX'], subtitle: 'React + Streamlit', phaseLabel: fdePhases[3].title, fullTitle: 'Frontend Development & UI/UX', description: 'Build interactive web applications, AI chat interfaces and dashboards using HTML, CSS, JavaScript, React or Streamlit.' },
    { index: 16, badge: '16', x: 1000, y: 956, palette: 'orange', glyph: 'integrate', titleLines: ['Enterprise', 'Integration'], subtitle: 'CRM, ERP, MCP', phaseLabel: fdePhases[3].title, fullTitle: 'Enterprise System Integration', description: 'Integrate AI applications with CRM, ERP, databases, third-party APIs and existing enterprise workflows using connectors, webhooks and protocols such as MCP.' },
    // Phase 5 (R -> L)
    { index: 17, badge: '17', x: 1280, y: 1356, palette: 'violet', glyph: 'devops', titleLines: ['DevOps & Cloud'], subtitle: 'Docker, K8s, CI/CD', phaseLabel: fdePhases[4].title, fullTitle: 'DevOps & Cloud Deployment', description: 'Implement Docker, Kubernetes, CI/CD pipelines, infrastructure automation, cloud deployment and application scaling.' },
    { index: 18, badge: '18', x: 1000, y: 1356, palette: 'violet', glyph: 'mlops', titleLines: ['MLOps'], subtitle: 'tracking + drift', phaseLabel: fdePhases[4].title, fullTitle: 'MLOps — Machine Learning Operations', description: 'Automate model training, experiment tracking, model versioning, deployment, performance monitoring, drift detection and retraining.' },
    { index: 19, badge: '19', x: 720, y: 1356, palette: 'violet', glyph: 'llmops', titleLines: ['LLMOps &', 'AgentOps'], subtitle: 'tracing + cost opt', phaseLabel: fdePhases[4].title, fullTitle: 'LLMOps & AgentOps', description: 'Deploy, evaluate and monitor Generative AI and Agentic AI applications, including prompt versioning, agent tracing, latency and inference cost optimization.' },
    { index: 20, badge: '20', x: 440, y: 1356, palette: 'violet', glyph: 'security', titleLines: ['AI Security &', 'Governance'], subtitle: 'guardrails + privacy', phaseLabel: fdePhases[4].title, fullTitle: 'AI Security, Governance & Responsible AI', description: 'Implement data privacy, access controls, guardrails, prompt injection protection, auditability, compliance and responsible AI practices.' },
    { index: 21, badge: '21', x: 160, y: 1356, palette: 'violet', glyph: 'eval', titleLines: ['AI Evaluation &', 'Optimization'], subtitle: 'accuracy + latency', phaseLabel: fdePhases[4].title, fullTitle: 'AI Evaluation & Performance Optimization', description: 'Evaluate model accuracy, hallucinations, retrieval quality, agent reliability, system scalability, response latency and operational costs.' },
    // Phase 6 (L -> R)
    { index: 22, badge: '22', x: 160, y: 1756, palette: 'rose', glyph: 'consult', titleLines: ['Business', 'Consulting'], subtitle: 'discovery + KPIs', phaseLabel: fdePhases[5].title, fullTitle: 'Business Consulting & Requirement Engineering', description: 'Conduct client discovery, understand business processes, identify pain points, define requirements, prioritize AI use cases and establish success metrics.' },
    { index: 23, badge: '23', x: 440, y: 1756, palette: 'rose', glyph: 'prototype', titleLines: ['AI Solution &', 'Prototyping'], subtitle: 'POCs + MVPs', phaseLabel: fdePhases[5].title, fullTitle: 'AI Solution Consulting & Rapid Prototyping', description: 'Translate client requirements into technical architectures, proof of concepts, minimum viable products and customized AI solutions.' },
    { index: 24, badge: '24', x: 720, y: 1756, palette: 'rose', glyph: 'transform', titleLines: ['Enterprise', 'Implementation'], subtitle: 'UAT + change + ROI', phaseLabel: fdePhases[5].title, fullTitle: 'Enterprise Implementation & Business Transformation', description: 'Manage client-specific deployment, stakeholder communication, user acceptance testing, adoption, change management and business ROI measurement.' },
    // Consulting capstone and program outcome
    { index: 25, badge: '25', x: 1000, y: 1756, palette: 'indigo', glyph: 'capstone', titleLines: ['Industry', 'Capstone'], subtitle: 'end-to-end client build', phaseLabel: fdePhases[5].title, fullTitle: 'End-to-End Industry Capstone Project', description: 'Work on a simulated or real client problem covering requirement gathering, data engineering, AI development, full-stack application design, deployment, monitoring and final business presentation.' },
    { index: 26, x: 1280, y: 1756, palette: 'gold', glyph: 'star', titleLines: ['Industry-Ready', 'AI-FDE'], subtitle: 'Understand to Consult' },
  ],
  callouts: [
    { x: 50, y: 2025, width: 520, height: 108, lines: ['25 full-stack skill modules structured across', '6 enterprise phases — Data + Software + AI', '+ Deployment + Client Consulting.'] },
    { x: 600, y: 2025, width: 520, height: 108, lines: ['Beyond Building AI Models.', 'Delivering Enterprise AI Solutions.', 'Learn. Engineer. Build. Deploy. Transform.'] },
    { x: 1150, y: 2025, width: 520, height: 108, lines: ['End result: an industry-ready AI Forward', 'Deployment Engineer who can understand,', 'architect, build, integrate, deploy & consult.'] },
  ],
  detailHeading: 'All 25 Skill Modules in Detail',
};

const ROADMAP_CONFIGS: Record<CourseRoadmapKey, CourseRoadmapConfig> = {
  apida: APIDA_CONFIG,
  apids: APIDS_CONFIG,
  fde: FDE_CONFIG,
};

const stripPhaseNumber = (label: string) =>
  label.replace(/^phase\s+\d+\s*[·•:\-–—]\s*/i, '').trim();

export interface CourseRoadmapFlowchartProps {
  course: CourseRoadmapKey;
  showDetailCards?: boolean;
  sectionId?: string;
}

export const CourseRoadmapFlowchart: React.FC<CourseRoadmapFlowchartProps> = ({
  course,
  showDetailCards = true,
  sectionId = 'roadmap-flowchart',
}) => {
  const config = ROADMAP_CONFIGS[course];
  const cardRef = useRef<HTMLDivElement | null>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const uniqueId = useId().replace(/:/g, '');

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(mediaQuery.matches);
    const handleMotionChange = (e: MediaQueryListEvent) => setPrefersReducedMotion(e.matches);
    mediaQuery.addEventListener?.('change', handleMotionChange);

    if (!('IntersectionObserver' in window) || !cardRef.current) {
      setIsVisible(true);
      return () => mediaQuery.removeEventListener?.('change', handleMotionChange);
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

    observer.observe(cardRef.current);
    return () => {
      observer.disconnect();
      mediaQuery.removeEventListener?.('change', handleMotionChange);
    };
  }, []);

  const phases = course === 'fde' ? fdePhases : course === 'apida' ? apidaPhases : undefined;
  const markerId = `${config.idPrefix}-ah-${uniqueId}`;
  const routeId = `${config.idPrefix}-route-${uniqueId}`;
  const moduleNodes = config.nodes.filter((n) => Boolean(n.badge));

  return (
    <section className={`dv-roadmap-section ${phases ? 'numbered-phase-flow' : ''}`} id={sectionId || undefined} aria-label={config.heading}>
      <div className="wrap dv-roadmap-wrap">
        <div className="dv-roadmap-header">
          <div className="dv-roadmap-eyebrow">{config.eyebrow}</div>
          <h2>{config.heading}</h2>
          <p>{config.subheading}</p>
        </div>

        <div
          ref={cardRef}
          className={`dv-roadmap-card ${isVisible ? 'is-visible' : ''}`}
          style={{ ['--stagger' as string]: `${config.staggerSeconds}s` }}
        >
          <div className="dv-roadmap-mobile-hint" aria-hidden="true">
            <span>←</span>
            <span>Swipe horizontally to explore full roadmap</span>
            <span>→</span>
          </div>
          <div className="dv-roadmap-scroll">
            <svg
              className="dv-roadmap-svg"
              viewBox={`0 0 ${config.viewBoxWidth} ${config.viewBoxHeight}`}
              xmlns="http://www.w3.org/2000/svg"
              fontFamily="Inter,Segoe UI,Arial,sans-serif"
              role="img"
              aria-label={config.ariaLabel}
            >
              <defs>
                <marker
                  id={markerId}
                  viewBox="0 0 12 12"
                  refX="10"
                  refY="6"
                  markerWidth="8"
                  markerHeight="8"
                  orient="auto"
                >
                  <path d="M1 1L11 6L1 11z" fill="#3b4260" />
                </marker>
              </defs>

              {/* Dashed Phase Enclosures */}
              {config.phases.map((phase, idx) => (
                <g key={idx}>
                  <rect
                    x={phase.x}
                    y={phase.y}
                    width={phase.width}
                    height={phase.height}
                    rx="34"
                    fill="#f6f8fd"
                    stroke={phase.color}
                    strokeWidth="3"
                    strokeDasharray="14 10"
                  />
                  {phases ? (
                    <g transform={`translate(${phase.labelX} ${phase.labelY - 22})`}>
                      <rect width={Math.min(phase.width - 36, phase.label.length * 10 + 32)} height="43" rx="12" fill={phase.color} />
                      <rect x="10" y="-14" width="74" height="24" rx="12" fill="#c43c0d" />
                      <text x="47" y="3" textAnchor="middle" fill="white" fontSize="14" fontWeight="800">Phase {idx + 1}</text>
                      <text x="14" y="31" fill="white" fontSize="18" fontWeight="750">{phase.label}</text>
                    </g>
                  ) : (
                  <text
                    x={phase.labelX}
                    y={phase.labelY}
                    textAnchor={phase.labelAnchor || 'start'}
                    fontSize="19"
                    fontWeight="800"
                    fill={phase.color}
                  >
                    {stripPhaseNumber(phase.label)}
                  </text>
                  )}
                </g>
              ))}

              {/* 3-Layer Animated Connector Pipes */}
              {config.connectors.map((conn, idx) => (
                <g key={idx}>
                  <path d={conn.d} fill="none" stroke="#c7cee0" strokeWidth="4" />
                  <path
                    d={conn.d}
                    className="dv-roadmap-flow"
                    fill="none"
                    stroke={conn.color}
                    strokeWidth="4"
                    strokeLinecap="round"
                    strokeDasharray="10 12"
                  />
                  <path
                    d={conn.d}
                    fill="none"
                    stroke="#3b4260"
                    strokeWidth="4"
                    markerEnd={`url(#${markerId})`}
                    strokeDasharray="0 100000"
                    strokeLinecap="round"
                  />
                  {conn.label && conn.labelX !== undefined && conn.labelY !== undefined && (
                    <text
                      x={conn.labelX}
                      y={conn.labelY}
                      textAnchor={conn.labelAnchor || 'start'}
                      fontSize="17"
                      fontWeight="700"
                      fill="#3b4260"
                      paintOrder="stroke"
                      stroke="#f6f8fd"
                      strokeWidth="6"
                    >
                      {conn.label}
                    </text>
                  )}
                </g>
              ))}

              {/* Hidden Continuous Route Path + Traveling Amber Orb */}
              <path id={routeId} d={config.routePath} fill="none" />
              {!prefersReducedMotion && (
                <circle r="9" fill="#f59e0b" stroke="#fff" strokeWidth="3">
                  <animateMotion dur={`${config.orbDurationSeconds}s`} repeatCount="indefinite">
                    <mpath href={`#${routeId}`} />
                  </animateMotion>
                </circle>
              )}

              {/* Official Tool Logos & Subject Icon Module Nodes */}
              {config.nodes.map((node) => {
                const pal = PALETTES[node.palette];
                const cx = node.x;
                const cy = node.y;
                const titleStartY = cy + 94;
                const subtitleY = titleStartY + node.titleLines.length * 25;

                return (
                  <g
                    key={node.index}
                    className="dv-roadmap-node"
                    style={{ ['--i' as string]: node.index }}
                  >
                    <g className="dv-roadmap-cube-group" transform={`translate(${cx}, ${cy + 14})`}>
                      <RoadmapNodeIcon glyph={node.glyph} />
                    </g>

                    {/* Numbered Badge (clear of logo artwork) */}
                    {node.badge && (
                      <>
                        <circle cx={cx - 64} cy={cy - 38} r="20" fill={pal.accent} stroke="#fff" strokeWidth="3" />
                        <text
                          x={cx - 64}
                          y={cy - 31}
                          textAnchor="middle"
                          fontSize="19"
                          fontWeight="800"
                          fill="#fff"
                        >
                          {node.badge}
                        </text>
                      </>
                    )}

                    {/* Title & Subtitle */}
                    {node.titleLines.map((line, lIdx) => (
                      <text
                        key={lIdx}
                        x={cx}
                        y={titleStartY + lIdx * 25}
                        textAnchor="middle"
                        fontSize="22"
                        fontWeight="800"
                        fill="#101828"
                      >
                        {line}
                      </text>
                    ))}
                    <text x={cx} y={subtitleY} textAnchor="middle" fontSize="16.5" fill="#5b6475">
                      {node.subtitle}
                    </text>
                  </g>
                );
              })}

              {/* Bottom Highlight Callout Cards */}
              {config.callouts.map((card, idx) => (
                <g key={idx}>
                  <rect
                    x={card.x}
                    y={card.y}
                    width={card.width}
                    height={card.height}
                    rx="16"
                    fill="#fdf6c8"
                    stroke="#e7c53c"
                    strokeWidth="2.5"
                  />
                  <circle cx={card.x + 22} cy={card.y + 24} r="6" fill="#c8901a" />
                  {card.lines.map((line, lIdx) => (
                    <text
                      key={lIdx}
                      x={card.x + 40}
                      y={card.y + 29 + lIdx * 23}
                      fontSize="17"
                      fill="#7a5a0a"
                    >
                      {line}
                    </text>
                  ))}
                </g>
              ))}
            </svg>
          </div>
        </div>

        {phases && (
          <div className="phase-flow-mobile">
            {phases.map((phase, index) => (
              <React.Fragment key={phase.title}>
                <details style={{ '--phase-color': phase.color } as React.CSSProperties}>
                  <summary>
                    <span>Phase {index + 1}</span>
                    <strong>{phase.title}</strong>
                  </summary>
                  <div className="hlr-mobile-flow">
                    <div className="hlr-mobile-steps" role="list">
                      {moduleNodes.filter(node => phase.modules.includes(node.badge!)).map((node, stepIndex) => (
                        <React.Fragment key={node.index}>
                          {stepIndex > 0 && <DottedArrowDown />}
                          <div className="hlr-step" role="listitem" style={{ '--step-index': stepIndex } as React.CSSProperties}>
                            <div className="hlr-step-badge-row">
                              <span className="hlr-step-badge">{node.badge}</span>
                            </div>
                            <div className="hlr-step-logo-box">
                              <svg viewBox={node.glyph === 'sql' ? '-52 -47 140 110' : '-70 -55 140 110'}
                                width="100" height="78" aria-hidden="true">
                                <RoadmapNodeIcon glyph={node.glyph} />
                              </svg>
                            </div>
                            <h3 className="hlr-step-title">{node.titleLines.join(' ')}</h3>
                            <p className="hlr-step-subtitle">{node.subtitle}</p>
                          </div>
                        </React.Fragment>
                      ))}
                    </div>
                  </div>
                </details>
                {index < phases.length - 1 && (
                  <div className="phase-flow-connector" style={{ color: phase.color }}>
                    <DottedArrowDown />
                  </div>
                )}
              </React.Fragment>
            ))}
          </div>
        )}

        {/* Detailed Module Breakdown Cards (Matches reference .dg / .dc) */}
        {showDetailCards && (
          <div className="dv-roadmap-detail-block">
            <h3 className="dv-roadmap-detail-title">{config.detailHeading}</h3>
            <div className="dv-roadmap-detail-grid">
              {moduleNodes.map((node) => {
                const pal = PALETTES[node.palette];
                return (
                  <div
                    key={node.index}
                    className="dv-roadmap-detail-card"
                    style={{ ['--c' as string]: pal.accent }}
                  >
                    <span className="dv-roadmap-detail-badge">{node.badge}</span>
                    <div>
                      {node.phaseLabel && (
                        <span className="dv-roadmap-detail-phase">{stripPhaseNumber(node.phaseLabel)}</span>
                      )}
                      <h4>{node.fullTitle || node.titleLines.join(' ')}</h4>
                      <p>{node.description || node.subtitle}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

interface PhaseGroup {
  phaseNumber: string;
  phaseTag: string;
  phaseTitle: string;
  accent: string;
  skills: Array<{
    title: string;
    description: string;
  }>;
}

export interface CoursePhaseRoadmapProps {
  course: CourseRoadmapKey;
  variant?: 'home' | 'course';
  collapsible?: boolean;
  heading?: string;
  subheading?: string;
}

export const CoursePhaseRoadmap: React.FC<CoursePhaseRoadmapProps> = ({
  course,
  variant = 'course',
  collapsible,
  heading,
  subheading,
}) => {
  const [expandedPhase, setExpandedPhase] = useState<number | null>(null);
  const config = ROADMAP_CONFIGS[course];
  const moduleNodes = config.nodes.filter((n) => Boolean(n.badge));
  const isCollapsible = collapsible ?? variant === 'home';

  // Group skill nodes by phaseLabel so numbering is phase-wise (01, 02, 03...)
  const phaseGroups: PhaseGroup[] = [];
  const phaseIndexMap = new Map<string, number>();

  moduleNodes.forEach((node) => {
    const apidaIndex = course === 'apida' ? apidaPhases.findIndex(phase => phase.modules.includes(node.badge!)) : -1;
    const rawLabel = apidaIndex >= 0 ? `Phase ${apidaIndex + 1} · ${apidaPhases[apidaIndex].title}` : node.phaseLabel || 'Core Phase';
    const existingIdx = phaseIndexMap.get(rawLabel);

    if (existingIdx !== undefined) {
      phaseGroups[existingIdx].skills.push({
        title: node.fullTitle || node.titleLines.join(' '),
        description: node.description || node.subtitle,
      });
      return;
    }

    const phaseIdx = phaseGroups.length;
    phaseIndexMap.set(rawLabel, phaseIdx);
    const pal = PALETTES[node.palette];
    const parts = rawLabel.split('·').map((part) => part.trim());
    const phaseTag = parts.length > 1 ? parts[0] : `Phase ${phaseIdx + 1}`;
    const phaseTitle = parts[1] || rawLabel;

    phaseGroups.push({
      phaseNumber: String(phaseIdx + 1).padStart(2, '0'),
      phaseTag,
      phaseTitle,
      accent: apidaIndex >= 0 ? apidaPhases[apidaIndex].color : pal.accent,
      skills: [
        {
          title: node.fullTitle || node.titleLines.join(' '),
          description: node.description || node.subtitle,
        },
      ],
    });
  });

  const courseHeaderCopy: Record<
    CourseRoadmapKey,
    { eyebrow: string; heading: string; description: string }
  > = {
    apids: {
      eyebrow: 'Learning Roadmap',
      heading: 'Data Science and AI Deployment Curriculum',
      description:
        'From Data Foundations to Enterprise AI Deployment and Business Consulting. The APIDS curriculum includes 14 modules across four phases.',
    },
    apida: {
      eyebrow: 'Learning Roadmap',
      heading: 'Data Analytics and AI Curriculum',
      description:
        'From Data Management and Business Intelligence to Predictive Analytics, AI Deployment and Business Consulting. The APIDA curriculum includes 9 modules across four phases.',
    },
    fde: {
      eyebrow: 'Learning Roadmap',
      heading: 'AI Forward Deployment Engineering Curriculum',
      description:
        'From Data and Software Engineering to Enterprise AI Deployment and Business Consulting. The FDE curriculum includes 25 modules across six phases.',
    },
  };

  const phaseHeader = courseHeaderCopy[course];

  const resolvedHeading =
    heading ||
    (variant === 'home'
      ? 'Roadmap to Becoming a Data Scientist'
      : phaseHeader.heading);

  const resolvedSubheading =
    subheading || (variant === 'home' ? config.subheading : phaseHeader.description);

  const togglePhase = (idx: number) => {
    setExpandedPhase((current) => (current === idx ? null : idx));
  };

  return (
    <section
      className={`dv-roadmap-section dv-phase-roadmap-section ${variant === 'home' ? 'is-home' : 'is-course'}`}
      id={variant === 'home' ? 'roadmap' : 'course-phase-roadmap'}
      aria-label={resolvedHeading}
    >
      <div className={variant === 'course' ? 'container dv-roadmap-wrap dv-roadmap-wrap--course' : 'wrap dv-roadmap-wrap'}>
        {variant === 'home' ? (
          <>
            <div className="programs-section-header dv-phase-home-header">
              <div className="section-title-wrapper">
                <h2 className="section-title-divider">{resolvedHeading}</h2>
              </div>
            </div>
            <p className="dv-phase-home-subheading">{resolvedSubheading}</p>
          </>
        ) : (
          <div className="dv-roadmap-header dv-phase-course-header">
            <div className="dv-roadmap-eyebrow">{phaseHeader.eyebrow}</div>
            <h2>{resolvedHeading}</h2>
            <p>{resolvedSubheading}</p>
          </div>
        )}

        <div className={isCollapsible ? 'dv-phase-accordion-list' : 'dv-phase-roadmap-grid'}>
          {phaseGroups.map((phase, idx) => {
            const isOpen = !isCollapsible || expandedPhase === idx;
            return (
              <article
                key={phase.phaseNumber}
                className={`dv-roadmap-detail-card dv-phase-roadmap-card ${isCollapsible ? 'is-collapsible' : ''} ${isOpen ? 'is-open' : ''}`}
                style={{ ['--c' as string]: phase.accent }}
              >
                {isCollapsible ? (
                  <button
                    type="button"
                    id={`phase-roadmap-trigger-${course}-${phase.phaseNumber}`}
                    className="dv-phase-card-head dv-phase-accordion-trigger"
                    aria-expanded={isOpen}
                    aria-controls={`phase-roadmap-panel-${course}-${phase.phaseNumber}`}
                    onClick={() => togglePhase(idx)}
                  >
                    <span className="dv-roadmap-detail-badge dv-phase-badge">{phase.phaseNumber}</span>
                    <div className="dv-phase-card-titles">
                      <span className="dv-roadmap-detail-phase">
                        {phase.phaseTag} · {phase.skills.length}{' '}
                        {phase.skills.length === 1 ? 'Module' : 'Modules'}
                      </span>
                      <h3 className="dv-phase-card-heading">{phase.phaseTitle}</h3>
                    </div>
                    <span className={`dv-phase-chevron ${isOpen ? 'is-open' : ''}`} aria-hidden="true">
                      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                        <polyline points="6 9 12 15 18 9" />
                      </svg>
                    </span>
                  </button>
                ) : (
                  <div className="dv-phase-card-head">
                    <span className="dv-roadmap-detail-badge dv-phase-badge">{phase.phaseNumber}</span>
                    <div className="dv-phase-card-titles">
                      <span className="dv-roadmap-detail-phase">
                        {phase.phaseTag} · {phase.skills.length}{' '}
                        {phase.skills.length === 1 ? 'Module' : 'Modules'}
                      </span>
                      <h3 className="dv-phase-card-heading">{phase.phaseTitle}</h3>
                    </div>
                  </div>
                )}

                {isOpen && (
                  <ul
                    id={`phase-roadmap-panel-${course}-${phase.phaseNumber}`}
                    className="dv-phase-skills-list"
                    role={isCollapsible ? 'region' : undefined}
                    aria-labelledby={isCollapsible ? `phase-roadmap-trigger-${course}-${phase.phaseNumber}` : undefined}
                  >
                    {phase.skills.map((skill) => (
                      <li key={skill.title} className="dv-phase-skill-item">
                        {variant === 'course' ? (
                          <details className="dv-phase-skill-details">
                            <summary>
                              <span className="dv-phase-skill-title">{skill.title}</span>
                              <span className="dv-phase-skill-description">{skill.description}</span>
                              <span className="dv-phase-chevron dv-phase-skill-chevron" aria-hidden="true">
                                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                                  <polyline points="6 9 12 15 18 9" />
                                </svg>
                              </span>
                            </summary>
                            <div className="dv-phase-syllabus">
                              {getCourseRoadmapDetails(course, skill.title).map(section => (
                                <div key={section.title}>
                                  {section.title !== skill.title && <h4>{section.title}</h4>}
                                  <h5>Topics covered</h5>
                                  <ul className="dv-phase-topic-list">{section.topics.map(topic => <li key={topic}>{topic}</li>)}</ul>
                                  {!!section.applications?.length && (
                                    <div className="dv-phase-applications">
                                      <h5>Applications</h5>
                                      <ul>{section.applications.map(application => <li key={application}>{application}</li>)}</ul>
                                    </div>
                                  )}
                                </div>
                              ))}
                            </div>
                          </details>
                        ) : (
                          <>
                            <h4>{skill.title}</h4>
                            <p>{skill.description}</p>
                          </>
                        )}
                      </li>
                    ))}
                  </ul>
                )}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};

import { coursesData, type SubSection } from './coursesData.ts';
import { getApidsRoadmapDetails } from './apidsRoadmapDetails';

const analyticsSections = coursesData.APIDA.modules.flatMap(module => module.sections);
const engineeringSections = coursesData.FDE.modules.flatMap(module =>
  module.sections.map(section => ({
    ...section,
    topics: section.topics.map(topic => topic.replace(/^\d+(?:\.\d+)+\.?\s+/, '')),
  }))
);

const analyticsMap: Record<string, string[]> = {
  'Excel + AI': ['Excel + AI'],
  'SQL — Database Programming': ['SQL (Structured Query Language)'],
  'Power BI / Tableau': ['Power BI', 'Tableau'],
  'SAS — Base & Advanced Programming': ['SAS Programming'],
  'Python — Data Analytics & Statistical Programming': ['Python Programming', 'Python Statistics'],
  'Python — Machine Learning & AI': ['Machine Learning'],
  'MLOps — Machine Learning Operations': ['MLOps (Machine Learning Operations)'],
};

const engineeringMap: Record<string, [string[], string[]]> = {
  'SQL & Database Programming': [['Relational & NoSQL Systems', 'Query Optimization & ORMs'], ['Transactional databases', 'Query performance analysis']],
  'Python Programming': [['Python Essentials & Data Handling', 'DSA for AI Systems (High-Level)'], ['Data ingestion', 'AI service development']],
  'Software Engineering, Git & Linux': [['Developer Tooling & Clean Code', 'AI-First SDLC & Acceleration Tools', 'Lab: Rapid Feature Build'], ['Collaborative development', 'Automated testing']],
  'Data Engineering & AI': [['Data Engineering & Pipeline Architectures'], ['Batch and streaming data pipelines', 'AI-ready datasets']],
  'Cloud Computing & Data Platforms': [['Cloud-Native AI Architecture'], ['Cloud-hosted AI services', 'Managed data platforms']],
  'Python — Machine Learning': [['Machine Learning Workflow', 'Lab: Build Your First ML Model'], ['Predictive modelling', 'Model experimentation']],
  'Python — Deep Learning': [['Neural Networks to Transformers'], ['Pattern recognition', 'Transformer-based models']],
  'Large Language Models (LLM)': [['Generative AI Spectrum & Customization', 'Model Selection & Inference Strategies', 'Enterprise Prompting Patterns'], ['Text generation', 'Domain-specific assistants']],
  'Generative AI & RAG Engineering': [['RAG Pipeline & Retrieval Optimization'], ['Enterprise knowledge search', 'Document question answering']],
  'Agentic AI Engineering': [['Agent Architectures & Multi-Agent Frameworks', 'Lab: Autonomous Research Agent'], ['Research assistants', 'Multi-step workflow automation']],
  'System Design & Solution Architecture': [['AI System Design Fundamentals'], ['Scalable AI services', 'Enterprise solution architecture']],
  'Backend Development & API Engineering': [['REST Architecture & FastAPI', 'Lab: Expose a Production REST API'], ['Model inference APIs', 'Backend service integration']],
  'Frontend Development & UI/UX': [['Frontend Fundamentals & React', 'Lab: AI Assistant Chat UI'], ['AI chat interfaces', 'Interactive web applications']],
  'Enterprise System Integration': [['Model Context Protocol & Automation'], ['Enterprise tool integration', 'Workflow orchestration']],
  'DevOps & Cloud Deployment': [['Docker, Kubernetes & CI/CD', 'Lab: Containerize & Orchestrate an AI App', 'Lab: End-to-End Cloud AI Deployment'], ['Containerized deployment', 'Automated releases']],
  'LLMOps & AgentOps': [['Production LLMOps & FinOps', 'Lab: Operate a Live AI System'], ['LLM observability', 'AI infrastructure cost management']],
  'AI Security, Governance & Responsible AI': [['Responsible AI & Enterprise Regulations', 'Lab: Compliance & Safety Layer'], ['AI safety controls', 'Enterprise governance']],
  'Business Consulting & Requirement Engineering': [['The FDE Identity & Playbook', 'Discovery & Problem Translation Framework', 'Lab: Translate a Messy Client Ask'], ['Client discovery', 'Requirements documentation']],
  'AI Solution Consulting & Rapid Prototyping': [['Client Workshops & Executive Communication', 'Lab: Pitch & Present a Solution'], ['Proof-of-concept demonstrations', 'Stakeholder workshops']],
  'Enterprise Implementation & Business Transformation': [['Enterprise Delivery & Commercial Scoping'], ['Client rollouts', 'Project scoping and delivery planning']],
};

function selectSections(sections: SubSection[], titles: string[]): SubSection[] {
  return titles.flatMap(title => sections.filter(section => section.title === title));
}

export function getCourseRoadmapDetails(course: 'apids' | 'apida' | 'fde', title: string): SubSection[] {
  if (course === 'apids') return getApidsRoadmapDetails(title);

  if (course === 'apida') {
    const sections = selectSections(analyticsSections, analyticsMap[title] ?? []);
    if (title === 'Python — Machine Learning & AI') {
      return [...sections, ...getApidsRoadmapDetails('Large Language Models (LLM)'), ...getApidsRoadmapDetails('Agentic AI')];
    }
    return sections.length ? sections : getApidsRoadmapDetails(title);
  }

  const mapping = engineeringMap[title];
  if (mapping) {
    const [titles, applications] = mapping;
    return selectSections(engineeringSections, titles).map((section, index) =>
      index === 0 ? { ...section, applications } : section
    );
  }

  if (title === 'Statistics & Mathematical Foundations') return selectSections(analyticsSections, ['Python Statistics']);
  if (title === 'AI Evaluation & Performance Optimization') {
    return [{
      title,
      topics: ['Offline evaluation', 'Production monitoring', 'Latency and cost analysis', 'Quality benchmarks'],
      applications: ['Comparing model releases', 'Optimizing inference performance'],
    }];
  }
  if (title === 'End-to-End Industry Capstone Project') {
    return [{
      title,
      topics: ['Client requirements', 'Data preparation', 'AI application design', 'Cloud deployment and monitoring', 'Business presentation'],
      applications: ['End-to-end client solution delivery'],
    }];
  }
  return getApidsRoadmapDetails(title);
}

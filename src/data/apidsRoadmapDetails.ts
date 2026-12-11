import { coursesData, type SubSection } from './coursesData.ts';

const apidsSections = coursesData.APIDS.modules.flatMap(module => module.sections);

// The roadmap and the detailed syllabus group these subjects differently.
const syllabusTitlesByRoadmapTitle: Record<string, string[]> = {
  'Excel + AI': ['Excel + AI'],
  'SQL Programming': ['SQL (Structured Query Language)'],
  'Power BI': ['Power BI', 'Tableau'],
  'SAS Programming': ['SAS Programming'],
  'Python Programming': ['Python Programming', 'Python Statistics'],
  'Python — Machine Learning (ML)': ['Machine Learning'],
  'Python — Deep Learning (DL)': ['Deep Learning'],
  'Natural Language Processing (NLP)': ['Natural Language Processing (NLP)'],
  'Large Language Models (LLM)': ['Generative AI'],
  'Agentic AI': ['Agentic AI'],
  'MLOps — Machine Learning Operations': ['MLOps', 'AIOps'],
  'LLMOps — Large Language Model Operations': ['LLMOps'],
  'Data Engineering & AI': ['PySpark & Scala', 'Cloud Platforms'],
};

const consultingDetails: SubSection = {
  title: 'Business Consulting & AI Strategy',
  applications: ['AI use-case assessment', 'KPI and ROI evaluation', 'Stakeholder presentations'],
  topics: [
    'Business objectives and industry challenges',
    'Requirements gathering and solution design',
    'KPIs and analytical frameworks',
    'Model interpretation and strategic recommendations',
    'Business impact and ROI measurement',
    'Stakeholder communication and presentations',
    'End-to-end AI implementation and consulting',
  ],
};

export function getApidsRoadmapDetails(title: string): SubSection[] {
  if (title === consultingDetails.title) return [consultingDetails];
  return (syllabusTitlesByRoadmapTitle[title] ?? []).flatMap(syllabusTitle =>
    apidsSections.filter(section => section.title === syllabusTitle)
  );
}

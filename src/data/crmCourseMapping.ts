export interface CrmCourseMapping {
  websiteCourseId: string;
  crmCourseId: string;
  crmCourseLabel: string;
  crmCourseName: string;
}

const CRM_COURSE_MAPPINGS: Record<string, CrmCourseMapping> = {
  apids: {
    websiteCourseId: 'apids',
    crmCourseId: 'apids',
    crmCourseLabel: 'APIDS',
    crmCourseName: 'Advanced Program in Industrial Data Science with AI Deployment',
  },
  apida: {
    websiteCourseId: 'apida',
    crmCourseId: 'apida',
    crmCourseLabel: 'APIDA',
    crmCourseName: 'Advance Program in Industrial Data Analytics with Gen AI & Agentic AI',
  },
  fde: {
    websiteCourseId: 'fde',
    crmCourseId: 'forward-deployed-engineer',
    crmCourseLabel: 'FDE',
    crmCourseName: 'AI Forward Deployment Engineer',
  },
};

export const getCrmCourseMapping = (websiteCourseId?: string | null): CrmCourseMapping | null => {
  const key = String(websiteCourseId || '').trim().toLowerCase();
  return CRM_COURSE_MAPPINGS[key] || null;
};

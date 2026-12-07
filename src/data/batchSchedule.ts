export interface CountdownTime {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

export interface BatchCohortConfig {
  id: 'data-programs' | 'fde';
  tags: Array<{ label: string; tone: 'apids' | 'apida' | 'fde' }>;
  startDateLabel: string;
  startDateIso: string;
  title: string;
  subtitle: string;
}

export const COHORT_URGENCY_LABEL = 'DECEMBER 2026 FLAGSHIP COHORTS NOW OPEN';

export interface DataProgramOption {
  id: 'apids' | 'apida';
  label: string;
  tone: 'apids' | 'apida';
  title: string;
  subtitle: string;
  startDateLabel: string;
  startDateIso: string;
}

export const DATA_PROGRAM_OPTIONS: Record<'apids' | 'apida', DataProgramOption> = {
  apids: {
    id: 'apids',
    label: 'APIDS',
    tone: 'apids',
    title: 'Advanced Program in Industrial Data Science with AI Deployment (APIDS)',
    subtitle: 'Next Flagship Cohort Launch • Limited Seats Remaining',
    startDateLabel: 'Starts Dec 19th',
    startDateIso: '2026-12-19T10:00:00+05:30',
  },
  apida: {
    id: 'apida',
    label: 'APIDA',
    tone: 'apida',
    title: 'Advance Program in Industrial Data Analytics with Gen AI & Agentic AI (APIDA)',
    subtitle: 'Next Flagship Cohort Launch • Limited Seats Remaining',
    startDateLabel: 'Starts Dec 19th',
    startDateIso: '2026-12-19T10:00:00+05:30',
  },
};

export const BATCH_COHORTS: readonly BatchCohortConfig[] = [
  {
    id: 'data-programs',
    tags: [
      { label: 'APIDS', tone: 'apids' },
      { label: 'APIDA', tone: 'apida' },
    ],
    startDateLabel: 'Starts Dec 19th',
    startDateIso: '2026-12-19T10:00:00+05:30',
    title: 'Advanced Program in Industrial Data Science with AI Deployment (APIDS)',
    subtitle: 'Next Flagship Cohort Launch • Limited Seats Remaining',
  },
  {
    id: 'fde',
    tags: [{ label: 'FDE', tone: 'fde' }],
    startDateLabel: 'Starts Dec 19th',
    startDateIso: '2026-12-19T10:00:00+05:30',
    title: 'AI Forward Deployment Engineer (FDE)',
    subtitle: 'Production AI & Agentic Systems Cohort Launch',
  },
] as const;

export const DATA_PROGRAMS_BATCH_TARGET = new Date(BATCH_COHORTS[0].startDateIso).getTime();
export const FDE_BATCH_TARGET = new Date(BATCH_COHORTS[1].startDateIso).getTime();

export const calculateCountdownTime = (targetTime: number): CountdownTime => {
  const difference = targetTime - Date.now();
  if (difference <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0 };
  }
  return {
    days: Math.floor(difference / (1000 * 60 * 60 * 24)),
    hours: Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
    minutes: Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60)),
    seconds: Math.floor((difference % (1000 * 60)) / 1000),
  };
};

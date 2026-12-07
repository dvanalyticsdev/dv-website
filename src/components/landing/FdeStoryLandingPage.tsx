import { ApidsStoryLandingPage, type ApidsStoryLandingPageProps } from './ApidsStoryLandingPage';
import { CourseRoadmapFlowchart } from './CourseRoadmapFlowchart';
import { fdeLanding } from '../../data/fdeLanding';
import './FdeStoryLandingPage.css';

const backgrounds = [
  { short: 'Graduates', background: 'Engineering and IT graduates', outcome: 'Full-Stack AI Engineer', note: 'Start with SQL, Python and statistics. Bring those skills together in a deployed capstone with a client presentation.' },
  { short: 'Software Developers', background: 'Frontend and backend developers', outcome: 'Applied AI Engineer', note: 'Connect application engineering with model evaluation, retrieval, agents and enterprise integrations.' },
  { short: 'Data Professionals', background: 'Data analysts, engineers and scientists', outcome: 'AI Forward Deployment Engineer', note: 'Take a model beyond the notebook. Build its API, integrate it with an enterprise workflow and monitor the result.' },
  { short: 'Cloud & DevOps', background: 'Cloud and operations engineers', outcome: 'MLOps or LLMOps Engineer', note: 'Extend infrastructure skills to model serving, agent tracing, drift detection and inference costs.' },
  { short: 'Consultants & Managers', background: 'Business analysts and technical managers', outcome: 'AI Implementation Consultant', note: 'Practise client discovery, solution architecture, stakeholder communication and business impact measurement.' },
];

const faqs = [
  { q: 'What does an AI Forward Deployment Engineer do?', a: 'An FDE works with client teams to define a problem, build and integrate an AI application, deploy it, and measure how it changes the business workflow.' },
  { q: 'How long is the program and how are classes delivered?', a: 'The program runs for 5–6 months, with live online and offline classes and hands-on project work.' },
  { q: 'Who can join?', a: 'The program is open to graduates and working professionals. Basic technical knowledge and logical reasoning are helpful. SQL, Python and statistics come first.' },
  { q: 'How is the curriculum organized?', a: 'Seven phases cover 25 modules, from data and programming foundations through AI application engineering, deployment, consulting and a client capstone.' },
  { q: 'Which tools will I use?', a: 'You will work across databases, AI frameworks, application development and deployment. The recommended stack includes alternatives in each category. Projects use a selected framework and cloud platform.' },
  { q: 'What will I deliver in the capstone?', a: 'You will take a real or simulated client problem from requirements to a deployed application, document its performance and present its business value.' },
  { q: 'What career support is included?', a: 'Support includes individual mentorship, CV and LinkedIn preparation, a GitHub project portfolio, interview preparation and placement assistance.' },
];

function RoleComparison() {
  return (
    <section className="af-sec-paper" id="career-engine" aria-labelledby="fde-comparison-title">
      <div className="af-wrap">
        <h2 className="af-sec-title" id="fde-comparison-title">
          Traditional data science vs.{' '}
          <em className="af-italic af-accent-text">AI forward deployment engineering</em>
        </h2>
        <div className="fde-comparison-frame">
          <table className="fde-comparison" aria-labelledby="fde-comparison-title">
            <thead>
              <tr>
                <th scope="col">Capability</th>
                <th scope="col">Traditional data scientist</th>
                <th scope="col">AI forward deployment engineer</th>
              </tr>
            </thead>
            <tbody>
              {fdeLanding.comparison.map(([skill, scientist, engineer]) => (
                <tr key={skill}>
                  <th scope="row">{skill}</th>
                  <td>{scientist}</td>
                  <td>{engineer}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}

const program = {
  phases: fdeLanding.phases,
  projects: fdeLanding.projects,
  backgrounds,
  faqs,
  roadmap: <CourseRoadmapFlowchart course="fde" showDetailCards={false} />,
  lifecycle: fdeLanding.lifecycle,
  comparison: <RoleComparison />,
};

export type FdeStoryLandingPageProps = Omit<ApidsStoryLandingPageProps, 'fde'>;

export function FdeStoryLandingPage(props: FdeStoryLandingPageProps) {
  return <ApidsStoryLandingPage {...props} fde={program} />;
}

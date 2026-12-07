import React from 'react';
import './FacultyVeteransSection.css';

interface FacultyMember {
  name: string;
  role: string;
  qualifications: string;
  image: string;
  bullets: string[];
  footerLabel: string;
  footerValue: string;
  homeOnly?: boolean;
}

const FACULTY_MEMBERS: FacultyMember[] = [
  {
    name: 'Dr. Debendra D Das',
    role: 'CO-FOUNDER & DIRECTOR',
    qualifications: 'MBA in IT & Business Analytics • FPM from IIMB & ISBR',
    image: '/debendra-d-das.png',
    bullets: [
      '18+ years of industry experience across Healthcare, Telecom, Retail Markets, and Banking Credit Risk.',
      'Trained 1,800+ data science professionals across corporate cohorts and individual batches for over a decade.',
      'Specialist in enterprise DBMS reporting, visualization, automated ML/AI strategy, and business consulting.',
    ],
    footerLabel: 'International Client Experience:',
    footerValue: 'UHG, Tata, IBM, HP, and HSBC',
  },
  {
    name: 'Venkat Reddy Konasani',
    role: 'CO-FOUNDER & LEAD DATA SCIENTIST',
    qualifications: 'MSc Applied Mathematics • IIT Bombay',
    image: '/venkat.jpeg',
    bullets: [
      '12+ years of core Data Science development experience and 6+ years leading nearly 100 corporate batches.',
      'Published author of "Practical Business Analytics Using SAS" and "Machine Learning & Deep Learning using Python and TensorFlow".',
      'Deep expertise in Credit Risk Modeling, Market Response Modeling, NLP, and Deep Learning architectures.',
    ],
    footerLabel: 'Core Specialization:',
    footerValue: 'Credit Risk Modeling, Deep Learning, SAS, Python & TensorFlow',
  },
  {
    name: 'Dr. Lakshmi NR',
    role: 'DATA SCIENCE & AI FACULTY',
    qualifications: 'PhD in ECE • MTech (University First Rank) • Researcher & Industry Consultant',
    image: '/dr-lakshmi-nr.jpg',
    bullets: [
      '15 years of experience in teaching, training, and consulting projects, including 10 years in engineering education and 5 years at DV Analytics.',
      'Eight international SCIE-indexed journal publications and one patent; serves as an international journal reviewer.',
      'Holds a PhD in Electronics and Communication Engineering, an MTech with University First Rank, and a BTech in ECE.',
    ],
    footerLabel: 'Core Expertise:',
    footerValue: 'Advanced Excel, SQL, Python, Tableau & Machine Learning',
    homeOnly: true,
  },
  {
    name: 'Dr. Suresh D. R.',
    role: 'Senior Data Science & AI Trainer | Industry Expert | Career Advisor & Mentor',
    qualifications: "Master's degree and PhD in Artificial Intelligence from premier Indian institutes",
    image: '/dr-suresh-dr.jpg',
    bullets: [
      '8+ years of industry experience as a Data Science and AI professional.',
      'He has contributed to large-scale AI initiatives at leading global technology companies and mentored hundreds of learners.',
      'As a strategic advisor and student mentor, he is passionate about shaping Indian talent through industry-oriented training, career guidance, and practical AI deployment skills to seize emerging global AI job opportunities.',
    ],
    footerLabel: 'Core Expertise:',
    footerValue: 'Python, SQL, Machine Learning, Deep Learning, Generative AI, Agentic AI, MLOps, LLM Deployment, AI System Design, and Forward Deployment Engineering',
    homeOnly: true,
  },
];

interface FacultyVeteransSectionProps {
  variant?: 'home' | 'course';
}

export const FacultyVeteransSection: React.FC<FacultyVeteransSectionProps> = ({
  variant = 'home',
}) => {
  return (
    <section
      className={`faculty-vet-section ${variant === 'course' ? 'container faculty-vet-section--course' : 'faculty-vet-section--home'}`}
      aria-label="Know Your Faculties — Mentored by Industry Veterans"
    >
      <div className="faculty-vet-inner">
        <div className="faculty-vet-header">
          <div className="faculty-vet-eyebrow">
            <span className="faculty-vet-eyebrow-line" aria-hidden="true" />
            <span>KNOW YOUR FACULTIES</span>
          </div>
          <h2 className="faculty-vet-heading">
            <span className="faculty-vet-heading-main">Mentored by </span>
            <em className="faculty-vet-heading-accent">Industry Veterans.</em>
          </h2>
          <p className="faculty-vet-intro">
            Learn directly from founders, published authors, and enterprise AI practitioners with decades of corporate consulting and delivery leadership.
          </p>
        </div>

        <div className="faculty-vet-grid">
          {FACULTY_MEMBERS.filter((member) => variant === 'home' || !member.homeOnly).map((member) => (
            <article key={member.name} className="faculty-vet-card">
              <div className="faculty-vet-card-top">
                <div className="faculty-vet-avatar-frame">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="faculty-vet-avatar"
                    loading="lazy"
                  />
                </div>
                <div className="faculty-vet-identity">
                  <span className="faculty-vet-role">{member.role}</span>
                  <h3 className="faculty-vet-name">{member.name}</h3>
                  <p className="faculty-vet-qual">{member.qualifications}</p>
                </div>
              </div>

              <ul className="faculty-vet-bullets">
                {member.bullets.map((item) => (
                  <li key={item} className="faculty-vet-bullet">
                    {item}
                  </li>
                ))}
              </ul>

              <div className="faculty-vet-footer">
                <strong>{member.footerLabel}</strong>{' '}
                <span>{member.footerValue}</span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

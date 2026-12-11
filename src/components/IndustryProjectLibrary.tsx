import { Fragment, useRef, useState } from 'react';
import { industryProjects, type ProjectBlock, type ProjectDocument } from '../data/industryProjects';
import './IndustryProjectLibrary.css';

const projectPosters: Record<ProjectDocument['sector'], string> = {
  credit: 'banking',
  shopping: 'ecommerce',
  health: 'healthcare',
  insurance: 'insurance',
  retail: 'retail',
  telecom: 'telecom',
};

function DocumentBlock({ block }: { block: ProjectBlock }) {
  if ('heading' in block) return <h4>{block.heading}</h4>;
  if ('text' in block) return <p>{block.text}</p>;
  if ('items' in block) return <ul>{block.items.map((item, i) => <li key={i}>{item}</li>)}</ul>;

  const [headers, ...rows] = block.table;
  return (
    <div className="project-table" role="region" aria-label={headers.join(', ')} tabIndex={0}>
      <table>
        <thead><tr>{headers.map((label, i) => <th scope="col" key={i}>{label}</th>)}</tr></thead>
        <tbody>
          {rows.map(([label, ...cells], i) => (
            <tr key={i}>
              <th scope="row">{label}</th>
              {cells.map((text, j) => <td key={j}>{text}</td>)}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function sectionLabel(heading: string) {
  if (heading === 'Business outcomes') return 'Business outcomes';
  if (/salary/i.test(heading)) return 'Salary & growth';
  if (/career/i.test(heading)) return 'Career paths';
  if (/role of/i.test(heading)) return 'Data scientist role';
  if (/process/i.test(heading)) return 'Implementation';
  if (/why /i.test(heading)) return 'Skills & applications';
  if (/what you will achieve through this industry project/i.test(heading)) return 'Project outcomes';
  if (/project/i.test(heading)) return 'Industry projects';
  return 'Overview';
}

const learningPathLabel = 'End-to-end project learning path';
const sectionTargetSelector = '[data-project-section-target]';

export function IndustryProjectPortfolio({ landing = false }: { landing?: boolean }) {
  return (
    <>
      {landing ? (
        <header>
          <span className="af-eyebrow">Hands-On Industry Projects</span>
          <h2 className="af-sec-title">
            End-to-End <span className="af-italic af-accent-text">Production Projects.</span>
          </h2>
          <p>Choose an industry to explore its five projects, implementation steps and career paths.</p>
        </header>
      ) : (
        <div className="projects-header text-center">
          <span className="section-subtitle">Practical Portfolio</span>
          <h2 className="section-title">Industry Projects</h2>
          <div className="title-underline center" />
          <p className="projects-intro">Choose an industry to explore its five projects, implementation steps and career paths.</p>
        </div>
      )}
      <IndustryProjectLibrary />
    </>
  );
}

function IndustryProjectLibrary() {
  const [project, setProject] = useState<ProjectDocument | null>(null);
  const reader = useRef<HTMLDialogElement>(null);
  const body = useRef<HTMLDivElement>(null);

  const [active, setActive] = useState(0);
  const progress = useRef<HTMLDivElement>(null);
  const sectionLabels = project
    ? [...project.sections.map(({ heading }) => sectionLabel(heading)), learningPathLabel]
    : [];

  function goToSection(index: number) {
    const panel = body.current;
    if (!panel) return;
    const heading = panel.querySelectorAll<HTMLElement>(sectionTargetSelector)[index];
    if (!heading) return;
    heading.focus({ preventScroll: true });
    panel.scrollTo({ top: index === 0 ? 0 : heading.offsetTop - 24 });
  }

  function updatePosition() {
    const panel = body.current;
    if (!panel) return;
    const range = panel.scrollHeight - panel.clientHeight;
    const fraction = range > 0 ? panel.scrollTop / range : 0;
    if (progress.current) progress.current.style.transform = `scaleX(${fraction})`;
    const headings = panel.querySelectorAll<HTMLElement>(sectionTargetSelector);
    let current = 0;
    headings.forEach((heading, index) => {
      if (heading.offsetTop <= panel.scrollTop + 48) current = index;
    });
    setActive(fraction >= .999 && headings.length ? headings.length - 1 : current);
  }

  function openProject(document: ProjectDocument) {
    setActive(0);
    if (progress.current) progress.current.style.transform = 'scaleX(0)';
    setProject(document);
    reader.current?.showModal();
    if (body.current) body.current.scrollTop = 0;
  }

  return (
    <div className="project-library">
      {industryProjects.map(entry => (
        <button type="button" className="project-cover" data-sector={entry.sector} key={entry.title} aria-haspopup="dialog"
          onClick={() => openProject(entry)}>
          <img
            className="project-cover-poster"
            src={`/industry-posters/${projectPosters[entry.sector]}-cover.webp`}
            alt=""
            width={960}
            height={960}
            loading="lazy"
            decoding="async"
          />
          <span className="project-cover-title">{entry.title}</span>
          <span className="project-cover-intro">{entry.intro}</span>
          <span className="project-cover-link">View project details <span aria-hidden="true">→</span></span>
        </button>
      ))}
      <dialog ref={reader} className="project-reader" aria-labelledby="project-document-title"
        onClose={() => setProject(null)}>
        <div className="project-reader-tools">
          <span className="project-reader-name">{project?.title.split(' & AI Deployment')[0]}</span>
          <select aria-label="Jump to section" value={active} onChange={event => goToSection(Number(event.target.value))}>
            {sectionLabels.map((label, i) => (
              <option key={i} value={i}>{i + 1}. {label}</option>
            ))}
          </select>
          <button type="button" aria-label="Close project" onClick={() => reader.current?.close()}>×</button>
          <div ref={progress} className="project-progress" aria-hidden="true" />
        </div>
        <nav className="project-index" aria-label="Project sections">
          <strong>Contents</strong>
          {sectionLabels.map((label, index) => (
            <button type="button" key={index} aria-current={active === index ? 'location' : undefined}
              onClick={() => goToSection(index)}>
              <span>{String(index + 1).padStart(2, '0')}</span>{label}
            </button>
          ))}
        </nav>
        <div className="project-document" ref={body} tabIndex={0} onScroll={updatePosition}>
          <div className="project-masthead">
            <h2 id="project-document-title" className="project-reader-title">
              {project?.sector === 'credit'
                ? project.title.split(/ (?=Risk Analytics|Deployment Engineering)/).map((line, index) => (
                    <Fragment key={line}>{index > 0 && ' '}<span>{line}</span></Fragment>
                  ))
                : project?.title}
            </h2>
            <p>{project?.intro}</p>
          </div>
          {project?.sections.map(({ heading, blocks }, index) => (
            <section key={heading}>
              <h3 tabIndex={-1} data-project-section-target>
                <span>{String(index + 1).padStart(2, '0')}</span>
                {heading.replace(/^\d+\.\s*/, '')}
              </h3>
              {blocks.map((block, index) => <DocumentBlock key={index} block={block} />)}
            </section>
          ))}
          {project && (
            <section className="project-path">
              <h3 tabIndex={-1} data-project-section-target>
                <span>{String(project.sections.length + 1).padStart(2, '0')}</span>
                {learningPathLabel}
              </h3>
              <p>
                {project.learningPath.map((stage, index) => (
                  <span key={stage}>
                    {index > 0 && <span className="project-path-arrow"> → </span>}
                    {stage}
                  </span>
                ))}
              </p>
            </section>
          )}
        </div>
      </dialog>
    </div>
  );
}

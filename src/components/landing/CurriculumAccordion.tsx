import { useId, useState, type CSSProperties } from 'react';
import { useMediaQuery } from '../../hooks/useMediaQuery';

interface CurriculumPhase {
  id: string;
  title: string;
  color: string;
  shortLabel?: string;
  modules: { num: string; title: string; tools: string[]; topics: string[] }[];
}

export function CurriculumAccordion({ phases }: { phases: CurriculumPhase[] }) {
  const mobile = useMediaQuery('(max-width: 900px)');
  const groupId = useId();
  const [selected, setSelected] = useState(phases[0].id);
  const visible = mobile || selected === 'all' ? phases : phases.filter(phase => phase.id === selected);
  const filters = [
    { id: 'all', tag: 'Complete Syllabus', title: `All ${phases.reduce((sum, phase) => sum + phase.modules.length, 0)} Modules` },
    ...phases.map((phase, index) => ({
      id: phase.id,
      tag: `Phase ${index + 1} • ${phase.modules.length} ${phase.modules.length === 1 ? 'module' : 'modules'}`,
      title: phase.shortLabel ?? phase.title,
    })),
  ];

  return (
    <div className="af-curr-layout">
      {!mobile && (
        <aside className="af-curr-sidebar" aria-label="Curriculum phases">
          {filters.map(filter => (
            <button
              key={filter.id}
              type="button"
              className={`af-phase-nav-btn ${selected === filter.id ? 'is-active' : ''}`}
              aria-pressed={selected === filter.id}
              onClick={() => setSelected(filter.id)}
            >
              <span className="af-phase-nav-tag">{filter.tag}</span>
              <span className="af-phase-nav-title">{filter.title}</span>
            </button>
          ))}
        </aside>
      )}
      <div className="af-curr-panels" key={mobile ? 'mobile' : selected}>
        {visible.map(phase => {
          const Plate = mobile ? 'details' : 'div';
          const Header = mobile ? 'summary' : 'div';
          return (
            <Plate key={phase.id} className="af-phase-plate" style={{ '--p-color': phase.color } as CSSProperties}>
              <Header className="af-phase-plate-head">
                <span className="af-phase-label">
                  <span className="af-phase-badge">Phase {phases.indexOf(phase) + 1}</span>
                  {mobile && (
                    <span className="af-phase-count">
                      {phase.modules.length} {phase.modules.length === 1 ? 'module' : 'modules'}
                    </span>
                  )}
                  <span className="af-phase-title">{phase.title}</span>
                </span>
                {mobile && <span className="af-mod-toggle" aria-hidden="true" />}
              </Header>
              <div className="af-phase-modules">
                {phase.modules.map(module => (
                  <details
                      key={module.num}
                      className="af-mod-row"
                      name={mobile ? undefined : groupId}
                      open={!mobile && module.num === visible[0].modules[0].num}
                    >
                    <summary className="af-mod-trigger">
                      <span className="af-mod-num">{module.num}</span>
                      <span className="af-mod-head-main">
                        <span className="af-mod-title">{module.title}</span>
                        <span className="af-mod-tools">
                          {module.tools.map(tool => <span key={tool} className="af-mod-tool-chip">{tool}</span>)}
                        </span>
                      </span>
                      <span className="af-mod-toggle" aria-hidden="true" />
                    </summary>
                    <ul className="af-mod-topics">
                      {module.topics.map(topic => <li key={topic}>{topic}</li>)}
                    </ul>
                  </details>
                ))}
              </div>
            </Plate>
          );
        })}
      </div>
    </div>
  );
}

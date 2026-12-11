import type { ProjectDocument } from '../data/industryProjects';

type Sector = ProjectDocument['sector'];

const scenes = {
  credit: <g>
    <path fill="#e3bd84" d="M-64 55 0 20 64 55v6H-64z"/>
    <path fill="#fff5dc" d="M-48 52 0 27 48 52z"/>
    <circle cy="42" r="7" fill="#d19a54"/>
    {[-48,-16,16,48].map(x => <g key={x} transform={`translate(${x} 0)`}>
      <path fill="#fffbef" d="M-7 62H7v45H-7z"/><path fill="#c6d3df" d="M1 62H7v45H1z"/>
      <path stroke="#7894af" strokeWidth="5" d="M-10 64H10M-10 106H10"/>
    </g>)}
    <path stroke="#567493" strokeWidth="7" d="M-63 112H63M-70 120H70"/>
    <g transform="translate(51 95) scale(.58)"><Shield /></g>
  </g>,
  shopping: <g>
    <g transform="translate(-27 0) rotate(-6 0 110)">
      <path fill="#df9870" d="M-33 49H32L40 118H-41z"/>
      <path fill="#ffce9f" d="M-33 49H20L23 118H-41z"/>
      <path d="M-23 59V40a16 16 0 0 1 32 0v19" fill="none" stroke="#986247" strokeWidth="4"/>
    </g>
    <path fill="currentColor" d="M-9 69H54L64 121H-14z"/>
    <path fill="#fff" opacity=".3" d="M44 69H54L64 121H50z"/>
    <path d="M6 79V62a14 14 0 0 1 28 0v17" fill="none" stroke="currentColor" strokeWidth="4"/>
    <path fill="#fff5e6" d="M42 80h20l12 14-21 18-13-14z"/><circle cx="48" cy="87" r="3" fill="currentColor"/>
  </g>,
  health: <g>
    <path d="M-47 31h-10v22a26 26 0 0 0 52 0V31h-10" fill="none" stroke="#7b9fa9" strokeWidth="6" strokeLinecap="round"/>
    <path d="M-31 79v7a33 33 0 0 0 66 0V68" fill="none" stroke="currentColor" strokeWidth="8"/>
    <circle cx="35" cy="54" r="27" fill="currentColor"/><circle cx="35" cy="54" r="22" fill="#f7fffe"/>
    <path stroke="#da806b" strokeWidth="9" d="M22 54h26M35 41v26"/>
    <path stroke="currentColor" strokeWidth="9" strokeLinecap="round" d="M-48 31h3M-17 31h3"/>
  </g>,
  insurance: <g>
    <path fill="#fff9ec" d="M-56 72 0 30 56 72v48H-56z"/>
    <path fill="#d6d9dc" d="M0 30 56 72v48H0z"/>
    <path stroke="currentColor" strokeWidth="10" fill="none" d="M-68 81 0 27 68 81"/>
    <path fill="#b68262" d="M-37 120V85h22v35z"/>
    <g transform="translate(34 89) scale(.78)"><Shield /></g>
  </g>,
  retail: <g>
    <g transform="rotate(-12 0 80)">
      <rect x="-62" y="33" width="110" height="70" rx="9" fill="#9eabc8"/>
      <path stroke="#576889" strokeWidth="12" d="M-62 51H48"/>
    </g>
    <rect x="-45" y="56" width="113" height="68" rx="9" fill="currentColor"/>
    <path fill="#fff" opacity=".12" d="M0 56H59Q68 56 68 65V115Q68 124 59 124H-25z"/>
    <rect x="-32" y="72" width="19" height="14" rx="3" fill="#ffe2a7"/>
    <path stroke="#fff" strokeDasharray="14 5" strokeWidth="4" d="M-32 104H40"/>
    <circle cx="40" cy="78" r="10" fill="#ef9972"/><circle cx="50" cy="78" r="10" fill="#ffdb92" opacity=".85"/>
  </g>,
  telecom: <g fill="none" stroke="currentColor" strokeWidth="5" strokeLinecap="round">
    <path d="M-29 121 0 47 29 121M-18 100 12 80H-12L18 100H-18L15 120M18 100-15 120"/>
    {[20,35,50].map(r => <path key={r} opacity={1-r/85} d={`M${-r*.75} ${47-r*.67}a${r} ${r} 0 0 0 0 ${r*1.34}M${r*.75} ${47-r*.67}a${r} ${r} 0 0 1 0 ${r*1.34}`}/>)}
    <circle cy="47" r="10" fill="#e79861" stroke="#fff"/>
  </g>,
};

function Shield() {
  return <g><path fill="currentColor" d="M0-44Q18-31 39-28V-6Q39 28 0 48Q-39 28-39-6V-28Q-18-31 0-44"/>
    <path fill="none" stroke="white" strokeWidth="8" d="M-19 0-5 14 21-14"/></g>;
}

export function ProjectScene({ sector }: { sector: Sector }) {
  return (
    <svg aria-hidden="true" className="project-scene" viewBox="-280 0 560 150" fill="currentColor">
      <circle cx="1" cy="76" r="72" opacity=".065"/>
      <g opacity=".12">
        {[90,62,76,38,58,88,70,99,82,66,94,73,43,60,34,70,53,86].map((y,i) => (
          <g key={i} transform={`translate(${i*32-288} ${y})`}>
            <path d={`M0 0h29v${122-y}H0z`}/>
            <path stroke="white" strokeWidth="3" strokeDasharray="4 5" d={`M7 6V${118-y}M15 6V${118-y}M23 6V${118-y}`}/>
          </g>
        ))}
      </g>
      <ellipse cy="123" rx="90" ry="6" opacity=".12"/>
      {scenes[sector]}
    </svg>
  );
}

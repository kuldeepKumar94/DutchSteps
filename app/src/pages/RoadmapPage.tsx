import { roadmap } from '../data/learning';
import { RESOURCES } from '../constants/resources';
import { PageHeading } from '../components/PageHeading';

export function RoadmapPage() {
  return <div className="page-stack"><PageHeading eyebrow="THE BIG PICTURE" title="Your path to confident Dutch" description="Move forward when you can use a skill in real life, not only recognize the rule." />
    <div className="roadmap-list">{roadmap.map((phase, index) => <article className={`roadmap-card ${index === 0 ? 'current' : ''}`} key={phase.number}><div className="phase-number">{phase.number}</div><div className="phase-content"><div className="phase-heading"><div><span className="phase-tag">{phase.tag}</span><h2>{phase.title}</h2></div>{index === 0 && <span className="current-label">START HERE</span>}</div><p className="phase-body">{phase.body}</p><ul className="phase-list">{phase.items.map(item => <li key={item}>{item}</li>)}</ul><div className="phase-exit"><strong>Progress signal</strong><span>{phase.exit}</span></div></div></article>)}</div>
    <article className="brulingua-banner"><span className="platform-mark brulingua">B</span><div><p className="eyebrow">STRUCTURED PRACTICE</p><h2>Put Brulingua to work</h2><p>Try a placement check, then use a lesson for focused practice. Pair it with your own spoken or written output.</p><a className="button button-primary" href={RESOURCES.brulingua.home} target="_blank" rel="noreferrer">Open Brulingua ↗</a></div></article>
  </div>;
}

import { useMemo, useState, type FormEvent } from 'react';
import { localDateKey } from '../lib/date';
import { useLearningStore } from '../store/learningStore';
import { PageHeading } from '../components/PageHeading';
import { DEFAULTS, SESSION_FOCUS_OPTIONS, WEEKLY_TARGET_OPTIONS } from '../constants/app';

interface Props { notify: (message: string) => void; onLinkedInDraft: () => void; onClear: () => void; onExport: () => void; onImport: () => void }

export function ProgressPage({ notify, onLinkedInDraft, onClear, onExport, onImport }: Props) {
  const sessions = useLearningStore(state => state.sessions);
  const dailySkillLogs = useLearningStore(state => state.dailySkillLogs);
  const cards = useLearningStore(state => state.reviewCards);
  const target = useLearningStore(state => state.weeklyTarget);
  const addSession = useLearningStore(state => state.addSession);
  const removeSession = useLearningStore(state => state.removeSession);
  const addReviewCard = useLearningStore(state => state.addReviewCard);
  const rateReviewCard = useLearningStore(state => state.rateReviewCard);
  const setWeeklyTarget = useLearningStore(state => state.setWeeklyTarget);
  const today = localDateKey(new Date());
  const [focus, setFocus] = useState('Grammar');
  const [sessionDate, setSessionDate] = useState(today);
  const [minutes, setMinutes] = useState<number>(DEFAULTS.sessionMinutes);
  const [note, setNote] = useState('');
  const [error, setError] = useState('');
  const [next, setNext] = useState('');
  const [prompt, setPrompt] = useState('');
  const [answer, setAnswer] = useState('');
  const dueCards = cards.filter(card => card.dueDate <= today);
  const totalMinutes = sessions.reduce((sum, session) => sum + session.minutes, 0);
  const sortedSessions = useMemo(() => [...sessions].sort((a, b) => b.date.localeCompare(a.date)), [sessions]);
  const sortedSkillLogs = useMemo(() => [...dailySkillLogs].sort((a, b) => b.date.localeCompare(a.date) || b.updatedAt.localeCompare(a.updatedAt)), [dailySkillLogs]);

  const submitSession = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    addSession({ date: sessionDate || today, minutes, focus, note: note.trim(), error: error.trim(), next: next.trim() });
    setNote(''); setError(''); setNext('');
    notify('Session saved. Lekker bezig!');
  };

  const submitCard = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!prompt.trim() || !answer.trim()) return;
    addReviewCard(prompt.trim(), answer.trim());
    setPrompt(''); setAnswer('');
    notify('Recall card saved. Try to retrieve it tomorrow.');
  };

  return <div className="page-stack"><PageHeading eyebrow="YOUR CONSISTENCY BUILDS SKILL" title="Progress you can build on" description="Log what you practised, keep an eye on your rhythm, and save useful language for later." />
    <div className="progress-overview"><article className="overview-stat"><span className="overview-icon green">◷</span><div><strong>{sessions.length}</strong><span>practice sessions</span></div></article><article className="overview-stat"><span className="overview-icon orange">↗</span><div><strong>{totalMinutes}</strong><span>minutes invested</span></div></article><article className="overview-stat"><span className="overview-icon blue">↻</span><div><strong>{dueCards.length}</strong><span>recall cards due</span></div></article></div>
    <div className="progress-layout"><div className="progress-main">
      <section className="panel session-panel"><header className="panel-header"><div><p className="eyebrow">ADD A SESSION</p><h2>What did you work on?</h2></div><span className="panel-ornament">✳</span></header><form onSubmit={submitSession} className="form-stack"><div className="form-row"><label className="form-field">Date<input type="date" value={sessionDate} onChange={event => setSessionDate(event.target.value)} required /></label><label className="form-field">Minutes<input type="number" min="1" max="600" value={minutes} onChange={event => setMinutes(Number(event.target.value))} required /></label></div><label className="form-field">Focus<select value={focus} onChange={event => setFocus(event.target.value)}>{SESSION_FOCUS_OPTIONS.map(option => <option key={option}>{option}</option>)}</select></label><label className="form-field">What did you do?<textarea rows={3} value={note} onChange={event => setNote(event.target.value)} placeholder="e.g. Read a short article and retold it aloud" /></label><div className="form-row"><label className="form-field">Error or new phrase<input value={error} onChange={event => setError(event.target.value)} placeholder="A pattern to revisit" /></label><label className="form-field">Next focus<input value={next} onChange={event => setNext(event.target.value)} placeholder="One small next step" /></label></div><button className="button button-primary" type="submit">Save session <span>→</span></button></form></section>
      <section className="panel review-deck-panel"><header className="panel-header"><div><p className="eyebrow">SPACED RECALL</p><h2>Make useful language stick</h2></div><span className="completion-pill">{dueCards.length} due</span></header><p className="subtle">Save a phrase or grammar cue. Try to retrieve it before checking the answer.</p>{dueCards.length > 0 ? <div className="review-list">{dueCards.slice(0, 5).map(card => <details className="review-card" key={card.id}><summary><span>{card.prompt}</span><span className="review-chevron">＋</span></summary><p>{card.answer}</p><div className="review-actions"><button className="button button-quiet" onClick={() => rateReviewCard(card.id, false)}>Not yet · tomorrow</button><button className="button button-primary" onClick={() => rateReviewCard(card.id, true)}>Remembered ✓</button></div></details>)}</div> : <div className="empty-state">{cards.length ? 'You are clear for today. Your saved cards will return when due.' : 'Your deck is empty. Save your first useful phrase below.'}</div>}
        <form className="recall-form" onSubmit={submitCard}><label className="form-field">Prompt<input value={prompt} onChange={event => setPrompt(event.target.value)} placeholder="e.g. Make a sentence with hoewel" required /></label><label className="form-field">Answer or example<textarea rows={2} value={answer} onChange={event => setAnswer(event.target.value)} placeholder="e.g. Hoewel het regent, ga ik wandelen." required /></label><button className="button button-outline" type="submit">＋ Add to recall deck</button></form></section>
      <section className="panel history-panel"><header className="panel-header"><div><p className="eyebrow">RECENT ACTIVITY</p><h2>Your practice history</h2></div><span className="completion-pill">{sessions.length} entries</span></header>{sortedSessions.length ? <div className="session-history">{sortedSessions.slice(0, 30).map(session => <article className="session-entry" key={session.id}><div className="session-date-chip">{new Date(`${session.date}T00:00:00`).toLocaleDateString(undefined, { month: 'short', day: '2-digit' })}</div><div className="session-entry-main"><div className="session-entry-title"><h3>{session.focus}</h3><span>{session.minutes} min</span></div>{session.note && <p>{session.note}</p>}{session.error && <p><strong>Revisit:</strong> {session.error}</p>}{session.next && <p><strong>Next:</strong> {session.next}</p>}</div><button className="delete-session" onClick={() => { removeSession(session.id); notify('Session removed.'); }} aria-label={`Delete ${session.focus} session`}>×</button></article>)}</div> : <div className="empty-state">Your first logged session will show up here.</div>}</section>
      <section className="panel history-panel"><header className="panel-header"><div><p className="eyebrow">DAILY SKILL LOG</p><h2>Check-ins by day</h2></div><span className="completion-pill">{dailySkillLogs.length} records</span></header><p className="subtle">Each date and skill keeps its latest on/off state. Undoing a check-in leaves the record here.</p>{sortedSkillLogs.length ? <div className="session-history">{sortedSkillLogs.slice(0, 40).map(log => <article className="session-entry" key={`${log.date}-${log.skill}`}><div className="session-date-chip">{new Date(`${log.date}T00:00:00`).toLocaleDateString(undefined, { month: 'short', day: '2-digit' })}</div><div className="session-entry-main"><div className="session-entry-title"><h3>{log.skill}</h3><span>{log.minutes} min · {log.completed ? 'Done' : 'Undone'}</span></div><p>Last changed {new Date(log.updatedAt).toLocaleString()}</p></div><span className={`skill-status ${log.completed ? '' : 'muted'}`}>{log.completed ? '✓' : '○'}</span></article>)}</div> : <div className="empty-state">Your daily skill check-ins will appear here.</div>}</section>
    </div><aside className="progress-side"><section className="panel target-panel"><p className="eyebrow">WEEKLY RHYTHM</p><h2>Set a kind target</h2><p className="subtle">Consistency beats cramming. Choose a goal that fits an ordinary week.</p><label className="form-field">Sessions per week<select value={target} onChange={event => setWeeklyTarget(Number(event.target.value))}>{WEEKLY_TARGET_OPTIONS.map(value => <option key={value}>{value}</option>)}</select></label><div className="target-display"><strong>{target}</strong><span>sessions<br />this week</span></div></section>
      <section className="panel data-panel"><p className="eyebrow">YOUR DATA & PROJECT</p><h2>Keep your progress portable</h2><p className="subtle">Progress stays in this browser. Export a backup before changing devices or hosting origins.</p><button className="button button-outline" onClick={onExport}>↓ Export progress</button><button className="button button-quiet" onClick={onImport}>↑ Import a backup</button><div className="data-divider" /><p className="eyebrow">SHARE THE PROJECT</p><h2>AI-assisted, learner-led</h2><p className="subtle">Prepare a LinkedIn post about Dutch Steps and review it before publishing.</p><button className="button button-outline" onClick={onLinkedInDraft}>Prepare a LinkedIn draft ↗</button><button className="danger-link" onClick={onClear}>Clear saved data</button></section>
      <section className="panel privacy-panel"><span className="privacy-icon">⌂</span><div><h3>Your data stays close</h3><p>Saved in this browser, with JSON import and export for backups. No account or server sync is configured.</p></div></section>
    </aside></div>
  </div>;
}

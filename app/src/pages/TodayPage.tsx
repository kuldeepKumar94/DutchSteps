import { useMemo, useState } from 'react';
import { topics } from '../data/learning';
import { localDateKey } from '../lib/date';
import { getPlatformStats } from '../lib/activity';
import { useLearningStore } from '../store/learningStore';
import { PageHeading } from '../components/PageHeading';
import { createCoachPrompt } from '../lib/coach';
import { DAILY_PRACTICE, DEFAULTS, HABIT_PLATFORMS, HABIT_PLATFORM_GLYPHS } from '../constants/app';
import { FREE_RESOURCE_LINKS, HABIT_PLATFORM_RESOURCES, RESOURCES } from '../constants/resources';

interface Props { notify: (message: string) => void; onNavigate: (page: 'grammar' | 'roadmap' | 'progress') => void }

export function TodayPage({ notify, onNavigate }: Props) {
  const sessions = useLearningStore(state => state.sessions);
  const quickLog = useLearningStore(state => state.quickLog);
  const dailySkillLogs = useLearningStore(state => state.dailySkillLogs);
  const toggleDailySkill = useLearningStore(state => state.toggleDailySkill);
  const chapterStatus = useLearningStore(state => state.chapterStatus);
  const reviewCards = useLearningStore(state => state.reviewCards);
  const target = useLearningStore(state => state.weeklyTarget);
  const [minutes, setMinutes] = useState<number>(DEFAULTS.todayPlatformMinutes);
  const [coachPrompt, setCoachPrompt] = useState('');
  const [coachKind, setCoachKind] = useState<'drill' | 'writing'>('drill');
  const today = localDateKey(new Date());
  const todayCount = DAILY_PRACTICE.filter(item => dailySkillLogs.find(log => log.date === today && log.skill === item.focus)?.completed
    ?? sessions.some(session => session.date === today && session.focus === item.focus)).length;
  const weekSessions = useMemo(() => {
    const monday = new Date();
    monday.setHours(0, 0, 0, 0);
    monday.setDate(monday.getDate() - (monday.getDay() + 6) % 7);
    return sessions.filter(session => new Date(`${session.date}T00:00:00`) >= monday).length;
  }, [sessions]);
  const dueCount = reviewCards.filter(card => card.dueDate <= today).length;
  const focusTopic = topics.findIndex((_, index) => (chapterStatus[index] ?? DEFAULTS.topicStatus) !== 'secure');
  const dateLabel = new Intl.DateTimeFormat(undefined, { weekday: 'long', month: 'long', day: 'numeric' }).format(new Date());

  const log = (focus: string, duration: number) => {
    const success = quickLog(focus, duration);
    notify(success ? `${focus} logged. Lekker bezig!` : `${focus} is already logged today.`);
  };

  const toggleSkill = (focus: (typeof DAILY_PRACTICE)[number]['focus'], duration: number) => {
    const completed = toggleDailySkill(today, focus, duration);
    notify(completed ? `${focus} marked done. Lekker bezig!` : `${focus} unchecked. You can log it again when ready.`);
  };

  const prepareCoach = async (kind: 'drill' | 'writing') => {
    setCoachKind(kind);
    const prompt = createCoachPrompt(useLearningStore.getState(), kind);
    setCoachPrompt(prompt);
    try {
      await navigator.clipboard.writeText(prompt);
      notify('AI coach prompt copied. Paste it into your learning chat.');
    } catch {
      notify('Prompt ready below. Select and copy it into your learning chat.');
    }
  };

  return <div className="page-stack">
    <PageHeading eyebrow={dateLabel.toUpperCase()} title="A little Dutch, every day." description="A focused four-skill routine. Start with one story and make it your own." aside="B1 → B2" />
    <section className="today-layout">
      <div className="today-primary">
        <article className="story-card">
          <div className="story-art" aria-hidden="true"><span className="art-sun" /><span className="art-block block-one" /><span className="art-block block-two" /><span className="art-water" /><span className="art-label">BRUSSEL / BRUXELLES</span></div>
          <div className="story-copy"><span className="card-kicker">TODAY’S STORY · {DAILY_PRACTICE[0].minutes} MIN</span><h2>Read one story from Brussels</h2><p>Pick a current easy-Dutch story. Use the same story to practise listening, speaking, and writing.</p><div className="story-links"><a className="button button-primary" href={RESOURCES.bruzz.dutchStories} target="_blank" rel="noreferrer">Open BRUZZ <span>↗</span></a><a className="text-link" href={RESOURCES.bruzz.englishContext} target="_blank" rel="noreferrer">English context ↗</a></div></div>
        </article>
        <section className="panel skill-panel">
          <header className="panel-header"><div><p className="eyebrow">YOUR DAILY PRACTICE</p><h2>Four skills, one story</h2></div><span className="completion-pill">{todayCount} / 4 done</span></header>
          <div className="daily-progress"><span style={{ width: `${todayCount * 25}%` }} /></div>
          <div className="skill-list">{DAILY_PRACTICE.map((item, index) => {
            const done = dailySkillLogs.find(log => log.date === today && log.skill === item.focus)?.completed
              ?? sessions.some(session => session.date === today && session.focus === item.focus);
            return <article key={item.focus} className={`skill-row ${done ? 'is-done' : ''}`}><span className="skill-index">{String(index + 1).padStart(2, '0')}</span><div className="skill-copy"><div><h3>{item.label}</h3><span>{item.minutes} min</span></div><p>{item.instruction}</p>{item.focus === 'Listening' && <a className="inline-resource" href={RESOURCES.bruzz.listening} target="_blank" rel="noreferrer">Find BRUZZ audio ↗</a>}</div><span className="skill-status">{done ? 'Done ✓' : 'Next'}</span><button className="log-button" aria-pressed={done} onClick={() => toggleSkill(item.focus, item.minutes)}>{done ? 'Undo' : 'Log'}</button></article>;
          })}</div>
        </section>
        <nav className="free-resource-strip" aria-label="More free Dutch practice">{FREE_RESOURCE_LINKS.map(resource => <a key={resource.id} href={resource.href} target="_blank" rel="noreferrer">{resource.label} · {resource.description} ↗</a>)}</nav>
      </div>
      <aside className="today-aside">
        <article className="panel rhythm-card"><div className="panel-header"><div><p className="eyebrow">THIS WEEK</p><h2>Your rhythm</h2></div><span className="rhythm-icon">↗</span></div><div className="rhythm-number"><strong>{weekSessions}</strong><span>of {target} sessions</span></div><div className="rhythm-bar"><span style={{ width: `${Math.min(100, weekSessions / Math.max(1, target) * 100)}%` }} /></div><p className="panel-note">{weekSessions >= target ? 'A strong week. Keep next week kind, too.' : weekSessions ? 'Nice momentum. One small session at a time.' : 'Start with one short session this week.'}</p><button className="quiet-link" onClick={() => onNavigate('progress')}>See your progress <span>→</span></button></article>
        <article className="panel habit-card"><div className="panel-header"><div><p className="eyebrow">YOUR EXTERNAL PRACTICE</p><h2>Keep the streak alive</h2></div><span className="flame">✳</span></div><label className="minutes-control">Minutes practised<input aria-label="Minutes practised" type="number" min="1" max="600" value={minutes} onChange={event => setMinutes(Number(event.target.value))} /></label>
          {HABIT_PLATFORMS.map(platform => {
            const stats = getPlatformStats(sessions, platform);
            return <div className="habit-row" key={platform}><div className="habit-row-title"><span className={`platform-mark ${platform.toLowerCase()}`}>{HABIT_PLATFORM_GLYPHS[platform]}</span><div><strong>{platform}</strong><a href={HABIT_PLATFORM_RESOURCES[platform].home} target="_blank" rel="noreferrer">Open and practise ↗</a></div></div><div className="habit-stats"><div><strong>{stats.current}</strong><span>day streak</span></div><div><strong>{stats.best}</strong><span>best streak</span></div><div><strong>{stats.weekMinutes}</strong><span>min this week</span></div></div><p className="habit-total">{stats.totalMinutes} minutes logged in total</p><button className={`habit-log ${stats.loggedToday ? 'logged' : ''}`} disabled={stats.loggedToday} onClick={() => log(platform, minutes)}>{stats.loggedToday ? 'Checked in today ✓' : 'Log my practice'}</button></div>;
          })}
          <p className="fine-print">Manual check-ins only; these services do not send activity data to Dutch Steps.</p>
        </article>
        <article className="next-card"><span className="next-icon">{focusTopic < 0 ? '✓' : String(focusTopic + 1).padStart(2, '0')}</span><div><p className="eyebrow">YOUR NEXT GRAMMAR STEP</p><h3>{focusTopic < 0 ? 'You marked every topic secure' : topics[focusTopic].title}</h3><p>{focusTopic < 0 ? 'Review a topic when it starts to feel rusty.' : `Nedaca booklet · pages ${topics[focusTopic].pages}`}</p><button className="quiet-link" onClick={() => onNavigate('grammar')}>Open grammar map →</button></div></article>
        {dueCount > 0 && <button className="recall-nudge" onClick={() => onNavigate('progress')}><span>↻</span><strong>{dueCount} recall {dueCount === 1 ? 'card' : 'cards'} ready</strong><small>Practise bringing it to mind</small></button>}
        <details className="coach-card"><summary><span className="coach-spark">✦</span><span><strong>Ask your AI coach</strong><small>Use your learning history to focus practice</small></span><b>＋</b></summary><div className="coach-actions"><button className="button button-primary" onClick={() => prepareCoach('drill')}>10-min practice</button><button className="button button-outline" onClick={() => prepareCoach('writing')}>Writing feedback</button></div>{coachPrompt && <div className="coach-prompt"><span>{coachKind === 'drill' ? 'PRACTICE PROMPT' : 'WRITING PROMPT'}</span><pre>{coachPrompt}</pre><button className="quiet-link" onClick={() => navigator.clipboard?.writeText(coachPrompt).then(() => notify('Prompt copied.')).catch(() => notify('Select the prompt text to copy it.'))}>Copy prompt ↗</button></div>}<p className="fine-print">Your progress stays in this browser until you choose to paste this prompt elsewhere.</p></details>
        <button className="resource-mini" onClick={() => onNavigate('roadmap')}><span>☷</span><span><strong>View your learning path</strong><small>Four steps from B1 to confident Dutch</small></span><b>→</b></button>
      </aside>
    </section>
  </div>;
}

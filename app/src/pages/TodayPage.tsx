import { useMemo, useState } from 'react';
import { PageHeading } from '../components/PageHeading';
import { SpeakingWorkout } from '../components/SpeakingWorkout';
import { DAILY_PRACTICE, DEFAULTS, HABIT_PLATFORMS, HABIT_PLATFORM_GLYPHS } from '../constants/app';
import { FREE_RESOURCE_LINKS, HABIT_PLATFORM_RESOURCES, RESOURCES } from '../constants/resources';
import { topics } from '../data/learning';
import { createCoachPrompt } from '../lib/coach';
import { getPlatformStats } from '../lib/activity';
import { localDateKey } from '../lib/date';
import { useLearningStore } from '../store/learningStore';

interface Props {
  notify: (message: string) => void;
  onNavigate: (page: 'grammar' | 'roadmap' | 'progress') => void;
}

export function TodayPage({ notify, onNavigate }: Props) {
  const sessions = useLearningStore(state => state.sessions);
  const quickLog = useLearningStore(state => state.quickLog);
  const dailySkillLogs = useLearningStore(state => state.dailySkillLogs);
  const toggleDailySkill = useLearningStore(state => state.toggleDailySkill);
  const chapterStatus = useLearningStore(state => state.chapterStatus);
  const reviewCards = useLearningStore(state => state.reviewCards);
  const target = useLearningStore(state => state.weeklyTarget);
  const [minutes, setMinutes] = useState<number>(DEFAULTS.todayPlatformMinutes);
  const [writingPrompt, setWritingPrompt] = useState('');
  const today = localDateKey(new Date());
  const completedSkills = DAILY_PRACTICE.filter(item => dailySkillLogs.find(log => log.date === today && log.skill === item.focus)?.completed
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

  const logPlatform = (focus: string, duration: number) => {
    const success = quickLog(focus, duration);
    notify(success ? `${focus} logged. Lekker bezig!` : `${focus} is already logged today.`);
  };

  const toggleSkill = (focus: (typeof DAILY_PRACTICE)[number]['focus'], duration: number) => {
    const completed = toggleDailySkill(today, focus, duration);
    notify(completed ? `${focus} marked done. Lekker bezig!` : `${focus} unchecked.`);
  };

  const prepareWritingCoach = async () => {
    const prompt = createCoachPrompt(useLearningStore.getState(), 'writing');
    setWritingPrompt(prompt);
    try {
      await navigator.clipboard.writeText(prompt);
      notify('Writing coach prompt copied. Paste it into your learning chat.');
    } catch {
      notify('Writing prompt ready below. Select and copy it into your learning chat.');
    }
  };

  return <div className="page-stack">
    <PageHeading eyebrow={dateLabel.toUpperCase()} title="Speak Dutch with confidence." description="One useful topic. One grammar target. Ten minutes of spoken Dutch." aside="B1 → B2" />
    <section className="today-layout">
      <div className="today-primary">
        <SpeakingWorkout notify={notify} onOpenGrammar={() => onNavigate('grammar')} />

        <details className="panel supporting-skills">
          <summary className="supporting-skills-summary">
            <span><span className="eyebrow">SUPPORTING PRACTICE</span><strong>Keep all four skills moving</strong><small>Reading, listening, speaking, and writing</small></span>
            <span className="completion-pill">{completedSkills} / 4</span>
          </summary>
          <div className="daily-progress"><span style={{ width: `${completedSkills * 25}%` }} /></div>
          <div className="skill-list">{DAILY_PRACTICE.map((item, index) => {
            const done = dailySkillLogs.find(log => log.date === today && log.skill === item.focus)?.completed
              ?? sessions.some(session => session.date === today && session.focus === item.focus);
            return <article key={item.focus} className={`skill-row ${done ? 'is-done' : ''}`}>
              <span className="skill-index">{String(index + 1).padStart(2, '0')}</span>
              <div className="skill-copy"><div><h3>{item.label}</h3><span>{item.minutes} min</span></div><p>{item.instruction}</p>
                {item.focus === 'Reading' && <a className="inline-resource" href={RESOURCES.bruzz.dutchStories} target="_blank" rel="noreferrer">Choose a BRUZZ story ↗</a>}
                {item.focus === 'Listening' && <a className="inline-resource" href={RESOURCES.bruzz.listening} target="_blank" rel="noreferrer">Find BRUZZ audio ↗</a>}
              </div>
              <span className="skill-status">{done ? 'Done ✓' : 'Next'}</span>
              <button className="log-button" aria-pressed={done} onClick={() => toggleSkill(item.focus, item.minutes)}>{done ? 'Undo' : 'Log'}</button>
            </article>;
          })}</div>
          <div className="supporting-story"><p>One topic can feed every skill. Read a short story, listen to a clip, retell it aloud, then write three sentences.</p><a className="text-link" href={RESOURCES.bruzz.englishContext} target="_blank" rel="noreferrer">Open English context ↗</a></div>
        </details>

        <nav className="free-resource-strip" aria-label="Free Dutch practice resources">{FREE_RESOURCE_LINKS.map(resource => <a key={resource.id} href={resource.href} target="_blank" rel="noreferrer">{resource.label} · {resource.description} ↗</a>)}</nav>
      </div>

      <aside className="today-aside">
        <article className="panel rhythm-card"><div className="panel-header"><div><p className="eyebrow">THIS WEEK</p><h2>Your speaking rhythm</h2></div><span className="rhythm-icon">↗</span></div><div className="rhythm-number"><strong>{weekSessions}</strong><span>of {target} sessions</span></div><div className="rhythm-bar"><span style={{ width: `${Math.min(100, weekSessions / Math.max(1, target) * 100)}%` }} /></div><p className="panel-note">{weekSessions >= target ? 'A strong week. Keep next week kind, too.' : weekSessions ? 'Nice momentum. Keep your answers short and regular.' : 'Start with one spoken answer today.'}</p><button className="quiet-link" onClick={() => onNavigate('progress')}>See your progress <span>→</span></button></article>

        <article className="next-card"><span className="next-icon">{focusTopic < 0 ? '✓' : String(focusTopic + 1).padStart(2, '0')}</span><div><p className="eyebrow">GRAMMAR TO SAY OUT LOUD</p><h3>{focusTopic < 0 ? 'Choose a topic to maintain' : topics[focusTopic].title}</h3><p>{focusTopic < 0 ? 'Pick one grammar pattern and use it in your next conversation.' : `Nedaca booklet · pages ${topics[focusTopic].pages}`}</p><button className="quiet-link" onClick={() => onNavigate('grammar')}>Open grammar map →</button></div></article>

        <article className="panel habit-card"><div className="panel-header"><div><p className="eyebrow">EXTRA DAILY INPUT</p><h2>Keep your streaks alive</h2></div><span className="flame">✳</span></div><label className="minutes-control">Minutes practised<input aria-label="Minutes practised" type="number" min="1" max="600" value={minutes} onChange={event => setMinutes(Number(event.target.value))} /></label>
          {HABIT_PLATFORMS.map(platform => {
            const stats = getPlatformStats(sessions, platform);
            return <div className="habit-row" key={platform}><div className="habit-row-title"><span className={`platform-mark ${platform.toLowerCase()}`}>{HABIT_PLATFORM_GLYPHS[platform]}</span><div><strong>{platform}</strong><a href={HABIT_PLATFORM_RESOURCES[platform].home} target="_blank" rel="noreferrer">Open and practise ↗</a></div></div><div className="habit-stats"><div><strong>{stats.current}</strong><span>day streak</span></div><div><strong>{stats.best}</strong><span>best streak</span></div><div><strong>{stats.weekMinutes}</strong><span>min this week</span></div></div><p className="habit-total">{stats.totalMinutes} minutes logged in total</p><button className={`habit-log ${stats.loggedToday ? 'logged' : ''}`} disabled={stats.loggedToday} onClick={() => logPlatform(platform, minutes)}>{stats.loggedToday ? 'Checked in today ✓' : 'Log my practice'}</button></div>;
          })}
          <p className="fine-print">Manual check-ins only; these services do not send activity data to Dutch Steps.</p>
        </article>

        {dueCount > 0 && <button className="recall-nudge" onClick={() => onNavigate('progress')}><span>↻</span><strong>{dueCount} recall {dueCount === 1 ? 'card' : 'cards'} ready</strong><small>Practise bringing it to mind</small></button>}
        <details className="coach-card"><summary><span className="coach-spark">✦</span><span><strong>Writing coach</strong><small>Review a short text after speaking practice</small></span><b>＋</b></summary><div className="coach-actions"><button className="button button-outline" onClick={() => void prepareWritingCoach()}>Prepare writing feedback</button></div>{writingPrompt && <div className="coach-prompt"><span>WRITING PROMPT</span><pre>{writingPrompt}</pre><button className="quiet-link" onClick={() => navigator.clipboard?.writeText(writingPrompt).then(() => notify('Prompt copied.')).catch(() => notify('Select the prompt text to copy it.'))}>Copy prompt ↗</button></div>}<p className="fine-print">Choose whether to paste your prompt and writing into an AI assistant.</p></details>
        <button className="resource-mini" onClick={() => onNavigate('roadmap')}><span>☷</span><span><strong>View your learning path</strong><small>Speaking confidence and grammar, step by step</small></span><b>→</b></button>
      </aside>
    </section>
  </div>;
}

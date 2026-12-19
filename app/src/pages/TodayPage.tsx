import { useMemo, useState } from 'react';
import { DailyPractice } from '../components/DailyPractice';
import { PageHeading } from '../components/PageHeading';
import { DEFAULTS, HABIT_PLATFORMS, HABIT_PLATFORM_GLYPHS } from '../constants/app';
import { HABIT_PLATFORM_RESOURCES } from '../constants/resources';
import { getPlatformStats } from '../lib/activity';
import { useLearningStore } from '../store/learningStore';

interface Props {
  notify: (message: string) => void;
  onNavigate: (page: 'grammar' | 'roadmap' | 'progress') => void;
}

export function TodayPage({ notify, onNavigate }: Props) {
  const sessions = useLearningStore(state => state.sessions);
  const quickLog = useLearningStore(state => state.quickLog);
  const target = useLearningStore(state => state.weeklyTarget);
  const [minutes, setMinutes] = useState<number>(DEFAULTS.todayPlatformMinutes);
  const weekSessions = useMemo(() => {
    const monday = new Date();
    monday.setHours(0, 0, 0, 0);
    monday.setDate(monday.getDate() - (monday.getDay() + 6) % 7);
    return sessions.filter(session => new Date(`${session.date}T00:00:00`) >= monday).length;
  }, [sessions]);
  const dateLabel = new Intl.DateTimeFormat(undefined, { weekday: 'long', month: 'long', day: 'numeric' }).format(new Date());

  const logPlatform = (focus: string, duration: number) => {
    const success = quickLog(focus, duration);
    notify(success ? `${focus} logged. Lekker bezig!` : `${focus} is already logged today.`);
  };

  return <div className="page-stack">
    <PageHeading eyebrow={dateLabel.toUpperCase()} title="Today’s Dutch, in four skills." description="Read, listen, speak, and write around one topic. Fluency and grammar awareness are the goals." aside="B1 → B2" />
    <div className="daily-layout">
      <main className="daily-main">
        <DailyPractice notify={notify} onOpenGrammar={() => onNavigate('grammar')} onOpenProgress={() => onNavigate('progress')} />
      </main>
      <aside className="today-aside">
        <article className="panel rhythm-card"><div className="panel-header"><div><p className="eyebrow">THIS WEEK</p><h2>Your practice rhythm</h2></div><span className="rhythm-icon">↗</span></div><div className="rhythm-number"><strong>{weekSessions}</strong><span>of {target} sessions</span></div><div className="rhythm-bar"><span style={{ width: `${Math.min(100, weekSessions / Math.max(1, target) * 100)}%` }} /></div><p className="panel-note">{weekSessions >= target ? 'A strong week. Keep next week kind, too.' : weekSessions ? 'Nice momentum. Keep all four skills in rotation.' : 'Start with one short activity today.'}</p><button className="quiet-link" onClick={() => onNavigate('progress')}>See your progress <span>→</span></button></article>

        <article className="panel habit-card"><div className="panel-header"><div><p className="eyebrow">EXTRA DAILY INPUT</p><h2>Keep your streaks alive</h2></div><span className="flame">✳</span></div><label className="minutes-control">Minutes practised<input aria-label="Minutes practised" type="number" min="1" max="600" value={minutes} onChange={event => setMinutes(Number(event.target.value))} /></label>
          {HABIT_PLATFORMS.map(platform => {
            const stats = getPlatformStats(sessions, platform);
            return <div className="habit-row" key={platform}><div className="habit-row-title"><span className={`platform-mark ${platform.toLowerCase()}`}>{HABIT_PLATFORM_GLYPHS[platform]}</span><div><strong>{platform}</strong><a href={HABIT_PLATFORM_RESOURCES[platform].home} target="_blank" rel="noreferrer">Open and practise ↗</a></div></div><div className="habit-stats"><div><strong>{stats.current}</strong><span>day streak</span></div><div><strong>{stats.best}</strong><span>best streak</span></div><div><strong>{stats.weekMinutes}</strong><span>min this week</span></div></div><p className="habit-total">{stats.totalMinutes} minutes logged in total</p><button className={`habit-log ${stats.loggedToday ? 'logged' : ''}`} disabled={stats.loggedToday} onClick={() => logPlatform(platform, minutes)}>{stats.loggedToday ? 'Checked in today ✓' : 'Log my practice'}</button></div>;
          })}
          <p className="fine-print">Manual check-ins only; these services do not send activity data to Dutch Steps.</p>
        </article>

        <article className="next-card"><span className="next-icon">Aa</span><div><p className="eyebrow">GRAMMAR SUPPORTS EVERY SKILL</p><h3>Notice it. Use it. Correct it.</h3><p>Connect grammar to what you read, hear, say, and write.</p><button className="quiet-link" onClick={() => onNavigate('grammar')}>Open grammar map →</button></div></article>
        <button className="resource-mini" onClick={() => onNavigate('roadmap')}><span>☷</span><span><strong>View your learning path</strong><small>Build fluency and grammar awareness together</small></span><b>→</b></button>
      </aside>
    </div>
  </div>;
}

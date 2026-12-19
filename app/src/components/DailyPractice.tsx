import { useState } from 'react';
import { DAILY_PRACTICE, DEFAULTS, LEARNING_GOALS } from '../constants/app';
import { RESOURCES } from '../constants/resources';
import { speakingChallenges, speakingGrammarCues, topics } from '../data/learning';
import { createCoachPrompt } from '../lib/coach';
import { localDateKey } from '../lib/date';
import { useLearningStore } from '../store/learningStore';

interface Props {
  notify: (message: string) => void;
  onOpenGrammar: () => void;
  onOpenProgress: () => void;
}

export function DailyPractice({ notify, onOpenGrammar, onOpenProgress }: Props) {
  const sessions = useLearningStore(state => state.sessions);
  const dailySkillLogs = useLearningStore(state => state.dailySkillLogs);
  const toggleDailySkill = useLearningStore(state => state.toggleDailySkill);
  const logDailySkill = useLearningStore(state => state.logDailySkill);
  const chapterStatus = useLearningStore(state => state.chapterStatus);
  const setTopicStatus = useLearningStore(state => state.setTopicStatus);
  const [selectedTopic, setSelectedTopic] = useState<number | null>(null);
  const [sentence, setSentence] = useState('');
  const [correction, setCorrection] = useState('');
  const [coachPrompt, setCoachPrompt] = useState('');
  const today = localDateKey(new Date());
  const suggestedTopic = topics.findIndex((_, index) => (chapterStatus[index] ?? DEFAULTS.topicStatus) !== 'secure');
  const topicIndex = selectedTopic ?? Math.max(0, suggestedTopic);
  const grammarTarget = topics[topicIndex]?.title ?? 'Sentence structure';
  const grammarCue = speakingGrammarCues[grammarTarget] ?? 'Use the pattern accurately in three connected sentences.';
  const dayNumber = Math.floor(Date.parse(`${today}T00:00:00Z`) / 86_400_000);
  const challenge = speakingChallenges[dayNumber % speakingChallenges.length];
  const completedSkills = DAILY_PRACTICE.filter(item => dailySkillLogs.find(log => log.date === today && log.skill === item.focus)?.completed
    ?? sessions.some(session => session.date === today && session.focus === item.focus)).length;
  const totalMinutes = DAILY_PRACTICE.reduce((sum, item) => sum + item.minutes, 0);

  const getDone = (focus: (typeof DAILY_PRACTICE)[number]['focus']) => dailySkillLogs.find(log => log.date === today && log.skill === focus)?.completed
    ?? sessions.some(session => session.date === today && session.focus === focus);

  const markPractised = (focus: (typeof DAILY_PRACTICE)[number]['focus'], minutes: number) => {
    if (getDone(focus)) {
      toggleDailySkill(today, focus, minutes);
      notify(`${focus} check-in undone.`);
      return;
    }
    const note = focus === 'Speaking'
      ? `${challenge.title} · ${grammarTarget}${sentence.trim() ? `\nSentence: ${sentence.trim()}` : ''}`
      : `${focus} practice · ${challenge.title} · Grammar target: ${grammarTarget}`;
    logDailySkill(today, focus, minutes, {
      note,
      error: focus === 'Speaking' ? correction.trim() : '',
      next: focus === 'Speaking' ? `Use ${grammarTarget} in another conversation.` : '',
    });
    if ((chapterStatus[topicIndex] ?? DEFAULTS.topicStatus) === 'new') setTopicStatus(topicIndex, 'practising');
    notify(`${focus} logged. Lekker bezig!`);
  };

  const copyCoachPrompt = async (kind: 'speaking' | 'writing') => {
    const prompt = createCoachPrompt(useLearningStore.getState(), kind, {
      scenario: challenge.prompt,
      grammarTarget: `${grammarTarget}. ${grammarCue}`,
    });
    setCoachPrompt(prompt);
    try {
      await navigator.clipboard.writeText(prompt);
      notify(kind === 'speaking' ? 'Voice coach prompt copied. Practise this topic aloud.' : 'Writing coach prompt copied. Use it after your short text.');
    } catch {
      notify('Your coach prompt is ready below to copy.');
    }
  };

  return <>
    <section className="learning-goals" aria-label="Your learning goals">
      {LEARNING_GOALS.map((goal, index) => <article className="learning-goal" key={goal.id}><span className="goal-number">0{index + 1}</span><div><p className="eyebrow">YOUR GOAL</p><h2>{goal.title}</h2><p>{goal.description}</p></div></article>)}
    </section>

    <section className="panel daily-lesson" aria-labelledby="daily-lesson-title">
      <header className="daily-lesson-header">
        <div><p className="eyebrow">ONE TOPIC · FOUR WAYS TO PRACTISE</p><h2 id="daily-lesson-title">Today’s Dutch practice</h2><p>About {totalMinutes} minutes total. Read and listen for meaning, speak and write your own ideas, and notice grammar as you go.</p></div>
        <span className="completion-pill">{completedSkills} / 4 logged</span>
      </header>

      <div className="lesson-context">
        <div className="lesson-scenario"><p className="eyebrow">TODAY’S TOPIC · {challenge.title.toUpperCase()}</p><p lang="nl">{challenge.prompt}</p></div>
        <label className="form-field lesson-grammar-select">Grammar to notice
          <select value={topicIndex} onChange={event => setSelectedTopic(Number(event.target.value))}>
            {topics.map((topic, index) => <option value={index} key={topic.title}>{topic.title} · pp. {topic.pages}</option>)}
          </select>
        </label>
        <div className="lesson-grammar-cue"><span>TRY THIS</span><p>{grammarCue}</p><button className="quiet-link" onClick={onOpenGrammar}>Open grammar map →</button></div>
      </div>

      <div className="practice-grid">{DAILY_PRACTICE.map((item, index) => {
        const done = getDone(item.focus);
        return <article className={`practice-card practice-${item.focus.toLowerCase()} ${done ? 'is-done' : ''}`} key={item.focus}>
          <header className="practice-card-header"><span className="skill-index">0{index + 1}</span><div><h3>{item.label}</h3><span>{item.minutes} min</span></div><span className="practice-state">{done ? 'Logged ✓' : 'To do'}</span></header>
          <p>{item.instruction}</p>
          <div className="practice-tools">
            {item.focus === 'Reading' && <a href={RESOURCES.bruzz.dutchStories} target="_blank" rel="noreferrer">Open BRUZZ story ↗</a>}
            {item.focus === 'Listening' && <a href={RESOURCES.bruzz.listening} target="_blank" rel="noreferrer">Find BRUZZ audio ↗</a>}
            {item.focus === 'Speaking' && <button onClick={() => void copyCoachPrompt('speaking')}>Copy voice practice prompt ↗</button>}
            {item.focus === 'Writing' && <button onClick={() => void copyCoachPrompt('writing')}>Get writing coach prompt ↗</button>}
          </div>
          {item.focus === 'Speaking' && <details className="practice-reflection"><summary>Add a sentence and correction</summary><label>Sentence I said<input value={sentence} onChange={event => setSentence(event.target.value)} placeholder="A sentence from your answer" /></label><label>Grammar to revisit<textarea rows={2} value={correction} onChange={event => setCorrection(event.target.value)} placeholder="A correction or pattern to remember" /></label></details>}
          <button className={`practice-log ${done ? 'logged' : ''}`} aria-pressed={done} onClick={() => markPractised(item.focus, item.minutes)}>{done ? 'Undo log' : 'Log practice'} <span>{done ? '✓' : '+'}</span></button>
        </article>;
      })}</div>

      {coachPrompt && <details className="coach-prompt daily-coach-prompt" open><summary>Coach prompt <span>⌄</span></summary><pre>{coachPrompt}</pre><button className="quiet-link" onClick={() => navigator.clipboard?.writeText(coachPrompt).then(() => notify('Prompt copied.')).catch(() => notify('Select the prompt text to copy it.'))}>Copy prompt again ↗</button></details>}
      <footer className="daily-lesson-footer"><span>Each check-in saves by skill and date. Full history is in Progress.</span><button className="quiet-link" onClick={onOpenProgress}>View practice logs →</button></footer>
    </section>
  </>;
}

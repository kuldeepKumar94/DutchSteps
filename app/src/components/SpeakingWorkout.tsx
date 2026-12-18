import { useState } from 'react';
import { DAILY_SPEAKING_MINUTES, DEFAULTS } from '../constants/app';
import { speakingChallenges, speakingGrammarCues, topics } from '../data/learning';
import { localDateKey } from '../lib/date';
import { createCoachPrompt } from '../lib/coach';
import { useLearningStore } from '../store/learningStore';

interface Props {
  notify: (message: string) => void;
  onOpenGrammar: () => void;
}

export function SpeakingWorkout({ notify, onOpenGrammar }: Props) {
  const sessions = useLearningStore(state => state.sessions);
  const dailySkillLogs = useLearningStore(state => state.dailySkillLogs);
  const logDailySkill = useLearningStore(state => state.logDailySkill);
  const setTopicStatus = useLearningStore(state => state.setTopicStatus);
  const chapterStatus = useLearningStore(state => state.chapterStatus);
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
  const speakingDone = dailySkillLogs.find(log => log.date === today && log.skill === 'Speaking')?.completed
    ?? sessions.some(session => session.date === today && session.focus === 'Speaking');

  const startVoicePractice = async () => {
    const prompt = createCoachPrompt(useLearningStore.getState(), 'speaking', {
      scenario: challenge.prompt,
      grammarTarget: `${grammarTarget}. ${grammarCue}`,
    });
    setCoachPrompt(prompt);
    try {
      await navigator.clipboard.writeText(prompt);
      notify('Voice coach prompt copied. Open voice mode and start speaking in Dutch.');
    } catch {
      notify('Your voice coach prompt is ready below. Copy it into a voice chat.');
    }
  };

  const savePractice = () => {
    logDailySkill(today, 'Speaking', DAILY_SPEAKING_MINUTES, {
      note: `${challenge.title} · Grammar focus: ${grammarTarget}${sentence.trim() ? `\nSentence: ${sentence.trim()}` : ''}`,
      error: correction.trim(),
      next: `Use ${grammarTarget} in another spoken answer.`,
    });
    if ((chapterStatus[topicIndex] ?? DEFAULTS.topicStatus) === 'new') setTopicStatus(topicIndex, 'practising');
    notify(speakingDone ? 'Speaking notes updated.' : 'Speaking practice saved. Lekker bezig!');
  };

  return <section className="panel speaking-card" aria-labelledby="speaking-title">
    <header className="speaking-header">
      <div>
        <p className="eyebrow">TODAY’S 10-MINUTE SPEAKING WORKOUT</p>
        <h2 id="speaking-title">Think in Dutch. Speak in Dutch.</h2>
        <p>Build fluency by saying your idea first, then noticing and repairing one grammar pattern.</p>
      </div>
      <span className={`completion-pill ${speakingDone ? 'speaking-complete' : ''}`}>{speakingDone ? 'Logged today ✓' : '10 min'}</span>
    </header>

    <label className="form-field speaking-grammar-select">Today’s grammar focus
      <select value={topicIndex} onChange={event => setSelectedTopic(Number(event.target.value))}>
        {topics.map((topic, index) => <option value={index} key={topic.title}>{topic.title} · pp. {topic.pages}</option>)}
      </select>
    </label>
    <div className="speaking-focus-tip"><span>GRAMMAR CHALLENGE</span><strong>{grammarCue} Then use “{grammarTarget}” naturally in your answer.</strong><button className="quiet-link" onClick={onOpenGrammar}>Review this topic →</button></div>

    <article className="speaking-scenario">
      <p className="eyebrow">SPEAKING PROMPT · {challenge.title.toUpperCase()}</p>
      <p lang="nl">{challenge.prompt}</p>
      <small>Start with your answer. Keep going even if a word is missing; explain it another way.</small>
    </article>

    <ol className="speaking-steps">
      <li><span>1</span><div><strong>Prepare · 1 minute</strong><small>Choose three ideas. Don’t write full sentences.</small></div></li>
      <li><span>2</span><div><strong>Speak · 6 minutes</strong><small>Answer aloud, explain why, and give an example.</small></div></li>
      <li><span>3</span><div><strong>Repair · 3 minutes</strong><small>Notice one grammar mistake and say the corrected sentence again.</small></div></li>
    </ol>

    <div className="speaking-reflection">
      <p className="eyebrow">AFTER YOU SPEAK</p>
      <div className="speaking-reflection-fields">
        <label className="form-field">One sentence I said<input value={sentence} onChange={event => setSentence(event.target.value)} placeholder="Write one sentence from your answer" /></label>
        <label className="form-field">One correction or grammar pattern<textarea rows={2} value={correction} onChange={event => setCorrection(event.target.value)} placeholder="What did you correct or want to revisit?" /></label>
      </div>
    </div>

    <div className="speaking-actions">
      <button className="button button-primary" onClick={() => void startVoicePractice()}>Copy voice coach prompt <span>↗</span></button>
      <button className="button button-outline" onClick={savePractice}>{speakingDone ? 'Update speaking log' : 'Log speaking practice'} <span>✓</span></button>
    </div>
    <p className="speaking-privacy">The prompt opens a conversation in the voice assistant you choose. Dutch Steps does not record audio.</p>

    {coachPrompt && <details className="coach-prompt speaking-coach-prompt" open>
      <summary>Voice practice prompt <span>⌄</span></summary>
      <pre>{coachPrompt}</pre>
      <button className="quiet-link" onClick={() => navigator.clipboard?.writeText(coachPrompt).then(() => notify('Prompt copied.')).catch(() => notify('Select the prompt text and copy it.'))}>Copy again ↗</button>
    </details>}
  </section>;
}

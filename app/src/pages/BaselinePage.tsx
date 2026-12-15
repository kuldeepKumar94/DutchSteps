import { useEffect, useState, type FormEvent } from 'react';
import { questions, skills } from '../data/learning';
import { SKILL_RATING_OPTIONS, WEEKLY_TARGET_OPTIONS } from '../constants/app';
import { normalizeAnswer } from '../lib/date';
import { useLearningStore } from '../store/learningStore';
import { PageHeading } from '../components/PageHeading';

export function BaselinePage({ notify }: { notify: (message: string) => void }) {
  const saved = useLearningStore(state => state.baseline);
  const ratings = useLearningStore(state => state.skillRatings);
  const goal = useLearningStore(state => state.goalContext);
  const weeklyTarget = useLearningStore(state => state.weeklyTarget);
  const setWeeklyTarget = useLearningStore(state => state.setWeeklyTarget);
  const setBaseline = useLearningStore(state => state.setBaseline);
  const setSkillRating = useLearningStore(state => state.setSkillRating);
  const setGoalContext = useLearningStore(state => state.setGoalContext);
  const [answers, setAnswers] = useState<string[]>(saved?.answers ?? Array(questions.length).fill(''));
  const [writing, setWriting] = useState(saved?.writing ?? '');
  const words = writing.trim() ? writing.trim().split(/\s+/).length : 0;
  const score = saved?.submitted ? (saved.correct ?? []).filter(Boolean).length : 0;

  useEffect(() => {
    if (!saved) return;
    setAnswers(saved.answers);
    setWriting(saved.writing);
  }, [saved]);

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const correct = questions.map((question, index) => question.match
      ? question.match(normalizeAnswer(answers[index] ?? ''))
      : normalizeAnswer(answers[index] ?? '') === normalizeAnswer(question.answer));
    setBaseline({ answers, correct, writing: writing.trim(), submitted: true, date: new Date().toISOString().slice(0, 10) });
    notify('Your baseline is saved on this device.');
  };

  return <div className="page-stack"><PageHeading eyebrow="A PERSONAL DIAGNOSTIC" title="Get your starting point" description="Try without notes. This is a snapshot of a few topics, not an official CEFR level." />
    <form className="baseline-layout" onSubmit={submit}><div className="baseline-main">
      <section className="panel quiz-panel"><header className="panel-header"><div><p className="eyebrow">PART 1 · GRAMMAR</p><h2>Complete the sentences</h2></div><span className="completion-pill">10 prompts</span></header>
        <div className="question-list">{questions.map((question, index) => <div className="question" key={question.topic}><span className="question-number">{String(index + 1).padStart(2, '0')}</span><div className="question-body"><label htmlFor={`answer-${index}`}>{question.prompt}</label>{question.options ? <select id={`answer-${index}`} value={answers[index] ?? ''} onChange={event => setAnswers(value => value.map((item, i) => i === index ? event.target.value : item))}><option value="">Choose an answer…</option>{question.options.map(option => <option key={option}>{option}</option>)}</select> : <input id={`answer-${index}`} value={answers[index] ?? ''} onChange={event => setAnswers(value => value.map((item, i) => i === index ? event.target.value : item))} placeholder="Write your sentence" />}{saved?.submitted && <span className={`answer-feedback ${saved.correct[index] ? 'good' : 'needs-review'}`}>{saved.correct[index] ? '✓ Looks right' : `Review: ${question.answer}`}</span>}</div></div>)}</div>
      </section>
      <section className="panel writing-panel"><p className="eyebrow">PART 2 · WRITING</p><h2>Tell a short story</h2><p>Write 100–150 words in Dutch about a challenge, a surprise, or a goal you are working toward.</p><textarea rows={7} value={writing} onChange={event => setWriting(event.target.value)} placeholder="Schrijf hier in het Nederlands…" /><div className="field-foot"><span>Try without a translator; a dictionary is fine.</span><span>{words} words</span></div></section>
    </div><aside className="baseline-side">
      <section className="panel rating-panel"><p className="eyebrow">PART 3 · SELF-RATING</p><h2>How does it feel?</h2><p className="subtle">Rate each skill from 1 (hard) to 5 (comfortable).</p>{skills.map(([id, label]) => <label className="rating-row" key={id}><span>{label}</span><select aria-label={label} value={ratings[id] ?? ''} onChange={event => setSkillRating(id, event.target.value)}><option value="">—</option>{SKILL_RATING_OPTIONS.map(value => <option key={value}>{value}</option>)}</select></label>)}</section>
      <section className="panel context-panel"><p className="eyebrow">MAKE IT PERSONAL</p><h2>Your reasons & time</h2><label className="field-label" htmlFor="goal-context">Where do you want to use Dutch?</label><input id="goal-context" value={goal} onChange={event => setGoalContext(event.target.value)} placeholder="Work, friends, daily life…" /><label className="field-label" htmlFor="minutes-target">Sessions per week</label><select id="minutes-target" value={weeklyTarget} onChange={event => setWeeklyTarget(Number(event.target.value))}>{WEEKLY_TARGET_OPTIONS.map(value => <option key={value} value={value}>{value} sessions</option>)}</select><p className="tiny-note">Choose a steady target that fits a real week.</p></section>
      <button className="button button-primary submit-baseline" type="submit">Save my baseline <span>→</span></button>
      {saved?.submitted && <div className="result-card"><strong>Check complete · {score} / {questions.length}</strong><p>Use the missed points and your writing sample to pick what to practise. This is not a level score.</p></div>}
    </aside></form>
  </div>;
}

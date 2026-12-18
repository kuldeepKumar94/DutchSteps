import { questions, skills, topics } from '../data/learning';
import { getPlatformStats } from './activity';
import { AI_COACH_DURATION_MINUTES, DEFAULTS, HABIT_PLATFORMS, WRITING_SAMPLE_WORDS } from '../constants/app';
import type { AppData } from '../types';

export function createCoachPrompt(data: AppData, kind: 'drill' | 'writing' | 'speaking', speaking?: { scenario: string; grammarTarget: string }) {
  const topicList = topics
    .map((topic, index) => ({ title: topic.title, status: data.chapterStatus[index] ?? DEFAULTS.topicStatus }))
    .filter(topic => topic.status !== 'secure')
    .slice(0, 8)
    .map(topic => `${topic.title} (${topic.status})`)
    .join(', ') || 'none marked';
  const missed = data.baseline?.submitted
    ? questions.filter((_, index) => !data.baseline?.correct[index]).map(question => question.topic)
    : [];
  const recent = [...data.sessions].slice(-5).reverse()
    .map(session => `${session.date}: ${session.focus}, ${session.minutes} min${session.error ? `; recurring error: ${session.error}` : ''}`)
    .join('\n') || 'No sessions logged yet.';
  const ratings = skills.map(([id, label]) => data.skillRatings[id] ? `${label}: ${data.skillRatings[id]}/5` : '')
    .filter(Boolean).join('; ') || 'No ratings yet.';
  const platforms = HABIT_PLATFORMS.map(platform => {
    const stats = getPlatformStats(data.sessions, platform);
    return `${platform}: ${stats.current}-day current streak, ${stats.totalMinutes} logged minutes`;
  }).join('; ');
  const context = `Learner goal: move from B1 toward B2 and confident Belgian Dutch. Calibrate to their progress; do not assume an exact CEFR score.\nSelf-ratings: ${ratings}\nDaily app practice (manual logs): ${platforms}\nTopics to revisit: ${topicList}\nBaseline topics missed: ${[...new Set(missed)].join(', ') || 'not completed or no missed items'}\nRecent sessions:\n${recent}`;

  return kind === 'writing'
    ? `You are my Dutch writing coach. Mark important errors, give a natural Belgian Dutch rewrite, explain up to three recurring patterns in plain English, and finish with a short retrieval exercise. Keep my intended meaning.\n\n${context}\n\nMy text:\n[Paste ${WRITING_SAMPLE_WORDS.min}–${WRITING_SAMPLE_WORDS.max} words here]`
    : kind === 'speaking'
      ? `Act as my Belgian Dutch speaking partner for a 10-minute voice conversation. Keep the conversation in Dutch at a supportive B1–B2 level. Ask one short question at a time and wait for my spoken answer. Let me finish before correcting me. Do not turn this into a grammar lecture.\n\nToday's scenario: ${speaking?.scenario ?? 'Talk about a recent experience and explain what you learned.'}\nGrammar target: ${speaking?.grammarTarget ?? 'Use one grammar pattern I am practising.'} Ask me to use it naturally at least three times. After each answer, respond to what I said, then give at most one concise correction. Explain the correction briefly in English, ask me to repeat the improved sentence, and continue the conversation. At the end, give me two strengths, my three most useful grammar corrections, and one sentence to practise tomorrow.\n\n${context}`
    : `You are my interactive Dutch tutor. Create a focused ${AI_COACH_DURATION_MINUTES}-minute practice on my highest-value gap. Ask one question at a time and wait for my answer. Give concise feedback and one corrected example. Use Belgian Dutch examples and do not reveal an answer before I try. At the end, summarize one recurring error and give me three sentences to retrieve tomorrow.\n\n${context}`;
}

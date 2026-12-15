import type { Question, Topic } from '../types';

export const topics: Topic[] = [
  { title: 'Pronouns', pages: '3–4', group: 'foundation' },
  { title: 'De- and het-words', pages: '5–6', group: 'foundation' },
  { title: 'Present tense', pages: '7–9', group: 'foundation' },
  { title: 'Modal verbs', pages: '10', group: 'foundation' },
  { title: 'Imperfectum: regular verbs', pages: '11', group: 'foundation' },
  { title: 'Past participles', pages: '12–13', group: 'foundation' },
  { title: 'Future', pages: '14', group: 'foundation' },
  { title: 'Zou(den)', pages: '15–16', group: 'range' },
  { title: 'Passive voice', pages: '17–18', group: 'range' },
  { title: 'Separable verbs', pages: '19', group: 'foundation' },
  { title: 'Position verbs', pages: '20–21', group: 'range' },
  { title: 'Sentence structure', pages: '22–23', group: 'foundation' },
  { title: 'Om te and aan het', pages: '24', group: 'range' },
  { title: 'Double infinitive', pages: '25', group: 'range' },
  { title: 'Er-constructions', pages: '26–28', group: 'foundation' },
  { title: 'Negation', pages: '29–30', group: 'foundation' },
  { title: 'Rejet and conjunctions', pages: '31–32', group: 'foundation' },
  { title: 'Relative clauses', pages: '33–34', group: 'range' },
  { title: 'Adjectives', pages: '35', group: 'foundation' },
  { title: 'Doen and maken', pages: '36–37', group: 'nuance' },
  { title: 'Tips and tricks', pages: '38–41', group: 'nuance' },
];

export const skills = [
  ['reading', 'Reading everyday Dutch'],
  ['listening', 'Following spoken Dutch'],
  ['speaking', 'Speaking without preparing'],
  ['writing', 'Writing a connected paragraph'],
  ['grammar', 'Grammar confidence'],
  ['repair', 'Keeping a conversation going'],
] as const;

export const questions: Question[] = [
  { prompt: 'Ik ___ vandaag weinig tijd. (hebben)', options: ['heb', 'ben', 'had'], answer: 'heb', topic: 'Present tense' },
  { prompt: 'Gisteren ___ ik tot acht uur. (werken)', options: ['werkte', 'werk', 'werken'], answer: 'werkte', topic: 'Past tense' },
  { prompt: 'Morgen ___ mijn broer bij ons eten. (komen)', options: ['komt', 'kom', 'kwam'], answer: 'komt', topic: 'Word order' },
  { prompt: 'We willen vanavond thuis ___. (blijven)', options: ['blijven', 'blijft', 'gebleven'], answer: 'blijven', topic: 'Modals' },
  { prompt: 'Ik heb mijn sleutels ___ gevonden. Choose: niet / geen', options: ['niet', 'geen'], answer: 'niet', topic: 'Negation' },
  { prompt: 'Combine with omdat: “Ik blijf thuis. Ik ben ziek.”', answer: 'omdat ik ziek ben', topic: 'Subordinate clauses', match: value => /omdat/.test(value) && /ik ziek ben/.test(value) },
  { prompt: 'Het boek ___ ik gisteren kocht, is interessant.', options: ['dat', 'die', 'wie'], answer: 'dat', topic: 'Relative clauses' },
  { prompt: 'Ik werk bij de gemeente. Ik werk ___ al drie jaar.', options: ['er', 'daarom', 'het'], answer: 'er', topic: 'Er-constructions' },
  { prompt: 'Make this passive: “De technicus repareert de lift.”', answer: 'De lift wordt door de technicus gerepareerd.', topic: 'Passive voice', match: value => /de lift/.test(value) && /wordt/.test(value) && /gerepareerd/.test(value) },
  { prompt: 'Als ik meer tijd ___, zou ik vaker Nederlands oefenen. (hebben)', options: ['had', 'heb', 'zou hebben'], answer: 'had', topic: 'Hypothetical language' },
];

export const roadmap = [
  { number: '01', tag: 'Start here', title: 'Find your B1 starting point', body: 'Spot what is already reliable and what needs repair before adding complexity.', items: ['Complete the baseline check without notes', 'Try Brulingua’s placement assessment', 'Choose three useful gaps to work on'], exit: 'You have a realistic rhythm and a short priority list.' },
  { number: '02', tag: 'B1 foundations', title: 'Make everyday Dutch dependable', body: 'Strengthen common grammar and use it in everyday conversations without translating every sentence.', items: ['Tell clear stories about past events and plans', 'Use main and subordinate clause word order', 'Give reasons, opinions, and follow-up questions', 'Write short texts and revisit recurring errors'], exit: 'You can explain, describe, and keep a conversation moving.' },
  { number: '03', tag: 'Build toward B2', title: 'Express more complex ideas', body: 'Grow your range, understand longer material, and make complex sentences easier to produce.', items: ['Use conditionals, passives, relative clauses, and er-patterns', 'Summarize, compare, justify, and explain cause and effect', 'Listen to longer Belgian Dutch material and retell it', 'Prepare a short presentation and respond to questions'], exit: 'You can structure a longer explanation; errors rarely block understanding.' },
  { number: '04', tag: 'Keep growing', title: 'Move toward confident fluency', body: 'Build speed, flexibility, and natural interaction in situations that matter to you.', items: ['Speak regularly and practise repairing misunderstandings', 'Explore authentic Belgian Dutch voices and topics', 'Learn useful phrases in context and reuse them', 'Adjust tone for casual, neutral, and formal situations'], exit: 'Dutch feels less effortful across your chosen settings.' },
];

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

export const speakingChallenges = [
  { title: 'A choice you made', prompt: 'Vertel over een beslissing die je onlangs hebt genomen. Wat waren je opties en waarom koos je daarvoor?' },
  { title: 'A small problem', prompt: 'Beschrijf een klein probleem dat je deze week had. Hoe heb je het opgelost en wat zou je de volgende keer anders doen?' },
  { title: 'A place you recommend', prompt: 'Welke plek in jouw stad raad je aan aan een bezoeker? Leg uit wat je daar kunt doen en waarom je die plek leuk vindt.' },
  { title: 'A change in your routine', prompt: 'Vertel over iets dat je vroeger anders deed dan nu. Wat is er veranderd en waarom?' },
  { title: 'Your point of view', prompt: 'Moeten steden meer ruimte geven aan fietsers en voetgangers? Geef je mening en noem een voordeel en een nadeel.' },
  { title: 'A plan that changed', prompt: 'Vertel over een plan dat anders liep dan je verwachtte. Wat gebeurde er, hoe reageerde je en wat heb je ervan geleerd?' },
  { title: 'If you had more time', prompt: 'Als je elke week een extra vrije dag had, hoe zou je die gebruiken? Leg uit waarom.' },
  { title: 'Compare two options', prompt: 'Vergelijk thuiswerken met werken op kantoor. Wat zijn de belangrijkste verschillen en wat past beter bij jou?' },
  { title: 'Explain something useful', prompt: 'Leg uit hoe je een gewoonte hebt opgebouwd die je helpt in je dagelijks leven. Welke stappen zou je iemand aanraden?' },
  { title: 'A recent story', prompt: 'Vertel over iets interessants dat je onlangs hebt gelezen of gehoord. Wat is er gebeurd en waarom bleef het je bij?' },
  { title: 'A fair solution', prompt: 'Twee collega’s willen op hetzelfde moment vakantie nemen. Hoe zouden ze volgens jou een eerlijke oplossing kunnen vinden?' },
  { title: 'Looking ahead', prompt: 'Hoe denk je dat jouw dagelijks leven over vijf jaar zal veranderen? Noem twee mogelijkheden en leg je verwachting uit.' },
] as const;

export const speakingGrammarCues: Record<string, string> = {
  'Pronouns': 'Say who does what for whom: “Ik geef haar mijn nummer.”',
  'De- and het-words': 'Use an article and a demonstrative together: “deze straat” or “dit huis.”',
  'Present tense': 'Put the finite verb second, even when time comes first: “Morgen werk ik thuis.”',
  'Modal verbs': 'Place the second verb at the end: “Ik moet morgen vroeg vertrekken.”',
  'Imperfectum: regular verbs': 'Use a past-tense verb to tell a story: “Gisteren werkte ik tot laat.”',
  'Past participles': 'Use hebben or zijn with a past participle: “Ik heb het gelezen”; “Ik ben gegaan.”',
  'Future': 'Describe a plan with gaan or zullen: “Volgende week ga ik mijn familie bezoeken.”',
  'Zou(den)': 'Make a hypothetical sentence: “Als ik meer tijd had, zou ik vaker oefenen.”',
  'Passive voice': 'Focus on what happens: “De straat wordt volgend jaar vernieuwd.”',
  'Separable verbs': 'Keep the parts together in an infinitive, then separate them in a main clause: “Ik wil opstaan”; “Ik sta om zeven uur op.”',
  'Position verbs': 'Choose staan, liggen, or zitten to describe where something is: “De sleutels liggen op tafel.”',
  'Sentence structure': 'Keep the verb second in a main clause and move it to the end after omdat: “Ik blijf thuis, omdat ik moet werken.”',
  'Om te and aan het': 'Say what you are doing now or why: “Ik ben Nederlands aan het leren”; “Ik oefen om beter te spreken.”',
  'Double infinitive': 'Keep both infinitives at the end: “Ik heb gisteren langer moeten werken.”',
  'Er-constructions': 'Use er with a quantity or a place: “Ik heb er twee”; “Ik woon er al drie jaar.”',
  'Negation': 'Use geen before an indefinite noun and niet to negate other information: “Ik heb geen auto”; “Ik werk vandaag niet.”',
  'Rejet and conjunctions': 'Link a reason with omdat and put its verb at the end: “Ik neem de fiets, omdat het sneller is.”',
  'Relative clauses': 'Refer back with die for de-words and dat for het-words: “de buurt die ik ken”; “het huis dat ik zie.”',
  'Adjectives': 'Notice adjective endings: “een grote stad” and “het grote huis.”',
  'Doen and maken': 'Contrast an activity with creating something: “Ik doe boodschappen” / “Ik maak een afspraak.”',
  'Tips and tricks': 'Organize a longer answer with signposts: “Eerst…, daarna…, uiteindelijk…”',
};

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

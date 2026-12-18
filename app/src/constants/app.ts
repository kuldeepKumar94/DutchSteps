export const APP_ROUTES = {
  today: '/',
  roadmap: '/roadmap',
  grammar: '/grammar',
  baseline: '/baseline',
  progress: '/progress',
} as const;

export const NAVIGATION_ITEMS = [
  { id: 'today', label: 'Today', glyph: '◷' },
  { id: 'roadmap', label: 'Roadmap', glyph: '↗' },
  { id: 'grammar', label: 'Grammar', glyph: 'Aa' },
  { id: 'baseline', label: 'Baseline', glyph: '✓' },
  { id: 'progress', label: 'Progress', glyph: '▤' },
] as const;

export const DAILY_PRACTICE = [
  { focus: 'Reading', label: 'Read', instruction: 'Read for the main idea. Save one phrase you want to reuse.', minutes: 5 },
  { focus: 'Listening', label: 'Listen', instruction: 'Replay a short clip. Catch three words or expressions.', minutes: 5 },
  { focus: 'Speaking', label: 'Speak', instruction: 'Retell the story aloud, then add what you think about it.', minutes: 5 },
  { focus: 'Writing', label: 'Write', instruction: 'Write three sentences and use the phrase you saved.', minutes: 5 },
] as const;

export const DAILY_SPEAKING_MINUTES = 10;

export const HABIT_PLATFORMS = ['Duolingo', 'Brulingua'] as const;
export const HABIT_PLATFORM_GLYPHS = { Duolingo: 'D', Brulingua: 'B' } as const;
export const TOPIC_GROUPS = ['foundation', 'range', 'nuance'] as const;
export const TOPIC_GROUP_LABELS = {
  foundation: 'FOUNDATION',
  range: 'BUILD RANGE',
  nuance: 'NUANCE',
} as const;
export const TOPIC_FILTERS = [
  { id: 'all', label: 'All topics' },
  { id: 'foundation', label: 'Foundations' },
  { id: 'range', label: 'Build range' },
  { id: 'nuance', label: 'Nuance' },
] as const;

export const TOPIC_STATUSES = ['new', 'practising', 'review', 'secure'] as const;
export const TOPIC_STATUS_LABELS = {
  new: 'Not started',
  practising: 'Practising',
  review: 'Review again',
  secure: 'Secure',
} as const;

export const WEEKLY_TARGET_OPTIONS = [2, 3, 4, 5, 6, 7] as const;
export const SKILL_RATING_OPTIONS = [1, 2, 3, 4, 5] as const;
export const SESSION_FOCUS_OPTIONS = [
  'Grammar', 'Duolingo lesson', 'Brulingua lesson', 'Speaking', 'Listening', 'Reading', 'Writing', 'Review',
  'NedBox practice', 'NT2 TaalMenu practice', 'Oefenen.nl practice', 'NOS easy-news listening',
] as const;
export const RECALL_INTERVALS_DAYS = [1, 3, 7, 14] as const;
export const AI_COACH_DURATION_MINUTES = 10;
export const WRITING_SAMPLE_WORDS = { min: 100, max: 150 } as const;

export const DEFAULTS = {
  weeklyTarget: 4,
  todayPlatformMinutes: 10,
  sessionMinutes: 25,
  topicStatus: 'new',
} as const;

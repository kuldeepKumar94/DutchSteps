import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import { localDateKey } from '../lib/date';
import { DEFAULTS, HABIT_PLATFORMS, RECALL_INTERVALS_DAYS } from '../constants/app';
import type { AppData, BaselineResult, DailySkillLog, ReviewCard, Session, Skill, TopicStatus } from '../types';

const STORAGE_KEY = 'dutch-steps-progress-v1';

const initialData: AppData = {
  weeklyTarget: DEFAULTS.weeklyTarget,
  goalContext: '',
  chapterStatus: {},
  sessions: [],
  dailySkillLogs: [],
  baseline: null,
  skillRatings: {},
  reviewCards: [],
};

const compatibleStorage = createJSONStorage(() => ({
  getItem: (name: string) => {
    const raw = localStorage.getItem(name);
    if (!raw) return null;
    try {
      const parsed: unknown = JSON.parse(raw);
      if (parsed && typeof parsed === 'object' && 'state' in parsed && 'version' in parsed) return raw;
      return JSON.stringify({ state: parsed, version: 1 });
    } catch {
      return null;
    }
  },
  setItem: (name: string, value: string) => localStorage.setItem(name, value),
  removeItem: (name: string) => localStorage.removeItem(name),
}));

type LearningStore = AppData & {
  addSession: (input: Omit<Session, 'id'>) => void;
  quickLog: (focus: string, minutes: number) => boolean;
  toggleDailySkill: (date: string, skill: Skill, minutes: number) => boolean;
  logDailySkill: (date: string, skill: Skill, minutes: number, details?: Partial<Pick<Session, 'note' | 'error' | 'next'>>) => void;
  removeSession: (id: string) => void;
  setTopicStatus: (index: number, status: TopicStatus) => void;
  setSkillRating: (skill: string, rating: string) => void;
  setBaseline: (baseline: BaselineResult) => void;
  setGoalContext: (goal: string) => void;
  setWeeklyTarget: (target: number) => void;
  addReviewCard: (prompt: string, answer: string) => void;
  rateReviewCard: (id: string, remembered: boolean) => void;
  importData: (data: AppData) => void;
  clearData: () => void;
};

function normalizeStoredData(value: unknown): AppData {
  if (!value || typeof value !== 'object') return initialData;
  const data = value as Partial<AppData> & { sessions?: Array<Partial<Session>> };
  return {
    ...initialData,
    ...data,
    sessions: (data.sessions ?? []).map((session, index) => ({
      id: session.id ?? `restored-${session.date ?? 'date'}-${index}`,
      date: session.date ?? localDateKey(new Date()),
      minutes: Number(session.minutes) || 0,
      focus: session.focus ?? 'Practice',
      note: session.note ?? '',
      error: session.error ?? '',
      next: session.next ?? '',
    })),
    dailySkillLogs: (data.dailySkillLogs ?? []).filter((log): log is DailySkillLog =>
      Boolean(log && typeof log.date === 'string' && typeof log.skill === 'string' && typeof log.completed === 'boolean')),
    reviewCards: data.reviewCards ?? [],
    chapterStatus: data.chapterStatus ?? {},
    skillRatings: data.skillRatings ?? {},
  };
}

const createSession = (input: Omit<Session, 'id'>): Session => ({
  ...input,
  id: typeof crypto !== 'undefined' && 'randomUUID' in crypto ? crypto.randomUUID() : `${Date.now()}-${Math.random()}`,
});

export const useLearningStore = create<LearningStore>()(persist(
  set => ({
    ...initialData,
    addSession: input => set(state => ({ sessions: [...state.sessions, createSession(input)] })),
    quickLog: (focus, minutes) => {
      const today = localDateKey(new Date());
      const platform = HABIT_PLATFORMS.find(item => item === focus);
      let added = true;
      set(state => {
        if (platform && state.sessions.some(session => session.date === today && session.focus === `${platform} lesson`)) {
          added = false;
          return state;
        }
        return {
          sessions: [...state.sessions, createSession({
            date: today,
            minutes: Math.max(1, Math.min(600, Number(minutes) || 10)),
            focus: platform ? `${platform} lesson` : focus,
            note: platform ? 'Daily check-in' : `Quick ${focus.toLowerCase()} practice`,
            error: '',
            next: '',
          })],
        };
      });
      return added;
    },
    toggleDailySkill: (date, skill, minutes) => {
      const key = `${date}:${skill}`;
      const now = new Date().toISOString();
      let completed = false;
      set(state => {
        const existing = state.dailySkillLogs.find(log => log.date === date && log.skill === skill);
        const legacySession = !existing && state.sessions.some(session => session.date === date && session.focus === skill);
        completed = !(existing?.completed ?? legacySession);
        const dailySkillLogs = existing
          ? state.dailySkillLogs.map(log => log.date === date && log.skill === skill
            ? { ...log, completed, minutes: Math.max(1, minutes), updatedAt: now }
            : log)
          : [...state.dailySkillLogs, { date, skill, completed, minutes: Math.max(1, minutes), loggedAt: now, updatedAt: now }];
        const linkedSessions = state.sessions.filter(session => session.dailySkillKey === key);
        const sessions = completed
          ? linkedSessions.length ? state.sessions : [...state.sessions, createSession({
            date, minutes: Math.max(1, minutes), focus: skill, note: 'Daily skill check-in', error: '', next: '', dailySkillKey: key,
          })]
          : state.sessions.filter(session => session.dailySkillKey !== key && !(legacySession && session.date === date && session.focus === skill));
        return { dailySkillLogs, sessions };
      });
      return completed;
    },
    logDailySkill: (date, skill, minutes, details = {}) => set(state => {
      const key = `${date}:${skill}`;
      const now = new Date().toISOString();
      const safeMinutes = Math.max(1, Math.min(600, Number(minutes) || 10));
      const existingLog = state.dailySkillLogs.find(log => log.date === date && log.skill === skill);
      const nextLog: DailySkillLog = {
        date,
        skill,
        completed: true,
        minutes: safeMinutes,
        loggedAt: existingLog?.loggedAt ?? now,
        updatedAt: now,
      };
      const sessionData: Omit<Session, 'id'> = {
        date,
        minutes: safeMinutes,
        focus: skill,
        note: details.note ?? 'Daily skill practice',
        error: details.error ?? '',
        next: details.next ?? '',
        dailySkillKey: key,
      };
      const existingSession = state.sessions.find(session => session.dailySkillKey === key);
      return {
        dailySkillLogs: existingLog
          ? state.dailySkillLogs.map(log => log.date === date && log.skill === skill ? nextLog : log)
          : [...state.dailySkillLogs, nextLog],
        sessions: existingSession
          ? state.sessions.map(session => session.id === existingSession.id ? { ...session, ...sessionData } : session)
          : [...state.sessions, createSession(sessionData)],
      };
    }),
    removeSession: id => set(state => {
      const session = state.sessions.find(item => item.id === id);
      if (!session?.dailySkillKey) return { sessions: state.sessions.filter(item => item.id !== id) };
      const [date, skill] = session.dailySkillKey.split(':');
      const now = new Date().toISOString();
      return {
        sessions: state.sessions.filter(item => item.id !== id),
        dailySkillLogs: state.dailySkillLogs.map(log => log.date === date && log.skill === skill
          ? { ...log, completed: false, updatedAt: now }
          : log),
      };
    }),
    setTopicStatus: (index, status) => set(state => ({ chapterStatus: { ...state.chapterStatus, [index]: status } })),
    setSkillRating: (skill, rating) => set(state => ({ skillRatings: { ...state.skillRatings, [skill]: rating } })),
    setBaseline: baseline => set({ baseline }),
    setGoalContext: goalContext => set({ goalContext }),
    setWeeklyTarget: weeklyTarget => set({ weeklyTarget }),
    addReviewCard: (prompt, answer) => set(state => ({
      reviewCards: [...state.reviewCards, {
        id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
        prompt,
        answer,
        dueDate: localDateKey(new Date()),
        interval: 0,
        reviews: 0,
      }],
    })),
    rateReviewCard: (id, remembered) => set(state => ({
      reviewCards: state.reviewCards.map((card: ReviewCard) => {
        if (card.id !== id) return card;
        const currentStep = RECALL_INTERVALS_DAYS.indexOf(card.interval as (typeof RECALL_INTERVALS_DAYS)[number]);
        const nextStep = remembered ? Math.min(currentStep + 1, RECALL_INTERVALS_DAYS.length - 1) : 0;
        const interval = RECALL_INTERVALS_DAYS[nextStep];
        const due = new Date();
        due.setDate(due.getDate() + interval);
        return { ...card, interval, dueDate: localDateKey(due), reviews: card.reviews + 1, lastReviewed: localDateKey(new Date()) };
      }),
    })),
    importData: data => set(normalizeStoredData(data)),
    clearData: () => set(initialData),
  }),
  {
    name: STORAGE_KEY,
    version: 1,
    storage: compatibleStorage,
    partialize: state => ({
      weeklyTarget: state.weeklyTarget,
      goalContext: state.goalContext,
      chapterStatus: state.chapterStatus,
      sessions: state.sessions,
      dailySkillLogs: state.dailySkillLogs,
      baseline: state.baseline,
      skillRatings: state.skillRatings,
      reviewCards: state.reviewCards,
    }),
    merge: (persisted, current) => {
      const stored = persisted && typeof persisted === 'object' && 'state' in persisted
        ? (persisted as { state: unknown }).state
        : persisted;
      return { ...current, ...normalizeStoredData(stored) };
    },
  },
));


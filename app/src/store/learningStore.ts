import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import { localDateKey } from '../lib/date';
import { DEFAULTS, HABIT_PLATFORMS, RECALL_INTERVALS_DAYS } from '../constants/app';
import type { AppData, BaselineResult, ReviewCard, Session, TopicStatus } from '../types';

const STORAGE_KEY = 'dutch-steps-progress-v1';

const initialData: AppData = {
  weeklyTarget: DEFAULTS.weeklyTarget,
  goalContext: '',
  chapterStatus: {},
  sessions: [],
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
    removeSession: id => set(state => ({ sessions: state.sessions.filter(session => session.id !== id) })),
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


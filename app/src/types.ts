import type { APP_ROUTES, DAILY_PRACTICE, HABIT_PLATFORMS, TOPIC_GROUPS, TOPIC_STATUSES } from './constants/app';

export type Skill = (typeof DAILY_PRACTICE)[number]['focus'];
export type Platform = (typeof HABIT_PLATFORMS)[number];
export type TopicStatus = (typeof TOPIC_STATUSES)[number];
export type TopicGroup = (typeof TOPIC_GROUPS)[number];
export type View = keyof typeof APP_ROUTES;

export interface Session {
  id: string;
  date: string;
  minutes: number;
  focus: string;
  note: string;
  error: string;
  next: string;
  dailySkillKey?: string;
}

export interface DailySkillLog {
  date: string;
  skill: Skill;
  completed: boolean;
  minutes: number;
  loggedAt: string;
  updatedAt: string;
}

export interface ReviewCard {
  id: string;
  prompt: string;
  answer: string;
  dueDate: string;
  interval: number;
  reviews: number;
  lastReviewed?: string;
}

export interface BaselineResult {
  answers: string[];
  correct: boolean[];
  writing: string;
  submitted: boolean;
  date: string;
}

export interface AppData {
  weeklyTarget: number;
  goalContext: string;
  chapterStatus: Record<number, TopicStatus>;
  sessions: Session[];
  dailySkillLogs: DailySkillLog[];
  baseline: BaselineResult | null;
  skillRatings: Record<string, string>;
  reviewCards: ReviewCard[];
}

export interface Topic {
  title: string;
  pages: string;
  group: TopicGroup;
}

export interface Question {
  prompt: string;
  options?: string[];
  answer: string;
  topic: string;
  match?: (value: string) => boolean;
}

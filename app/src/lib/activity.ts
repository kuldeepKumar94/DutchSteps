import { localDateKey } from './date';
import type { Platform, Session } from '../types';

export function getPlatformStats(sessions: Session[], platform: Platform) {
  const entries = sessions.filter(session => session.focus === `${platform} lesson`);
  const dates = [...new Set(entries.map(session => session.date))].sort();
  const todayKey = localDateKey(new Date());
  const yesterday = new Date();
  yesterday.setDate(yesterday.getDate() - 1);
  const canContinue = dates.includes(todayKey) || dates.includes(localDateKey(yesterday));
  let current = 0;
  const cursor = new Date();
  if (canContinue) {
    if (!dates.includes(todayKey)) cursor.setDate(cursor.getDate() - 1);
    while (dates.includes(localDateKey(cursor))) {
      current += 1;
      cursor.setDate(cursor.getDate() - 1);
    }
  }
  let best = 0;
  let run = 0;
  let previous: Date | null = null;
  dates.forEach(date => {
    const currentDate = new Date(`${date}T00:00:00`);
    const gap = previous ? Math.round((currentDate.getTime() - previous.getTime()) / 86_400_000) : 0;
    run = previous && gap === 1 ? run + 1 : 1;
    best = Math.max(best, run);
    previous = currentDate;
  });
  const weekStart = new Date();
  weekStart.setHours(0, 0, 0, 0);
  weekStart.setDate(weekStart.getDate() - (weekStart.getDay() + 6) % 7);
  const weekMinutes = entries.filter(session => new Date(`${session.date}T00:00:00`) >= weekStart)
    .reduce((sum, session) => sum + session.minutes, 0);
  return {
    current,
    best,
    totalMinutes: entries.reduce((sum, session) => sum + session.minutes, 0),
    weekMinutes,
    loggedToday: dates.includes(todayKey),
  };
}

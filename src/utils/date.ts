import { format, isToday, isTomorrow, parseISO } from 'date-fns';

/** Combine a TheSportsDB dateEvent + strTime (or an ISO string) into a Date. */
export function toDate(dateStr: string, timeStr?: string | null): Date {
  if (timeStr) {
    return new Date(`${dateStr}T${timeStr}`);
  }
  return parseISO(dateStr);
}

export function friendlyDay(date: Date): string {
  if (isToday(date)) return 'Today';
  if (isTomorrow(date)) return 'Tomorrow';
  return format(date, 'EEE d MMM');
}

export function friendlyTime(date: Date, hasTime: boolean): string {
  if (!hasTime) return 'TBC';
  return format(date, 'HH:mm');
}

export function sortByDateAsc<T extends { date: string }>(items: T[]): T[] {
  return [...items].sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
}

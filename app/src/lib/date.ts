export const localDateKey = (date: Date) =>
  `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;

export function normalizeAnswer(value: string) {
  return value.toLowerCase().trim().replace(/[.,!?;:]/g, '').replace(/\s+/g, ' ');
}

export function escapeCsv(value: string) {
  return `"${value.replaceAll('"', '""')}"`;
}

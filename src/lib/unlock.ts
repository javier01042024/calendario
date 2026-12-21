export const YEAR = 2026;
export const TOTAL_DAYS = 24;
export const FORCE_OPEN = false; // true solo para probar en tu PC
export const UNLOCK_HOUR = 6; // hora de apertura (6 am)
const UTC_OFFSET = -4; // Venezuela. Cambia si ella está en otra zona

export function unlockTime(day: number): Date {
  return new Date(Date.UTC(YEAR, 11, day, UNLOCK_HOUR - UTC_OFFSET, 0, 0));
}

export function isUnlocked(day: number, now: Date = new Date()): boolean {
  if (FORCE_OPEN) return true;
  return now >= unlockTime(day);
}
// Tid regnes i hele minutter fra midnat på scenariets første dag.
// 23:00 i aften er 1380, og 07:00 i morgen er 1860.

export const MINUTES_PER_DAY = 1440;

export function clock(minutes: number): string {
  const m = ((minutes % MINUTES_PER_DAY) + MINUTES_PER_DAY) % MINUTES_PER_DAY;
  const hh = String(Math.floor(m / 60)).padStart(2, "0");
  const mm = String(m % 60).padStart(2, "0");
  return `${hh}:${mm}`;
}

export function span(start: number, end: number): string {
  return `${clock(start)}–${clock(end)}`;
}

export function hoursBetween(start: number, end: number): number {
  return (end - start) / 60;
}

/** »4 timer og 11 minutter« */
export function untilLong(from: number, to: number): string {
  const total = Math.max(0, to - from);
  const h = Math.floor(total / 60);
  const m = total % 60;
  const hours = h === 1 ? "1 time" : `${h} timer`;
  const mins = m === 1 ? "1 minut" : `${m} minutter`;
  if (h === 0) return mins;
  if (m === 0) return hours;
  return `${hours} og ${mins}`;
}

/** »4 t 11 min« */
export function untilShort(from: number, to: number): string {
  const total = Math.max(0, to - from);
  const h = Math.floor(total / 60);
  const m = total % 60;
  return h === 0 ? `${m} min` : `${h} t ${m} min`;
}

export function kr(amount: number): string {
  return `${amount.toLocaleString("da-DK")} kr.`;
}

export function hoursLabel(hours: number): string {
  return `${hours.toLocaleString("da-DK")} t`;
}

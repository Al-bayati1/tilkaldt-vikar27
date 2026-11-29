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

/** »4 timer og 11 minutter« – eller »3 døgn og 12 timer«, når der er længe til. */
export function untilLong(from: number, to: number): string {
  const total = Math.max(0, to - from);
  if (total >= 2 * MINUTES_PER_DAY) {
    const days = Math.floor(total / MINUTES_PER_DAY);
    const rest = Math.floor((total % MINUTES_PER_DAY) / 60);
    return rest === 0 ? `${days} døgn` : `${days} døgn og ${rest === 1 ? "1 time" : `${rest} timer`}`;
  }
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

// Scenariets dag 0 er tirsdag 1. december.
const WEEKDAYS = ["Tirsdag", "Onsdag", "Torsdag", "Fredag", "Lørdag", "Søndag", "Mandag"];

export function dayOf(minutes: number): number {
  return Math.floor(minutes / MINUTES_PER_DAY);
}

export function weekday(day: number, short = false): string {
  const name = WEEKDAYS[((day % 7) + 7) % 7];
  return short ? name.slice(0, 3) : name;
}

/** »01/12« for dag 0. Scenariet holder sig inden for december. */
export function dateShort(day: number): string {
  return `${String(day + 1).padStart(2, "0")}/12`;
}

/** »I nat«, »I dag«, »I morgen« eller ugedagens navn. */
export function whenLabel(start: number, now: number): string {
  const distance = dayOf(start) - dayOf(now);
  if (distance === 0) return start % MINUTES_PER_DAY >= 23 * 60 ? "I nat" : "I dag";
  if (distance === 1) return "I morgen";
  return weekday(dayOf(start));
}

/** Læser »15:00–23:30« som minutter fra midnat. Slutter vagten næste dag, lægges et døgn til. */
export function parseSpan(text: string): { start: number; end: number } {
  const [from, to] = text.split("–").map((part) => {
    const [hours, minutes] = part.split(":").map(Number);
    return hours * 60 + minutes;
  });
  return { start: from, end: to > from ? to : to + MINUTES_PER_DAY };
}

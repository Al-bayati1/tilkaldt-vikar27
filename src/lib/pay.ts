// En bevidst lille udgave af beregningskernen fra docs/03-teknisk-arkitektur.md:
// en ren funktion, hvor samme input altid giver samme output, og hvor hver linje
// kan forklares. Satserne er opdigtede.

import { MINUTES_PER_DAY, clock } from "./time";

export type PayRule = {
  code: string;
  label: string;
  /** Sats i kroner pr. time. */
  rate: number;
  /** Tidsrum på døgnet, hvor reglen gælder (minutter fra midnat). Udeladt = hele vagten. */
  window?: { from: number; to: number };
};

export type PayLine = {
  code: string;
  label: string;
  hours: number;
  rate: number;
  amount: number;
  /** Det tidsrum, linjen dækker – grundlaget for beregningssporet. */
  from: string;
  to: string;
};

export const DEMO_RULES: PayRule[] = [
  { code: "GRUNDLOEN", label: "Grundløn", rate: 205 },
  { code: "NATTILLAEG", label: "Nattillæg", rate: 48, window: { from: 23 * 60, to: 6 * 60 } },
];

/** Antal minutter af vagten [start, end), der ligger i et tidsrum på døgnet, som kan krydse midnat. */
function overlap(start: number, end: number, window: { from: number; to: number }): { minutes: number; first: number; last: number } {
  let minutes = 0;
  let first = -1;
  let last = -1;
  for (let t = start; t < end; t++) {
    const m = ((t % MINUTES_PER_DAY) + MINUTES_PER_DAY) % MINUTES_PER_DAY;
    const inside = window.from <= window.to ? m >= window.from && m < window.to : m >= window.from || m < window.to;
    if (inside) {
      if (first < 0) first = t;
      last = t + 1;
      minutes++;
    }
  }
  return { minutes, first, last };
}

/** Beregner lønlinjer for en vagt. `start` og `end` er minutter fra midnat på vagtens første dag. */
export function calcPay(start: number, end: number, rules: PayRule[] = DEMO_RULES): PayLine[] {
  if (end <= start) throw new Error("Vagtens sluttid skal ligge efter starttiden");
  const lines: PayLine[] = [];
  for (const rule of rules) {
    const hit = rule.window ? overlap(start, end, rule.window) : { minutes: end - start, first: start, last: end };
    if (hit.minutes === 0) continue;
    const hours = hit.minutes / 60;
    lines.push({
      code: rule.code,
      label: rule.label,
      hours,
      rate: rule.rate,
      // Der regnes i øre for at undgå afrundingsfejl.
      amount: Math.round((hit.minutes * rule.rate * 100) / 60) / 100,
      from: clock(hit.first),
      to: clock(hit.last),
    });
  }
  return lines;
}

export function totalPay(lines: PayLine[]): number {
  return Math.round(lines.reduce((sum, line) => sum + line.amount * 100, 0)) / 100;
}

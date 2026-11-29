// Prototypens fælles tilstand. Den ligger i browseren og deles mellem faner,
// så man kan have disponentens skærm, vikarens app og driftscenteret åbne samtidig
// og se den samme virkelighed. Der er ingen server og ingen rigtige data.

import { useSyncExternalStore } from "react";
import { clock } from "@/lib/time";
import { ME, NEW_ORDER_CANDIDATES, NIGHT_NEED_ID, ORDER_TEMPLATES, initialState } from "./data";
import type { Candidate, Need, ProtoState } from "./types";

const KEY = "vikar27-prototype-v1";

function load(): ProtoState | null {
  try {
    const raw = window.localStorage.getItem(KEY);
    return raw ? (JSON.parse(raw) as ProtoState) : null;
  } catch {
    return null;
  }
}

let state: ProtoState = load() ?? initialState();
const listeners = new Set<() => void>();

function commit(next: ProtoState) {
  state = next;
  try {
    window.localStorage.setItem(KEY, JSON.stringify(next));
  } catch {
    // Prototypen virker også uden lager – så deles tilstanden blot ikke mellem faner.
  }
  listeners.forEach((listener) => listener());
}

if (typeof window !== "undefined") {
  window.addEventListener("storage", (event) => {
    if (event.key !== KEY) return;
    state = event.newValue ? (JSON.parse(event.newValue) as ProtoState) : initialState();
    listeners.forEach((listener) => listener());
  });
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export function useProto(): ProtoState {
  return useSyncExternalStore(subscribe, () => state);
}

/** Flytter scenariets ur frem og returnerer det nye klokkeslæt som tekst. */
function tick(draft: ProtoState, minutes = 1): string {
  draft.now += minutes;
  return clock(draft.now);
}

function update(recipe: (draft: ProtoState) => void) {
  const draft = JSON.parse(JSON.stringify(state)) as ProtoState;
  recipe(draft);
  commit(draft);
}

function addEvent(draft: ProtoState, needId: string, at: string, text: string, sub?: string) {
  (draft.events[needId] ??= []).push({ at, text, sub });
}

function fill(draft: ProtoState, needId: string, candidateId: string, at: string) {
  const need = draft.needs.find((n) => n.id === needId);
  const list = draft.candidates[needId] ?? [];
  const winner = list.find((c) => c.id === candidateId);
  if (!need || !winner || need.status === "filled") return;

  need.status = "filled";
  need.filledBy = winner.name;
  need.filledAt = at;
  need.risk = 0;
  let withdrawn = 0;
  for (const candidate of list) {
    if (candidate.id === candidateId) {
      candidate.state = "ja";
      candidate.at = at;
      candidate.channel = undefined;
    } else if (candidate.state === "sendt" || candidate.state === "set") {
      candidate.state = "trukket";
      candidate.at = at;
      candidate.channel = undefined;
      withdrawn++;
    }
  }
  addEvent(draft, needId, at, `${winner.name} sagde ja`, "Regler kontrolleret på ny: alt i orden");
  if (withdrawn > 0) addEvent(draft, needId, at, `${withdrawn === 1 ? "1 tilbud" : `${withdrawn} tilbud`} trukket tilbage`);
  addEvent(draft, needId, at, `${need.place.split(",")[0]} har fået besked`, "Briefing sendt til vikaren");

  if (needId === NIGHT_NEED_ID) {
    draft.draft = null;
    const [first, last] = winner.name.split(" ");
    draft.thread.push({ from: "tilkaldt", at, text: `Vagten er besat. ${first} ${last[0]}. kommer kl. ${clock(need.start)}.` });
  }
}

export const actions = {
  /** Vikaren tager vagten i sin app. */
  acceptOffer() {
    update((draft) => {
      if (draft.vikar.offer !== "open") return;
      const at = tick(draft, 2);
      draft.vikar.offer = "accepted";
      fill(draft, NIGHT_NEED_ID, ME.id, at);
    });
  },

  /** Vikaren siger nej tak. Kort efter siger den næste i rækken ja, så forløbet kan fortsætte. */
  declineOffer() {
    update((draft) => {
      if (draft.vikar.offer !== "open") return;
      const at = tick(draft);
      draft.vikar.offer = "declined";
      const me = draft.candidates[NIGHT_NEED_ID]?.find((c) => c.id === ME.id);
      if (me) {
        me.state = "nej";
        me.at = at;
      }
      addEvent(draft, NIGHT_NEED_ID, at, `${ME.name} sagde nej tak`, "Et nej påvirker ikke fremtidige tilbud");
    });
    window.setTimeout(() => {
      update((draft) => {
        const need = draft.needs.find((n) => n.id === NIGHT_NEED_ID);
        if (!need || need.status === "filled") return;
        fill(draft, NIGHT_NEED_ID, "jp", tick(draft));
      });
    }, 2500);
  },

  /** Disponenten udvider til næste runde. */
  expandRound(needId: string) {
    update((draft) => {
      const waiting = (draft.candidates[needId] ?? []).filter((c) => c.state === "venter");
      if (waiting.length === 0) return;
      const at = tick(draft);
      waiting.forEach((candidate) => {
        candidate.state = "sendt";
        candidate.at = at;
      });
      addEvent(draft, needId, at, `Tilbud sendt til ${waiting.length} mere`, "Udvidet af disponenten");
    });
  },

  /** Disponenten tilbyder vagten direkte til én. */
  offerDirect(needId: string, candidateId: string) {
    update((draft) => {
      const candidate = draft.candidates[needId]?.find((c) => c.id === candidateId);
      if (!candidate || candidate.state !== "venter") return;
      const at = tick(draft);
      candidate.state = "sendt";
      candidate.at = at;
      addEvent(draft, needId, at, `Tilbudt direkte til ${candidate.name}`);
    });
  },

  /** Disponenten sender Robertas udkast til partneren. */
  sendDraft(text: string) {
    update((draft) => {
      if (!draft.draft) return;
      const at = tick(draft);
      draft.thread.push({ from: "tilkaldt", at, text });
      draft.draft = null;
      addEvent(draft, NIGHT_NEED_ID, at, "Besked sendt til Egelunden", "Udkast fra Roberta, godkendt af disponenten");
    });
  },

  /** Partneren bestiller en vagt mere i sin app. Returnerer id'et på det nye behov. */
  placeOrder(templateId: string, wish: string): string {
    const template = ORDER_TEMPLATES.find((t) => t.id === templateId) ?? ORDER_TEMPLATES[0];
    const id = `p${Date.now().toString(36)}`;
    update((draft) => {
      const at = tick(draft);
      const need: Need = {
        id,
        place: "Egelunden, Nord",
        fullPlace: "Egelunden, afdeling Nord",
        area: "Nord",
        group: template.group,
        start: template.start,
        end: template.end,
        kind: template.kind,
        profession: template.profession,
        professionLong: template.professionLong,
        risk: 18,
        orderedAt: at,
        orderedVia: "i appen",
        price: template.price,
        pay: template.pay,
        eligible: "7 af 11",
        requires: ["Introduceret til stedet", "Straffeattest set"],
        status: "open",
        fromPartnerApp: true,
      };
      draft.needs.push(need);
      draft.totalShiftsToday += 1;
      const candidates: Candidate[] = NEW_ORDER_CANDIDATES.map(([name, initials, note], index) => ({
        id: `${id}-${index}`,
        name,
        initials,
        role: template.profession,
        note,
        round: 1,
        state: "sendt",
        at,
      }));
      draft.candidates[id] = candidates;
      draft.events[id] = [
        { at, text: "Bestilt i appen", sub: wish ? `Ønske: »${wish}«` : "Afdelingsleder, Egelunden Nord" },
        { at, text: "Tilbud sendt til 3", sub: "Startet automatisk efter aftalen" },
      ];
    });
    // Den første i rækken siger ja efter få sekunder, så partneren kan se status skifte.
    window.setTimeout(() => {
      update((draft) => {
        const need = draft.needs.find((n) => n.id === id);
        if (!need || need.status === "filled") return;
        fill(draft, id, `${id}-0`, tick(draft, 3));
      });
    }, 4000);
    return id;
  },

  /** Hjælpeknap i prototypen: spoler frem til vagten er slut. */
  finishShift() {
    update((draft) => {
      draft.vikar.shiftDone = true;
    });
  },

  /** Vikaren bekræfter sine timer. */
  confirmHours() {
    update((draft) => {
      if (draft.vikar.hoursConfirmed) return;
      draft.vikar.hoursConfirmed = true;
      addEvent(draft, NIGHT_NEED_ID, "07:02", `${ME.name} har bekræftet 8 timer`, "Sendt til godkendelse hos Egelunden");
      draft.timesheets.push({ id: "t-night", day: "Tir. 1. dec.", time: "23:00–07:00", worker: ME.short, hours: 8, status: "afventer" });
    });
  },

  setHandover(value: string) {
    update((draft) => {
      draft.vikar.handover = value;
    });
  },

  /** Partneren godkender timer – alle, eller kun dem uden afvigelse. */
  approveHours(mode: "alle" | "uden-afvigelse") {
    update((draft) => {
      for (const row of draft.timesheets) {
        if (mode === "alle" || !row.deviation) row.status = "godkendt";
      }
    });
  },

  reset() {
    commit(initialState());
  },
};

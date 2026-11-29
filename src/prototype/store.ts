// Prototypens fælles tilstand. Den ligger i browseren og deles mellem faner,
// så man kan have disponentens skærm, vikarens app og driftscenteret åbne samtidig
// og se den samme virkelighed. Der er ingen server og ingen rigtige data.
// Selve reglerne står i logic.ts.

import { useSyncExternalStore } from "react";
import { NIGHT_NEED_ID, initialState } from "./data";
import * as logic from "./logic";
import type { AkutSlot, ProtoState, VikarSettings } from "./types";

const KEY = "vikar27-prototype-v2";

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
    try {
      state = event.newValue ? (JSON.parse(event.newValue) as ProtoState) : initialState();
    } catch {
      state = initialState();
    }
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

function update<T>(recipe: (draft: ProtoState) => T): T {
  const draft = JSON.parse(JSON.stringify(state)) as ProtoState;
  const result = recipe(draft);
  commit(draft);
  return result;
}

/** Lader forløbet gå videre af sig selv efter et øjeblik, så man kan se status skifte. */
function later(milliseconds: number, recipe: (draft: ProtoState) => void) {
  window.setTimeout(() => update(recipe), milliseconds);
}

export const actions = {
  // Vikaren
  acceptOffer: () => update(logic.acceptOffer),
  declineOffer() {
    update(logic.declineOffer);
    later(2500, (draft) => logic.otherAccepts(draft, NIGHT_NEED_ID, "jp"));
  },
  takeShift: (needId: string) => update((draft) => logic.takeShift(draft, needId)),
  showInterest: (needId: string) => update((draft) => logic.showInterest(draft, needId)),
  withdrawInterest: (needId: string) => update((draft) => logic.withdrawInterest(draft, needId)),
  reportSick(needId: string) {
    update((draft) => logic.reportSick(draft, needId));
    // En afløser siger ja kort efter, så partneren kan se, at vagten bliver besat igen.
    later(3500, (draft) => {
      const next = (draft.candidates[needId] ?? []).find((candidate) => candidate.state === "sendt" || candidate.state === "set");
      if (next) logic.otherAccepts(draft, needId, next.id, 4);
    });
  },
  toggleAkut: (day: number, slot: AkutSlot) => update((draft) => logic.toggleAkut(draft, day, slot)),
  cycleAvailability: (day: number) => update((draft) => logic.cycleAvailability(draft, day)),
  finishShift: () => update(logic.finishShift),
  confirmHours: () => update(logic.confirmHours),
  setHandover: (value: string) => update((draft) => logic.setHandover(draft, value)),
  sendChat: (from: "vikar" | "tilkaldt", text: string) => update((draft) => logic.sendChat(draft, from, text)),
  readChat: (reader: "vikar" | "tilkaldt") => update((draft) => logic.readChat(draft, reader)),
  readNotification: (id: string) => update((draft) => logic.readNotification(draft, id)),
  readAllNotifications: () => update(logic.readAllNotifications),
  setSetting: (key: keyof VikarSettings, value: boolean) => update((draft) => logic.setSetting(draft, key, value)),
  setLoggedIn: (value: boolean) => update((draft) => logic.setLoggedIn(draft, value)),

  // Disponenten
  expandRound: (needId: string) => update((draft) => logic.expandRound(draft, needId)),
  offerDirect: (needId: string, candidateId: string) => update((draft) => logic.offerDirect(draft, needId, candidateId)),
  assignInterested: (needId: string, candidateId: string) => update((draft) => logic.assignInterested(draft, needId, candidateId)),
  sendDraft: (text: string) => update((draft) => logic.sendDraft(draft, text)),

  // Partneren
  placeOrder(templateId: string, wish: string): string {
    const id = `p${Date.now().toString(36)}`;
    update((draft) => logic.placeOrder(draft, id, templateId, wish));
    later(4000, (draft) => logic.otherAccepts(draft, id, `${id}-0`, 3));
    return id;
  },
  approveHours: (mode: "alle" | "uden-afvigelse") => update((draft) => logic.approveHours(draft, mode)),

  reset: () => commit(initialState()),
};

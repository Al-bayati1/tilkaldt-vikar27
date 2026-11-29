// Prototypens regler og handlinger som rene funktioner: de læser og ændrer kun den
// tilstand, de får ind, og kan derfor testes uden browser. Det er her, sammenhængene
// mellem vikarens app, disponenten og partneren er samlet.

import { MINUTES_PER_DAY, clock, dayOf, span, whenLabel } from "@/lib/time";
import { ME, NEW_ORDER_CANDIDATES, NIGHT_NEED_ID, ORDER_TEMPLATES, REPLACEMENTS } from "./data";
import type { AkutSlot, Availability, Candidate, Need, OfferState, ProtoState, ShiftKind, VikarNotification, VikarSettings } from "./types";

/** Daglig hvileperiode mellem to vagter. */
export const REST_MINUTES = 11 * 60;

export const AKUT_SLOTS: AkutSlot[] = ["dag", "aften", "nat"];

const SLOT_OF_KIND: Record<ShiftKind, AkutSlot> = { dag: "dag", aften: "aften", nat: "nat", sovende: "nat" };

const SLOT_WINDOW: Record<AkutSlot, [number, number]> = {
  dag: [7 * 60, 15 * 60],
  aften: [15 * 60, 23 * 60],
  nat: [23 * 60, 31 * 60],
};

export function akutKey(day: number, slot: AkutSlot): string {
  return `${day}-${slot}`;
}

// ---------- Opslag ----------

export function findNeed(state: ProtoState, needId: string): Need | undefined {
  return state.needs.find((need) => need.id === needId);
}

/** Vikarens egne vagter, tidligst først. */
export function myShifts(state: ProtoState): Need[] {
  return state.needs.filter((need) => need.status === "filled" && need.filledBy === ME.name).sort((a, b) => a.start - b.start);
}

/** Kommende vagter. Nattevagten forsvinder herfra, når prototypen er spolet frem til dens afslutning. */
export function upcomingShifts(state: ProtoState): Need[] {
  return myShifts(state).filter((need) => !(need.id === NIGHT_NEED_ID && state.vikar.shiftDone));
}

/** Ledige vagter, vikaren er uddannet til. Et tilbud, vikaren har sagt nej til, vises ikke igen. */
export function openShiftsForMe(state: ProtoState): Need[] {
  return state.needs
    .filter((need) => need.status === "open" && need.profession === ME.profession)
    .filter((need) => !(need.id === NIGHT_NEED_ID && state.vikar.offer === "declined"))
    .filter((need) => !state.vikar.sick.includes(need.id))
    .sort((a, b) => a.start - b.start);
}

export function isIntroduced(need: Need): boolean {
  return ME.introduced.includes(need.fullPlace);
}

/**
 * Egnethedskontrol for vikaren: overlap og 11 timers hvile mod egne vagter.
 * Returnerer en forklaring, hvis vagten ikke kan tages – ellers null.
 */
export function blockReason(state: ProtoState, need: Need): string | null {
  for (const shift of myShifts(state)) {
    if (shift.id === need.id) continue;
    const label = `${whenLabel(shift.start, state.now).toLowerCase()} ${span(shift.start, shift.end)}`;
    if (need.start < shift.end && shift.start < need.end) return `Du har allerede en vagt ${label}.`;
    const gap = need.start >= shift.end ? need.start - shift.end : shift.start - need.end;
    if (gap < REST_MINUTES) return `Der skal være 11 timers hvile mellem to vagter. Du har vagt ${label}.`;
  }
  return null;
}

export type ShiftOptions = {
  /** Forklaring, hvis vagten ikke kan tages. */
  blocked: string | null;
  /** Vagten er tilbudt direkte til vikaren. */
  offered: boolean;
  /** Vikaren kan tage vagten med ét tryk, fordi stedet er kendt. */
  instant: boolean;
  interested: boolean;
};

export function shiftOptions(state: ProtoState, need: Need): ShiftOptions {
  const blocked = blockReason(state, need);
  const offered = need.id === NIGHT_NEED_ID && need.status === "open" && state.vikar.offer === "open";
  return {
    blocked,
    offered,
    instant: !blocked && !offered && isIntroduced(need),
    interested: state.vikar.interests.includes(need.id),
  };
}

export function slotOf(need: Need): { day: number; slot: AkutSlot } {
  return { day: dayOf(need.start), slot: SLOT_OF_KIND[need.kind] };
}

/** Står vikaren på akutlisten til det tidsrum, vagten ligger i? */
export function onAkutFor(state: ProtoState, need: Need): boolean {
  const { day, slot } = slotOf(need);
  return Boolean(state.vikar.akut[akutKey(day, slot)]);
}

/** Antal vikarer på akutlisten til vagtens tidsrum. */
export function akutCount(state: ProtoState, need: Need): number {
  return need.akutOthers + (need.profession === ME.profession && onAkutFor(state, need) ? 1 : 0);
}

/** Har vikaren en vagt i akutlistens tidsrum den dag? Så kan man ikke også stå på akutlisten. */
export function shiftInSlot(state: ProtoState, day: number, slot: AkutSlot): Need | undefined {
  const [from, to] = SLOT_WINDOW[slot];
  const start = day * MINUTES_PER_DAY + from;
  const end = day * MINUTES_PER_DAY + to;
  return myShifts(state).find((shift) => shift.start < end && start < shift.end);
}

export function unreadNotifications(state: ProtoState): number {
  return state.vikar.notifications.filter((n) => !n.read).length;
}

/** Ulæste beskeder for den ene part i samtalen mellem vikaren og kontoret. */
export function unreadChat(state: ProtoState, reader: "vikar" | "tilkaldt"): number {
  return state.vikar.chat.filter((message) => message.from !== reader && !message.read).length;
}

// ---------- Hjælpere til handlinger ----------

/** Flytter scenariets ur frem og returnerer det nye klokkeslæt som tekst. */
function tick(draft: ProtoState, minutes = 1): string {
  draft.now += minutes;
  return clock(draft.now);
}

function addEvent(draft: ProtoState, needId: string, at: string, text: string, sub?: string) {
  (draft.events[needId] ??= []).push({ at, text, sub });
}

function notify(draft: ProtoState, at: string, title: string, body: string, target?: VikarNotification["target"]) {
  draft.vikar.notifications.unshift({ id: `v${draft.vikar.notifications.length + 1}-${draft.now}`, at, title, body, read: false, target });
}

function shiftText(draft: ProtoState, need: Need): string {
  return `${whenLabel(need.start, draft.now)} ${span(need.start, need.end)} på ${need.fullPlace}`;
}

function meAsCandidate(state: OfferState, at: string): Candidate {
  return { id: ME.id, name: ME.name, initials: ME.initials, role: ME.profession, note: "", round: 1, state, at };
}

/**
 * Besætter en vagt. Alle andre tilbud trækkes tilbage, partneren får besked, og hvis det er
 * vikaren selv, ryddes interesse og akutliste for tidsrummet.
 */
function fill(draft: ProtoState, needId: string, candidateId: string, at: string, how: string) {
  const need = findNeed(draft, needId);
  const list = (draft.candidates[needId] ??= []);
  const winner = list.find((candidate) => candidate.id === candidateId);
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
    } else if (candidate.state === "sendt" || candidate.state === "set" || candidate.state === "interesseret") {
      candidate.state = "trukket";
      candidate.at = at;
      candidate.channel = undefined;
      withdrawn++;
    }
  }
  addEvent(draft, needId, at, `${winner.name} ${how}`, "Regler kontrolleret på ny: alt i orden");
  if (withdrawn > 0) addEvent(draft, needId, at, `${withdrawn === 1 ? "1 tilbud" : `${withdrawn} tilbud`} trukket tilbage`);
  addEvent(draft, needId, at, `${need.place.split(",")[0]} har fået besked`, "Briefing sendt til vikaren");

  if (needId === NIGHT_NEED_ID) {
    draft.draft = null;
    const [first, last] = winner.name.split(" ");
    draft.thread.push({ from: "tilkaldt", at, text: `Vagten er besat. ${first} ${last[0]}. kommer kl. ${clock(need.start)}.` });
  }

  const hadInterest = draft.vikar.interests.includes(needId);
  draft.vikar.interests = draft.vikar.interests.filter((id) => id !== needId);
  if (candidateId === ME.id) {
    // En vagt i tidsrummet erstatter pladsen på akutlisten.
    const { day, slot } = slotOf(need);
    delete draft.vikar.akut[akutKey(day, slot)];
    draft.vikar.availability[day] = "ledig";
    if (needId === NIGHT_NEED_ID) draft.vikar.offer = "accepted";
  } else if (hadInterest || (needId === NIGHT_NEED_ID && draft.vikar.offer === "open")) {
    notify(draft, at, "Vagten er taget", `${shiftText(draft, need)} er besat af en kollega.`, "ledige");
  }
}

// ---------- Vikarens handlinger ----------

/** Vikaren tager nattevagten, som er tilbudt direkte. */
export function acceptOffer(draft: ProtoState) {
  if (draft.vikar.offer !== "open" || findNeed(draft, NIGHT_NEED_ID)?.status !== "open") return;
  fill(draft, NIGHT_NEED_ID, ME.id, tick(draft, 2), "sagde ja");
}

export function declineOffer(draft: ProtoState) {
  if (draft.vikar.offer !== "open") return;
  const at = tick(draft);
  draft.vikar.offer = "declined";
  const me = draft.candidates[NIGHT_NEED_ID]?.find((candidate) => candidate.id === ME.id);
  if (me) {
    me.state = "nej";
    me.at = at;
  }
  addEvent(draft, NIGHT_NEED_ID, at, `${ME.name} sagde nej tak`, "Et nej påvirker ikke fremtidige tilbud");
}

/** Vikaren tager en ledig vagt med ét tryk. Kræver, at stedet er kendt, og at reglerne er overholdt. */
export function takeShift(draft: ProtoState, needId: string) {
  const need = findNeed(draft, needId);
  if (!need || need.status !== "open" || !shiftOptions(draft, need).instant) return;
  const at = tick(draft);
  const list = (draft.candidates[needId] ??= []);
  if (!list.some((candidate) => candidate.id === ME.id)) list.push(meAsCandidate("sendt", at));
  fill(draft, needId, ME.id, at, "tog vagten selv");
}

/** Vikaren viser interesse. Disponenten ser det og kan tildele vagten. */
export function showInterest(draft: ProtoState, needId: string) {
  const need = findNeed(draft, needId);
  if (!need || need.status !== "open" || draft.vikar.interests.includes(needId) || blockReason(draft, need)) return;
  const at = tick(draft);
  draft.vikar.interests.push(needId);
  const list = (draft.candidates[needId] ??= []);
  const me = list.find((candidate) => candidate.id === ME.id);
  if (me) {
    me.state = "interesseret";
    me.at = at;
  } else {
    list.push(meAsCandidate("interesseret", at));
  }
  addEvent(draft, needId, at, `${ME.name} har vist interesse`, isIntroduced(need) ? "Kender stedet" : "Er ikke introduceret til stedet endnu");
}

export function withdrawInterest(draft: ProtoState, needId: string) {
  if (!draft.vikar.interests.includes(needId)) return;
  const at = tick(draft);
  draft.vikar.interests = draft.vikar.interests.filter((id) => id !== needId);
  draft.candidates[needId] = (draft.candidates[needId] ?? []).filter((candidate) => !(candidate.id === ME.id && candidate.state === "interesseret"));
  addEvent(draft, needId, at, `${ME.name} har trukket sin interesse tilbage`);
}

/**
 * Vikaren melder sig syg fra en vagt. Vagten frigives straks, erstatningen starter,
 * og partneren får besked – uden at årsagen oplyses.
 */
export function reportSick(draft: ProtoState, needId: string) {
  const need = findNeed(draft, needId);
  if (!need || need.status !== "filled" || need.filledBy !== ME.name) return;
  const at = tick(draft);
  const soon = need.start - draft.now < MINUTES_PER_DAY;
  need.status = "open";
  need.filledBy = undefined;
  need.filledAt = undefined;
  need.prefilled = false;
  need.reopened = true;
  need.urgent = soon;
  need.risk = soon ? 64 : 22;
  need.strategy = "kaskade";

  const list = (draft.candidates[needId] ??= []);
  const me = list.find((candidate) => candidate.id === ME.id);
  if (me) {
    me.state = "syg";
    me.at = at;
    me.channel = undefined;
  } else {
    list.push(meAsCandidate("syg", at));
  }
  let offered = 0;
  for (const candidate of list) {
    if (candidate.id !== ME.id && (candidate.state === "trukket" || candidate.state === "venter")) {
      candidate.state = "sendt";
      candidate.at = at;
      offered++;
    }
  }
  if (offered === 0) {
    REPLACEMENTS.forEach(([name, initials, note], index) => {
      list.push({ id: `${needId}-r${index}`, name, initials, role: need.profession, note, round: 1, state: "sendt", at });
    });
    offered = REPLACEMENTS.length;
  }

  draft.vikar.sick.push(needId);
  addEvent(draft, needId, at, `${ME.name} har meldt sig syg`, "Vagten er frigivet");
  addEvent(draft, needId, at, `Tilbud sendt til ${offered}`, "Erstatning startet automatisk");
  notify(draft, at, "Din sygemelding er modtaget", `${shiftText(draft, need)} er frigivet. God bedring.`, "mine");
  if (needId === NIGHT_NEED_ID) {
    draft.thread.push({ from: "tilkaldt", at, text: `${ME.short} er blevet forhindret. Vi er i gang med at finde en afløser.` });
  }
}

/**
 * Akutlisten. Man kan ikke stå på listen i et tidsrum, hvor man har en vagt, og en plads
 * på listen betyder, at dagen regnes som ledig.
 */
export function toggleAkut(draft: ProtoState, day: number, slot: AkutSlot) {
  const key = akutKey(day, slot);
  if (draft.vikar.akut[key]) {
    delete draft.vikar.akut[key];
    return;
  }
  if (shiftInSlot(draft, day, slot)) return;
  draft.vikar.akut[key] = true;
  draft.vikar.availability[day] = "ledig";
}

/** Tilgængelighed skifter mellem ikke angivet, ledig og optaget. En optaget dag rydder akutlisten den dag. */
export function cycleAvailability(draft: ProtoState, day: number) {
  const current: Availability | undefined = draft.vikar.availability[day];
  if (current === undefined) {
    draft.vikar.availability[day] = "ledig";
  } else if (current === "ledig") {
    draft.vikar.availability[day] = "optaget";
    for (const slot of AKUT_SLOTS) delete draft.vikar.akut[akutKey(day, slot)];
  } else {
    delete draft.vikar.availability[day];
  }
}

/** Hjælpeknap i prototypen: spoler frem til nattevagten er slut. */
export function finishShift(draft: ProtoState) {
  if (findNeed(draft, NIGHT_NEED_ID)?.filledBy === ME.name) draft.vikar.shiftDone = true;
}

/** Vikaren bekræfter sine timer. De går videre til partnerens godkendelse. */
export function confirmHours(draft: ProtoState) {
  if (draft.vikar.hoursConfirmed || !draft.vikar.shiftDone) return;
  draft.vikar.hoursConfirmed = true;
  addEvent(draft, NIGHT_NEED_ID, "07:02", `${ME.name} har bekræftet 8 timer`, "Sendt til godkendelse hos Egelunden");
  draft.timesheets.push({ id: "t-night", day: "Tir. 1. dec.", time: "23:00–07:00", worker: ME.short, hours: 8, status: "afventer" });
}

export function setHandover(draft: ProtoState, value: string) {
  draft.vikar.handover = value;
}

/** Besked mellem vikaren og kontoret. At svare betyder, at man har læst modpartens beskeder. */
export function sendChat(draft: ProtoState, from: "vikar" | "tilkaldt", text: string) {
  const body = text.trim();
  if (!body) return;
  const at = tick(draft);
  for (const message of draft.vikar.chat) if (message.from !== from) message.read = true;
  draft.vikar.chat.push({ from, at: `I dag ${at}`, text: body, read: false });
  if (from === "tilkaldt") notify(draft, at, "Ny besked fra Tilkaldt", body.length > 70 ? `${body.slice(0, 70)}…` : body, "beskeder");
}

export function readChat(draft: ProtoState, reader: "vikar" | "tilkaldt") {
  for (const message of draft.vikar.chat) if (message.from !== reader) message.read = true;
}

export function readNotification(draft: ProtoState, id: string) {
  const notification = draft.vikar.notifications.find((n) => n.id === id);
  if (notification) notification.read = true;
}

export function readAllNotifications(draft: ProtoState) {
  for (const notification of draft.vikar.notifications) notification.read = true;
}

export function setSetting(draft: ProtoState, key: keyof VikarSettings, value: boolean) {
  draft.vikar.settings[key] = value;
}

export function setLoggedIn(draft: ProtoState, value: boolean) {
  draft.vikar.loggedIn = value;
}

// ---------- Disponentens handlinger ----------

/** Disponenten udvider til næste runde. */
export function expandRound(draft: ProtoState, needId: string) {
  const waiting = (draft.candidates[needId] ?? []).filter((candidate) => candidate.state === "venter");
  if (waiting.length === 0) return;
  const at = tick(draft);
  waiting.forEach((candidate) => {
    candidate.state = "sendt";
    candidate.at = at;
  });
  addEvent(draft, needId, at, `Tilbud sendt til ${waiting.length} mere`, "Udvidet af disponenten");
}

/** Disponenten tilbyder vagten direkte til én. */
export function offerDirect(draft: ProtoState, needId: string, candidateId: string) {
  const candidate = draft.candidates[needId]?.find((c) => c.id === candidateId);
  if (!candidate || candidate.state !== "venter") return;
  const at = tick(draft);
  candidate.state = "sendt";
  candidate.at = at;
  addEvent(draft, needId, at, `Tilbudt direkte til ${candidate.name}`);
}

/** Disponenten tildeler vagten til en vikar, der har vist interesse. Reglerne kontrolleres igen. */
export function assignInterested(draft: ProtoState, needId: string, candidateId: string): boolean {
  const need = findNeed(draft, needId);
  const candidate = draft.candidates[needId]?.find((c) => c.id === candidateId);
  if (!need || need.status !== "open" || candidate?.state !== "interesseret") return false;
  if (candidateId === ME.id && blockReason(draft, need)) return false;
  const at = tick(draft);
  fill(draft, needId, candidateId, at, "fik vagten tildelt");
  if (candidateId === ME.id) notify(draft, at, "Du har fået vagten", `${shiftText(draft, need)} er din.`, "mine");
  return true;
}

/** Disponenten sender Robertas udkast til partneren. */
export function sendDraft(draft: ProtoState, text: string) {
  if (!draft.draft) return;
  const at = tick(draft);
  draft.thread.push({ from: "tilkaldt", at, text });
  draft.draft = null;
  addEvent(draft, NIGHT_NEED_ID, at, "Besked sendt til Egelunden", "Udkast fra Roberta, godkendt af disponenten");
}

/** En anden vikar siger ja. Bruges til at lade forløbet gå videre af sig selv i prototypen. */
export function otherAccepts(draft: ProtoState, needId: string, candidateId: string, minutes = 1) {
  const need = findNeed(draft, needId);
  const candidate = draft.candidates[needId]?.find((c) => c.id === candidateId);
  if (!need || need.status === "filled" || !candidate || (candidate.state !== "sendt" && candidate.state !== "set")) return;
  fill(draft, needId, candidateId, tick(draft, minutes), "sagde ja");
}

// ---------- Partnerens handlinger ----------

/** Partneren bestiller en vagt mere. Tilbuddet går straks ud til de tre bedst egnede. */
export function placeOrder(draft: ProtoState, id: string, templateId: string, wish: string) {
  const template = ORDER_TEMPLATES.find((t) => t.id === templateId) ?? ORDER_TEMPLATES[0];
  const at = tick(draft);
  draft.needs.push({
    id,
    place: "Egelunden, Nord",
    fullPlace: "Egelunden, afdeling Nord",
    area: "Nord",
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
    strategy: "kaskade",
    akutOthers: 1,
    status: "open",
    fromPartnerApp: true,
  });
  draft.totalShiftsToday += 1;
  draft.candidates[id] = NEW_ORDER_CANDIDATES.map(([name, initials, note], index) => ({
    id: `${id}-${index}`,
    name,
    initials,
    role: template.profession,
    note,
    round: 1,
    state: "sendt",
    at,
  }));
  draft.events[id] = [
    { at, text: "Bestilt i appen", sub: wish ? `Ønske: »${wish}«` : "Afdelingsleder, Egelunden Nord" },
    { at, text: "Tilbud sendt til 3", sub: "Startet automatisk efter aftalen" },
  ];
}

/** Partneren godkender timer – alle, eller kun dem uden afvigelse. Vikaren får besked om sine egne. */
export function approveHours(draft: ProtoState, mode: "alle" | "uden-afvigelse") {
  let mine = 0;
  for (const row of draft.timesheets) {
    if (row.status === "godkendt" || (mode === "uden-afvigelse" && row.deviation)) continue;
    row.status = "godkendt";
    if (row.worker === ME.short) mine++;
  }
  if (mine > 0) {
    notify(draft, clock(draft.now), "Dine timer er godkendt", `Egelunden har godkendt ${mine === 1 ? "1 vagt" : `${mine} vagter`}.`, "timer");
  }
}

/** Ugedag og klokkeslæt til lister, fx »Fredag 23:00–07:00«. */
export function shiftTitle(state: ProtoState, need: Need): string {
  return `${whenLabel(need.start, state.now)} ${span(need.start, need.end)}`;
}

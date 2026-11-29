// Alle navne, steder, satser og beløb er opdigtede.

import type { Candidate, Need, ProtoState } from "./types";

const h = (hours: number, minutes = 0) => hours * 60 + minutes;

/** Scenariet begynder tirsdag 1. december kl. 18:49. */
export const SCENARIO_START = h(18, 49);
export const TODAY_LABEL = "Tirsdag 1. december";
export const TOMORROW_LABEL = "Onsdag 2. december";

/** Vikaren, hvis telefon prototypen viser. */
export const ME = { id: "ak", name: "Anna Kjær", short: "Anna K.", first: "Anna", initials: "AK" };

/** Partnerens afdeling i prototypen. */
export const PARTNER_PLACE = "Egelunden, afdeling Nord";

export const NIGHT_NEED_ID = "n1";

const needs: Need[] = [
  {
    id: NIGHT_NEED_ID,
    place: "Egelunden, Nord",
    fullPlace: "Egelunden, afdeling Nord",
    area: "Nord",
    group: "I nat",
    start: h(23),
    end: h(31),
    kind: "nat",
    profession: "SSA",
    professionLong: "Social- og sundhedsassistent",
    risk: 72,
    urgent: true,
    orderedAt: "18:42",
    orderedVia: "i appen",
    price: 2880,
    pay: 1976,
    eligible: "8 af 12",
    requires: ["Autorisation som SSA", "Medicinhåndtering", "Introduceret til stedet", "Straffeattest set"],
    status: "open",
    fromPartnerApp: true,
  },
  {
    id: "n2",
    place: "Pilehuset",
    fullPlace: "Pilehuset",
    area: "Syd",
    group: "I nat",
    start: h(23),
    end: h(31),
    kind: "sovende",
    profession: "Pædagog",
    professionLong: "Pædagog",
    risk: 35,
    orderedAt: "16:10",
    orderedVia: "på mail",
    price: 2480,
    pay: 1650,
    eligible: "5 af 9",
    requires: ["Pædagoguddannelse", "Introduceret til stedet", "Børneattest set"],
    status: "open",
  },
  {
    id: "n3",
    place: "Kastaniehuset",
    fullPlace: "Kastaniehuset",
    area: "Vest",
    group: "I morgen",
    start: h(31),
    end: h(39),
    kind: "dag",
    profession: "SSA",
    professionLong: "Social- og sundhedsassistent",
    seats: "1 af 2 besat",
    risk: 41,
    orderedAt: "14:25",
    orderedVia: "på telefon",
    price: 2640,
    pay: 1640,
    eligible: "6 af 12",
    requires: ["Autorisation som SSA", "Medicinhåndtering"],
    status: "open",
  },
  {
    id: "n4",
    place: "Birkehuset",
    fullPlace: "Birkehuset",
    area: "Øst",
    group: "I morgen",
    start: h(31),
    end: h(39),
    kind: "dag",
    profession: "Pædagog",
    professionLong: "Pædagog",
    risk: 25,
    orderedAt: "11:02",
    orderedVia: "i appen",
    price: 2760,
    pay: 1640,
    eligible: "9 af 14",
    requires: ["Pædagoguddannelse", "Konflikthåndtering"],
    status: "open",
  },
  {
    id: "n5",
    place: "Egelunden, Syd",
    fullPlace: "Egelunden, afdeling Syd",
    area: "Syd",
    group: "I morgen",
    start: h(39),
    end: h(47),
    kind: "aften",
    profession: "Pæd. assistent",
    professionLong: "Pædagogisk assistent",
    risk: 12,
    orderedAt: "09:40",
    orderedVia: "i appen",
    price: 2640,
    pay: 1640,
    eligible: "11 af 16",
    requires: ["Introduceret til stedet"],
    status: "open",
  },
];

const nightCandidates: Candidate[] = [
  {
    id: ME.id,
    name: ME.name,
    initials: ME.initials,
    role: "SSA",
    note: "Kender stedet fra 14 vagter · Ledig i nat og ønsker nattevagter",
    round: 1,
    state: "set",
    at: "18:44",
    factors: [
      { label: "Kendskab", value: "14 vagter her", score: 5 },
      { label: "Egne ønsker", value: "Nat, 25 t/uge", score: 4 },
      { label: "Timer denne uge", value: "18 af 25", score: 4 },
      { label: "Transport", value: "12 min.", score: 4 },
      { label: "Hviletid", value: "Overholdt", score: 5 },
    ],
  },
  {
    id: "jp",
    name: "Jonas Pedersen",
    initials: "JP",
    role: "SSA",
    note: "Afløser i husets faste team · Har 22 af ønskede 30 timer i denne uge",
    round: 1,
    state: "sendt",
    at: "18:42",
    channel: "Sms sendt 18:47",
    factors: [
      { label: "Kendskab", value: "9 vagter her", score: 4 },
      { label: "Egne ønsker", value: "Alle vagter", score: 3 },
      { label: "Timer denne uge", value: "22 af 30", score: 3 },
      { label: "Transport", value: "21 min.", score: 3 },
      { label: "Hviletid", value: "Overholdt", score: 5 },
    ],
  },
  { id: "ms", name: "Maja Sørensen", initials: "MS", role: "SSA", note: "Introduceret i oktober, 6 vagter her", round: 1, state: "nej", at: "18:47" },
  { id: "sl", name: "Sara Lund", initials: "SL", role: "SSA", note: "Introduceret i september, 3 vagter her · 9 min. væk", round: 2, state: "venter" },
  { id: "et", name: "Emil Thorsen", initials: "ET", role: "SSA", note: "Kender Egelunden, Syd · Ledig hele ugen", round: 2, state: "venter" },
  { id: "fd", name: "Freja Dahl", initials: "FD", role: "SSA", note: "Introduceret i august, 2 vagter her", round: 2, state: "venter" },
  { id: "om", name: "Oskar Møller", initials: "OM", role: "SSA", note: "Introduceret i juni, 4 vagter her · 28 min. væk", round: 2, state: "venter" },
  { id: "cw", name: "Clara Winther", initials: "CW", role: "SSA", note: "Introduceret i november, 1 vagt her", round: 2, state: "venter" },
];

function simpleCandidates(prefix: string, people: [string, string, string, string][]): Candidate[] {
  return people.map(([name, initials, role, note], index) => ({
    id: `${prefix}-${index}`,
    name,
    initials,
    role,
    note,
    round: 1,
    state: "sendt",
    at: "18:30",
  }));
}

export function initialState(): ProtoState {
  return {
    now: SCENARIO_START,
    needs: needs.map((need) => ({ ...need })),
    candidates: {
      [NIGHT_NEED_ID]: nightCandidates.map((c) => ({ ...c })),
      n2: simpleCandidates("n2", [
        ["Mikkel Bro", "MB", "Pædagog", "Fast afløser i huset · 31 vagter her"],
        ["Nanna Juul", "NJ", "Pædagog", "Kender stedet fra 8 vagter"],
      ]),
      n3: simpleCandidates("n3", [
        ["Jonas Pedersen", "JP", "SSA", "Kender stedet fra 5 vagter"],
        ["Freja Dahl", "FD", "SSA", "Introduceret i august · 14 min. væk"],
        ["Oskar Møller", "OM", "SSA", "Ledig hele onsdagen"],
      ]),
      n4: simpleCandidates("n4", [
        ["Nanna Juul", "NJ", "Pædagog", "Kender stedet fra 12 vagter"],
        ["Viktor Lind", "VL", "Pædagog", "Introduceret i oktober · 3 vagter her"],
        ["Mikkel Bro", "MB", "Pædagog", "Ønsker flere dagvagter"],
      ]),
      n5: simpleCandidates("n5", [
        ["Alma Krag", "AK2", "Pæd. assistent", "Fast i husets aftenteam"],
        ["Viktor Lind", "VL", "Pæd. assistent", "Kender stedet fra 7 vagter"],
        ["Ella Bruun", "EB", "Pæd. assistent", "Introduceret i september"],
      ]),
    },
    excluded: {
      [NIGHT_NEED_ID]: [
        { name: "Peter Holm", reason: "mangler 2 timers hvile før vagtstart" },
        { name: "Lise Bang", reason: "kursus i medicinhåndtering udløb 12. nov." },
        { name: "Noah Friis", reason: "er ikke introduceret til stedet" },
        { name: "Ida Krogh", reason: "har en vagt på Kastaniehuset til 23:30" },
      ],
    },
    events: {
      [NIGHT_NEED_ID]: [
        { at: "18:42", text: "Bestilt i appen", sub: "Afdelingsleder, Egelunden Nord" },
        { at: "18:42", text: "Tilbud sendt til 3", sub: "Startet automatisk efter aftalen" },
        { at: "18:44", text: "Anna Kjær har set tilbuddet" },
        { at: "18:47", text: "Maja Sørensen sagde nej tak" },
        { at: "18:47", text: "Sms sendt til Jonas Pedersen", sub: "Notifikationen blev ikke åbnet" },
      ],
      n2: [
        { at: "16:10", text: "Bestilt på mail", sub: "Roberta oprettede bestillingen, disponent godkendte" },
        { at: "18:30", text: "Tilbud sendt til husets faste team" },
      ],
      n3: [
        { at: "14:25", text: "Bestilt på telefon" },
        { at: "15:02", text: "1 af 2 pladser besat" },
        { at: "18:30", text: "Tilbud sendt til 3" },
      ],
      n4: [
        { at: "11:02", text: "Bestilt i appen" },
        { at: "18:30", text: "Tilbud sendt til 3" },
      ],
      n5: [
        { at: "09:40", text: "Bestilt i appen" },
        { at: "18:30", text: "Tilbud sendt til 3" },
      ],
    },
    thread: [{ from: "partner", at: "18:43", text: "Gerne en, der kender huset." }],
    draft: "Vi har spurgt tre medarbejdere, som alle kender Egelunden. I får besked, så snart en af dem har sagt ja.",
    vikar: { offer: "open", shiftDone: false, hoursConfirmed: false, handover: null },
    timesheets: [
      { id: "t1", day: "Man. 23. nov.", time: "15:00–23:00", worker: "Anna K.", hours: 8, status: "afventer" },
      { id: "t2", day: "Tir. 24. nov.", time: "23:00–07:00", worker: "Anna K.", hours: 8, status: "afventer" },
      { id: "t3", day: "Ons. 25. nov.", time: "07:00–15:00", worker: "Jonas P.", hours: 8, status: "afventer" },
      {
        id: "t4",
        day: "Tor. 26. nov.",
        time: "15:00–23:30",
        worker: "Sara L.",
        hours: 8.5,
        deviation: "30 min. længere end planlagt. Sara skriver: »Overleveringen trak ud.«",
        status: "afventer",
      },
      { id: "t5", day: "Lør. 28. nov.", time: "07:00–15:00", worker: "Jonas P.", hours: 8, status: "afventer" },
      { id: "t6", day: "Søn. 29. nov.", time: "23:00–07:00", worker: "Anna K.", hours: 8, status: "afventer" },
    ],
    totalShiftsToday: 148,
  };
}

/** Skabeloner i partnerens app: »Som sidst«. */
export const ORDER_TEMPLATES = [
  {
    id: "dag",
    label: "Dag, pædagog",
    when: "I morgen, onsdag 07:00–15:00",
    who: "1 pædagog",
    start: h(31),
    end: h(39),
    kind: "dag" as const,
    profession: "Pædagog",
    professionLong: "Pædagog",
    price: 2760,
    pay: 1640,
    group: "I morgen" as const,
  },
  {
    id: "aften",
    label: "Aften, pæd. assistent",
    when: "I morgen, onsdag 15:00–23:00",
    who: "1 pædagogisk assistent",
    start: h(39),
    end: h(47),
    kind: "aften" as const,
    profession: "Pæd. assistent",
    professionLong: "Pædagogisk assistent",
    price: 2640,
    pay: 1640,
    group: "I morgen" as const,
  },
];

export const NEW_ORDER_CANDIDATES: [string, string, string][] = [
  ["Nanna Juul", "NJ", "Kender huset fra 12 vagter"],
  ["Viktor Lind", "VL", "Kender huset fra 7 vagter"],
  ["Mikkel Bro", "MB", "Introduceret i oktober, 4 vagter her"],
];

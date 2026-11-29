export type ShiftKind = "nat" | "sovende" | "dag" | "aften";

export type OfferState = "venter" | "sendt" | "set" | "nej" | "ja" | "trukket";

export type Candidate = {
  id: string;
  name: string;
  initials: string;
  role: string;
  note: string;
  round: 1 | 2;
  state: OfferState;
  /** Klokkeslæt for seneste ændring, fx "18:44". */
  at?: string;
  /** Supplerende oplysning om kanalen, fx »Sms sendt 18:47«. */
  channel?: string;
  factors?: { label: string; value: string; score: number }[];
};

export type Need = {
  id: string;
  /** Kort navn til lister, fx »Egelunden, Nord«. */
  place: string;
  /** Fuldt navn til overskrifter. */
  fullPlace: string;
  /** Område til driftscenteret, hvor arbejdsstedets navn ikke vises. */
  area: string;
  group: "I nat" | "I morgen";
  start: number;
  end: number;
  kind: ShiftKind;
  profession: string;
  professionLong: string;
  seats?: string;
  /** Risiko i procent for, at vagten ikke besættes i tide. */
  risk: number;
  urgent?: boolean;
  orderedAt: string;
  orderedVia: string;
  price: number;
  pay: number;
  eligible: string;
  requires: string[];
  status: "open" | "filled";
  filledBy?: string;
  filledAt?: string;
  /** Sat, når bestillingen kommer fra partnerens app i prototypen. */
  fromPartnerApp?: boolean;
};

export type TimelineEvent = { at: string; text: string; sub?: string };

export type Message = { from: "partner" | "tilkaldt"; at: string; text: string };

export type TimesheetRow = {
  id: string;
  day: string;
  time: string;
  worker: string;
  hours: number;
  deviation?: string;
  status: "afventer" | "godkendt";
};

export type ProtoState = {
  /** Scenariets klokkeslæt i minutter fra midnat. */
  now: number;
  needs: Need[];
  candidates: Record<string, Candidate[]>;
  excluded: Record<string, { name: string; reason: string }[]>;
  events: Record<string, TimelineEvent[]>;
  thread: Message[];
  draft: string | null;
  vikar: { offer: "open" | "accepted" | "declined"; shiftDone: boolean; hoursConfirmed: boolean; handover: string | null };
  timesheets: TimesheetRow[];
  totalShiftsToday: number;
};

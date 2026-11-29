export type ShiftKind = "nat" | "sovende" | "dag" | "aften";

export type OfferState = "venter" | "sendt" | "set" | "nej" | "ja" | "trukket" | "interesseret" | "syg";

/** Akutlistens tre tidsrum på et døgn. */
export type AkutSlot = "dag" | "aften" | "nat";

/** Vikarens oplyste tilgængelighed på en dag. Ingen værdi betyder »ikke angivet«. */
export type Availability = "ledig" | "optaget";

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
  /** Minutter fra midnat på scenariets første dag. */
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
  /** »kaskade«: tilbud sendes i runder. »pulje«: vagten er synlig for kvalificerede, som kan vise interesse. */
  strategy: "kaskade" | "pulje";
  /** Andre vikarer på akutlisten til vagtens tidsrum (opdigtet grundtal). */
  akutOthers: number;
  status: "open" | "filled";
  filledBy?: string;
  filledAt?: string;
  /** Vagten var besat, før scenariet begyndte. */
  prefilled?: boolean;
  /** Vagten har været besat, men er frigivet igen. */
  reopened?: boolean;
  /** Bestillingen kommer fra partnerens app i prototypen. */
  fromPartnerApp?: boolean;
};

export type TimelineEvent = { at: string; text: string; sub?: string };

export type Message = { from: "partner" | "tilkaldt"; at: string; text: string };

/** Besked mellem vikaren og Tilkaldts kontor. `read` gælder modtageren. */
export type ChatMessage = { from: "vikar" | "tilkaldt"; at: string; text: string; read: boolean };

export type VikarNotification = {
  id: string;
  at: string;
  title: string;
  body: string;
  read: boolean;
  /** Hvor i appen notifikationen fører hen. */
  target?: "tilbud" | "mine" | "timer" | "beskeder" | "indstillinger" | "ledige";
};

export type TimesheetRow = {
  id: string;
  day: string;
  time: string;
  worker: string;
  hours: number;
  deviation?: string;
  status: "afventer" | "godkendt";
};

export type VikarSettings = { push: boolean; sms: boolean; quiet: boolean; calendar: boolean };

export type VikarState = {
  loggedIn: boolean;
  /** Det direkte tilbud på nattevagten. */
  offer: "open" | "accepted" | "declined";
  /** Vagter, vikaren har vist interesse for. */
  interests: string[];
  /** Vagter, vikaren har meldt sig syg fra. */
  sick: string[];
  /** Akutlisten: nøglen er »dag-tidsrum«, fx »0-nat«. */
  akut: Record<string, boolean>;
  availability: Record<number, Availability>;
  notifications: VikarNotification[];
  chat: ChatMessage[];
  settings: VikarSettings;
  shiftDone: boolean;
  hoursConfirmed: boolean;
  handover: string | null;
};

export type ProtoState = {
  /** Scenariets klokkeslæt i minutter fra midnat. */
  now: number;
  needs: Need[];
  candidates: Record<string, Candidate[]>;
  excluded: Record<string, { name: string; reason: string }[]>;
  events: Record<string, TimelineEvent[]>;
  /** Beskeder mellem Tilkaldt og partneren om nattevagten. */
  thread: Message[];
  draft: string | null;
  vikar: VikarState;
  timesheets: TimesheetRow[];
  totalShiftsToday: number;
};

import { useEffect, useMemo, useState, type FormEvent } from "react";
import { ArrowUp, ChevronDown, CircleCheck, Phone, SlidersHorizontal } from "lucide-react";
import { AppShell } from "@/components/AppShell";
import { Assistant } from "@/components/Assistant";
import { DayBand } from "@/components/DayBand";
import { Risk } from "@/components/Risk";
import { ShiftChip, kindLabel } from "@/components/ShiftChip";
import { toast } from "@/components/Toast";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, GroupLabel } from "@/components/ui/card";
import { Chip, Kbd, Tag } from "@/components/ui/chip";
import { MINUTES_PER_DAY, clock, dayOf, kr, span, untilLong, weekday, whenLabel } from "@/lib/time";
import { cn } from "@/lib/utils";
import { ME, NIGHT_NEED_ID, SCENARIO_START, TODAY_LABEL } from "@/prototype/data";
import { akutCount, blockReason, isIntroduced, onAkutFor, unreadChat } from "@/prototype/logic";
import { actions, useProto } from "@/prototype/store";
import type { Candidate, Need, ProtoState } from "@/prototype/types";

const PHONE_HINT = "I det rigtige system ringer Telavox op herfra.";

function offersOut(candidates: Candidate[]): number {
  return candidates.filter((c) => c.state === "sendt" || c.state === "set").length;
}

function CandidateStatus({ candidate }: { candidate: Candidate }) {
  switch (candidate.state) {
    case "set":
      return <span className="font-semibold text-success">Har set tilbuddet {candidate.at}</span>;
    case "ja":
      return <span className="font-semibold text-success">Har vagten siden {candidate.at}</span>;
    case "interesseret":
      return <span className="font-semibold text-primary">Viste interesse {candidate.at}</span>;
    case "syg":
      return <span className="font-semibold text-destructive">Meldt syg {candidate.at}</span>;
    case "nej":
      return <span className="text-muted-foreground">Sagde nej tak {candidate.at}</span>;
    case "trukket":
      return <span className="text-muted-foreground">Tilbud trukket tilbage</span>;
    case "venter":
      return <span className="text-muted-foreground">Venter</span>;
    default:
      return <span className="text-muted-foreground">{candidate.channel ? `Ikke set · ${candidate.channel}` : `Tilbud sendt ${candidate.at}`}</span>;
  }
}

/** Det, vikaren selv har oplyst i sin app, vises hos disponenten: akutliste, tilgængelighed og regler. */
function OwnSignals({ state, need }: { state: ProtoState; need: Need }) {
  const availability = state.vikar.availability[dayOf(need.start)];
  const blocked = need.status === "open" ? blockReason(state, need) : null;
  return (
    <span className="mt-1 flex flex-wrap gap-1.5">
      {onAkutFor(state, need) ? <span className="rounded-full bg-secondary px-2 py-0.5 text-[11.5px] font-semibold">På akutlisten</span> : null}
      {availability === "ledig" ? <span className="rounded-full bg-success-tint px-2 py-0.5 text-[11.5px] font-semibold text-[#1c6b4a]">Har meldt sig ledig</span> : null}
      {availability === "optaget" ? <span className="rounded-full bg-destructive-tint px-2 py-0.5 text-[11.5px] font-semibold text-destructive">Har meldt sig optaget</span> : null}
      {blocked ? <span className="rounded-full bg-destructive-tint px-2 py-0.5 text-[11.5px] font-semibold text-destructive">Kan ikke tildeles: hviletid eller overlap</span> : null}
    </span>
  );
}

function CandidateRow({ state, need, candidate, open, onToggle }: { state: ProtoState; need: Need; candidate: Candidate; open: boolean; onToggle: () => void }) {
  const live = need.status === "open";
  const dimmed = candidate.state === "nej" || candidate.state === "trukket" || candidate.state === "syg";
  const isMe = candidate.id === ME.id;
  const note = candidate.note || (isIntroduced(need) ? "Kender stedet" : "Er ikke introduceret til stedet endnu");
  const cannotAssign = isMe && Boolean(blockReason(state, need));
  return (
    <div className={cn("border-t border-line px-5 py-[11px]", dimmed && "opacity-60")}>
      <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
        <Chip>{candidate.initials.slice(0, 2)}</Chip>
        <div className="min-w-[12rem] flex-1">
          <div className="font-semibold">{candidate.name}</div>
          <div className="text-[12.5px] text-muted-foreground">
            {candidate.role} · {note}
          </div>
          {isMe && !dimmed ? <OwnSignals state={state} need={need} /> : null}
        </div>
        <div className="flex items-center gap-3 text-[12.5px]">
          <CandidateStatus candidate={candidate} />
          {live && (candidate.state === "sendt" || candidate.state === "set") ? (
            <Button variant="pill" size="sm" onClick={() => toast(PHONE_HINT)}>
              <Phone aria-hidden="true" className="size-3.5" />
              Ring
            </Button>
          ) : null}
          {live && candidate.state === "venter" ? (
            <Button variant="pill" size="sm" onClick={() => actions.offerDirect(need.id, candidate.id)}>
              Tilbyd nu
            </Button>
          ) : null}
          {live && candidate.state === "interesseret" ? (
            <Button
              size="sm"
              disabled={cannotAssign}
              onClick={() => {
                if (!actions.assignInterested(need.id, candidate.id)) toast("Vagten kan ikke tildeles: reglerne for hviletid er ikke overholdt.");
              }}
            >
              Tildel vagten
            </Button>
          ) : null}
          {candidate.factors ? (
            <button type="button" onClick={onToggle} aria-expanded={open} aria-label={`Vis begrundelse for ${candidate.name}`} className="rounded-full p-1 text-faint hover:bg-accent">
              <ChevronDown aria-hidden="true" className={cn("size-4 transition-transform", open && "rotate-180")} />
            </button>
          ) : null}
        </div>
      </div>
      {open && candidate.factors ? (
        <div className="mb-1 mt-3 grid grid-cols-2 overflow-hidden rounded-2xl border border-line sm:ml-11 sm:grid-cols-5">
          {candidate.factors.map((factor) => (
            <div key={factor.label} className="border-l border-line px-3 py-2.5 first:border-l-0">
              <div className="text-xs text-muted-foreground">{factor.label}</div>
              <div className="font-semibold">{factor.value}</div>
              <div className="mt-[7px] flex gap-[3px]" aria-hidden="true">
                {[1, 2, 3, 4, 5].map((step) => (
                  <span key={step} className={cn("h-1 flex-1 rounded-full", step <= factor.score ? "bg-primary" : "bg-line")} />
                ))}
              </div>
            </div>
          ))}
        </div>
      ) : null}
    </div>
  );
}

/** Samtalen med vikaren, som den ser ud hos kontoret. */
function VikarChat({ state }: { state: ProtoState }) {
  const [text, setText] = useState("");
  const unread = unreadChat(state, "tilkaldt");
  function send(event: FormEvent) {
    event.preventDefault();
    if (!text.trim()) return;
    actions.sendChat("tilkaldt", text);
    setText("");
  }
  return (
    <Card>
      <CardHeader title="Beskeder fra vikarer" hint={unread > 0 ? <span className="font-semibold text-destructive">{unread === 1 ? "1 ulæst" : `${unread} ulæste`}</span> : "Alt er læst"} />
      <div className="grid gap-2 px-5 pb-3">
        <div className="text-[12.5px] font-semibold">{ME.name}</div>
        {state.vikar.chat.slice(-3).map((message, index) => (
          <div key={index} className={cn("rounded-2xl px-3.5 py-2 text-[13px]", message.from === "vikar" ? "bg-accent" : "ml-8 bg-secondary", message.from === "vikar" && !message.read && "shadow-[inset_3px_0_0_hsl(var(--primary))]")}>
            <div className="mb-0.5 text-xs text-muted-foreground">
              {message.from === "vikar" ? ME.first : "Tilkaldt"} · {message.at}
            </div>
            {message.text}
          </div>
        ))}
      </div>
      <form onSubmit={send} className="mx-5 mb-5 flex items-center gap-2 rounded-full border border-border py-1 pl-3.5 pr-1">
        <input id="svar-vikar" aria-label={`Svar ${ME.first}`} value={text} onChange={(event) => setText(event.target.value)} placeholder={`Svar ${ME.first} …`} className="min-w-0 flex-1 bg-transparent text-[13px] outline-none placeholder:text-muted-foreground" />
        <button type="submit" aria-label="Send svar" className="grid size-8 place-items-center rounded-full bg-primary text-white">
          <ArrowUp aria-hidden="true" className="size-4" />
        </button>
      </form>
    </Card>
  );
}

export default function Bemanding() {
  const state = useProto();
  const today = dayOf(state.now);
  const openNeeds = useMemo(() => state.needs.filter((n) => n.status === "open"), [state.needs]);
  const filledNeeds = state.needs.filter((n) => n.status === "filled" && !n.prefilled);
  const byRisk = (a: Need, b: Need) => b.risk - a.risk;
  const tonight = openNeeds.filter((n) => dayOf(n.start) === today).sort(byRisk);
  const tomorrow = openNeeds.filter((n) => dayOf(n.start) === today + 1).sort(byRisk);
  const later = openNeeds.filter((n) => dayOf(n.start) > today + 1).sort((a, b) => a.start - b.start);
  const ordered = [...tonight, ...tomorrow, ...later, ...filledNeeds];
  const orderKey = ordered.map((n) => n.id).join();

  const [selectedId, setSelectedId] = useState(NIGHT_NEED_ID);
  const need = state.needs.find((n) => n.id === selectedId) ?? ordered[0];
  const candidates = state.candidates[need.id] ?? [];
  const [expanded, setExpanded] = useState<string | null>(candidates.find((c) => c.factors)?.id ?? null);
  const [showNextRound, setShowNextRound] = useState(false);
  const [editing, setEditing] = useState(false);
  const [draftText, setDraftText] = useState(state.draft ?? "");

  useEffect(() => {
    if (state.draft) setDraftText(state.draft);
  }, [state.draft]);

  useEffect(() => {
    setExpanded((state.candidates[need.id] ?? []).find((c) => c.factors)?.id ?? null);
    setShowNextRound(false);
    // Kun når et andet behov vælges.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [need.id]);

  const waiting = candidates.filter((c) => c.state === "venter");
  const out = offersOut(candidates);
  const isOpen = need.status === "open";
  const canExpand = isOpen && waiting.length > 0;

  // Samme genveje som i CRM'et: J og K flytter, E udfører.
  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      const target = event.target as HTMLElement;
      if (target.closest("input, textarea") || event.metaKey || event.ctrlKey || event.altKey) return;
      const ids = orderKey.split(",");
      const index = ids.indexOf(need.id);
      if (event.key === "j" && index < ids.length - 1) setSelectedId(ids[index + 1]);
      if (event.key === "k" && index > 0) setSelectedId(ids[index - 1]);
      if (event.key === "e" && canExpand) actions.expandRound(need.id);
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [orderKey, need.id, canExpand]);

  // Overskriften gælder det næste døgn. Vagter senere på ugen ligger i åben pulje.
  const soon = openNeeds.filter((n) => n.start < state.now + MINUTES_PER_DAY);
  const highRisk = soon.filter((n) => n.risk >= 60).length;
  const totalOut = soon.reduce((sum, n) => sum + offersOut(state.candidates[n.id] ?? []), 0);
  const headline = soon.length === 0 ? "Alle vagter det næste døgn er besat" : soon.length === 1 ? "1 vagt mangler en medarbejder" : `${soon.length} vagter mangler en medarbejder`;
  const riskLine = highRisk === 0 ? "Ingen har høj risiko lige nu." : highRisk === 1 ? "Én har høj risiko for ikke at blive besat i tide." : `${highRisk} har høj risiko for ikke at blive besat i tide.`;

  const bandFrom = need.end > 12 * 60 + MINUTES_PER_DAY ? Math.ceil((need.end - MINUTES_PER_DAY) / 180) * 180 : 12 * 60;
  const margin = Math.round(((need.price - need.pay) / need.price) * 100);
  const filledPercent = Math.round(((state.totalShiftsToday - soon.length) / state.totalShiftsToday) * 100);
  const interested = candidates.filter((c) => c.state === "interesseret");
  const round1 = candidates.filter((c) => c.round === 1 && c.state !== "interesseret");
  const round2 = candidates.filter((c) => c.round === 2 && c.state !== "interesseret");
  const round2Untouched = round2.length > 0 && round2.every((c) => c.state === "venter");
  const seen = candidates.find((c) => c.state === "set");
  const events = state.events[need.id] ?? [];
  const excluded = state.excluded[need.id] ?? [];
  const pool = need.strategy === "pulje";
  const onList = akutCount(state, need);
  const when = whenLabel(need.start, state.now);

  function queue(label: string, items: Need[], withDay = false) {
    if (items.length === 0) return null;
    return (
      <>
        <GroupLabel count={items.length}>{label}</GroupLabel>
        {items.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setSelectedId(item.id)}
            aria-current={item.id === need.id ? "true" : undefined}
            className={cn(
              "flex w-full items-center gap-3 border-t border-line px-5 py-[11px] text-left first:border-t-0 hover:bg-accent",
              item.id === need.id && "bg-accent shadow-[inset_3px_0_0_hsl(var(--primary))]",
            )}
          >
            <ShiftChip kind={item.kind} />
            <span className="min-w-0 flex-1">
              <span className="block font-semibold">{item.place}</span>
              <span className="block text-[12.5px] text-muted-foreground">
                {withDay ? `${weekday(dayOf(item.start), true)}. ` : ""}
                {span(item.start, item.end)} · {kindLabel(item.kind)} · {item.profession}
                {item.seats ? ` · ${item.seats}` : ""}
              </span>
            </span>
            {item.status === "open" ? <Risk value={item.risk} /> : <span className="text-[12.5px] font-semibold text-success">Besat</span>}
          </button>
        ))}
      </>
    );
  }

  return (
    <AppShell>
      <div className="flex flex-wrap items-end justify-between gap-4 pb-5 pt-[50px]">
        <div>
          <div className="text-[13px] text-[#5b5d63]">
            {TODAY_LABEL}, kl. {clock(state.now)}
          </div>
          <h1 className="mb-3 mt-0.5 font-display text-[clamp(30px,5vw,42px)] font-semibold leading-[1.12] tracking-[-0.035em]">{headline}</h1>
          <p className="text-[17px] text-lead">
            {riskLine} {totalOut > 0 ? `Tilbud er ude hos ${totalOut} vikarer.` : ""} {later.length > 0 ? `${later.length} vagter senere på ugen ligger i åben pulje.` : ""}
          </p>
        </div>
        <button type="button" onClick={() => toast("Ikke en del af prototypen endnu.")} className="flex items-center gap-2 px-3 pb-1 text-[12.5px] font-semibold text-muted-foreground">
          <SlidersHorizontal aria-hidden="true" className="size-3.5" />
          Tilpas
        </button>
      </div>

      <div className="grid items-start gap-5 lg:grid-cols-[392px_minmax(0,1fr)]">
        <div className="grid gap-5">
          <Card>
            <CardHeader title="Åbne behov" hint="Højeste risiko først" />
            {queue("I nat", tonight)}
            {queue("I morgen", tomorrow)}
            {queue("Senere på ugen", later, true)}
            {queue("Besat for nylig", filledNeeds)}
            <div className="flex justify-between border-t border-line px-5 pb-4 pt-3.5 font-semibold">
              De kommende uger <span className="font-normal text-muted-foreground">33</span>
            </div>
          </Card>

          <VikarChat state={state} />

          <Card>
            <CardHeader title="Nøgletal" hint={<span className="text-[12.5px] font-bold text-foreground">Åbn rapport</span>} />
            <dl className="px-5 pb-5">
              {[
                ["Vagter i dag", String(state.totalShiftsToday)],
                ["Bemandet", `${filledPercent} %`],
                ["Tid fra bestilling til besat vagt", "12 min"],
                ["Besat med en vikar, der kender stedet", "71 %"],
              ].map(([label, value]) => (
                <div key={label} className="flex justify-between border-t border-line py-2.5 first:border-t-0">
                  <dt className="text-muted-foreground">{label}</dt>
                  <dd className="font-bold">{value}</dd>
                </div>
              ))}
              <p className="mt-2.5 text-xs text-muted-foreground">Tiden er medianen for dagens akutte bestillinger.</p>
            </dl>
          </Card>
        </div>

        <div className="grid gap-5">
          <Card>
            <CardHeader title={need.fullPlace} hint={<span className="max-md:hidden">Tastatur: J og K flytter · E udfører</span>} />
            <p className="px-5 pb-4 text-lead">
              {when} {span(need.start, need.end)} · {kindLabel(need.kind, true)} · {need.professionLong}
              {need.urgent ? (
                <>
                  {" · "}
                  <span className="font-semibold text-destructive">Akut</span>
                </>
              ) : null}
              {need.reopened && isOpen ? (
                <>
                  {" · "}
                  <span className="font-semibold text-destructive">Frigivet igen</span>
                </>
              ) : null}
              {" · "}Bestilt {need.orderedAt} {need.orderedVia}
            </p>

            {isOpen ? null : (
              <div className="mx-5 mb-4 flex items-center gap-3 rounded-2xl bg-success-tint px-4 py-3 text-[#1c6b4a]">
                <CircleCheck aria-hidden="true" className="size-5 flex-none" />
                <div>
                  <div className="font-semibold">{need.filledBy} har taget vagten</div>
                  <div className="text-[12.5px]">Siden {need.filledAt} · Stedet har fået besked · Briefing er sendt</div>
                </div>
              </div>
            )}

            <div className="px-5">
              <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                <b className="text-[15px] font-semibold">Starter om {untilLong(state.now, need.start)}</b>
                {isOpen ? <Risk value={need.risk} label="Risiko for ubesat vagt" wide /> : null}
              </div>
              <DayBand from={bandFrom} start={need.start} end={need.end} now={state.now} ticks={8} />
            </div>

            <div className="px-5 pt-[18px]">
              <dl className="grid grid-cols-2 overflow-hidden rounded-2xl border border-line sm:grid-cols-4">
                {[
                  [kr(need.price), "Pris til partneren"],
                  [kr(need.pay), "Løn til vikaren"],
                  [`${margin} %`, "Dækningsbidrag"],
                  [need.eligible, "Egnede er ledige"],
                ].map(([value, label]) => (
                  <div key={label} className="border-l border-line px-4 pb-3 pt-[13px] first:border-l-0 max-sm:[&:nth-child(3)]:border-l-0 max-sm:[&:nth-child(n+3)]:border-t">
                    <dd className="text-lg font-semibold">{value}</dd>
                    <dt className="text-muted-foreground">{label}</dt>
                  </div>
                ))}
              </dl>
            </div>
            <div className="flex flex-wrap items-center gap-1.5 px-5 pb-5 pt-4">
              <span className="mr-1 text-[12.5px] text-muted-foreground">Stedet kræver</span>
              {need.requires.map((requirement) => (
                <Tag key={requirement}>{requirement}</Tag>
              ))}
              <span className="ml-auto rounded-full bg-secondary px-2.5 py-1 text-[12.5px] font-semibold">{onList === 0 ? "Ingen på akutlisten" : `${onList} på akutlisten`}</span>
            </div>
          </Card>

          <Card>
            <CardHeader
              title={!isOpen ? "Vagten er besat" : pool ? "Vagten ligger i åben pulje" : out > 0 ? `Tilbuddet er ude hos ${out}` : "Ingen tilbud er ude"}
              hint={!isOpen ? undefined : pool ? "Synlig for kvalificerede vikarer i appen" : canExpand ? `Runde 1 · Udvides automatisk kl. ${clock(Math.max(SCENARIO_START, state.now) + 3)}` : undefined}
            />

            {interested.length > 0 ? (
              <>
                <GroupLabel count={interested.length}>Har vist interesse</GroupLabel>
                {interested.map((candidate) => (
                  <CandidateRow key={candidate.id} state={state} need={need} candidate={candidate} open={false} onToggle={() => undefined} />
                ))}
              </>
            ) : null}

            {round1.length > 0 ? (
              <>
                <GroupLabel count={round1.length}>{pool ? "Øvrige" : "Første runde"}</GroupLabel>
                {round1.map((candidate) => (
                  <CandidateRow key={candidate.id} state={state} need={need} candidate={candidate} open={expanded === candidate.id} onToggle={() => setExpanded(expanded === candidate.id ? null : candidate.id)} />
                ))}
              </>
            ) : null}

            {round2.length > 0 ? (
              <>
                <GroupLabel count={round2.length}>Næste runde</GroupLabel>
                {round2Untouched && !showNextRound ? (
                  <div className="flex items-center gap-3 border-t border-line px-5 py-[11px]">
                    <Chip>{round2[0].initials}</Chip>
                    <div className="flex-1">
                      <div className="font-semibold">
                        {round2[0].name} og {round2.length - 1} andre
                      </div>
                      <div className="text-[12.5px] text-muted-foreground">Får tilbuddet automatisk, hvis ingen har sagt ja</div>
                    </div>
                    <Button variant="pill" size="sm" onClick={() => setShowNextRound(true)}>
                      Se alle
                    </Button>
                  </div>
                ) : (
                  round2.map((candidate) => <CandidateRow key={candidate.id} state={state} need={need} candidate={candidate} open={false} onToggle={() => undefined} />)
                )}
              </>
            ) : null}

            {candidates.length === 0 ? <p className="border-t border-line px-5 py-4 text-[13.5px] text-muted-foreground">Ingen har vist interesse endnu. Vagten kan ses af 12 kvalificerede vikarer i appen.</p> : null}

            {excluded.length > 0 ? (
              <>
                <GroupLabel count={excluded.length}>Kan ikke tage vagten</GroupLabel>
                <ul className="grid gap-x-6 gap-y-1.5 px-5 pb-4 pt-1.5 text-[13px] text-muted-foreground sm:grid-cols-2">
                  {excluded.map((person) => (
                    <li key={person.name}>
                      <b className="font-semibold text-foreground">{person.name}</b> {person.reason}
                    </li>
                  ))}
                </ul>
              </>
            ) : null}

            <div className="flex flex-wrap items-center gap-2.5 border-t border-line px-5 pb-[18px] pt-3.5">
              <p className="mr-auto text-[13px] text-muted-foreground">
                {!isOpen ? (
                  <>
                    <b className="font-semibold text-foreground">Der er ikke mere at gøre her.</b> Øvrige tilbud er trukket tilbage.
                  </>
                ) : pool ? (
                  <>
                    <b className="font-semibold text-foreground">{interested.length === 0 ? "Afventer interesse." : "Vælg blandt de interesserede."}</b> Du kan også sende vagten ud som tilbud.
                  </>
                ) : (
                  <>
                    <b className="font-semibold text-foreground">Ingen har sagt ja endnu.</b>
                    {seen ? ` ${seen.name.split(" ")[0]} har set tilbuddet.` : ""}
                  </>
                )}
              </p>
              {isOpen && pool ? (
                <Button variant="pill" onClick={() => toast("I det rigtige system sendes vagten nu som tilbud til de bedst egnede.")}>
                  Send som tilbud
                </Button>
              ) : null}
              {isOpen && !pool && seen ? (
                <Button variant="pill" onClick={() => toast(PHONE_HINT)}>
                  Ring til {seen.name.split(" ")[0]}
                </Button>
              ) : null}
              {isOpen && !pool ? (
                <Button disabled={!canExpand} onClick={() => actions.expandRound(need.id)}>
                  Udvid til næste runde nu <Kbd className="bg-white/20 text-white">E</Kbd>
                </Button>
              ) : null}
            </div>
          </Card>

          <div className="grid items-start gap-5 md:grid-cols-2">
            <Card>
              <CardHeader title="Forløb" />
              <ol>
                {events.map((event, index) => (
                  <li key={index} className="grid grid-cols-[46px_1fr] gap-2.5 border-t border-line px-5 py-2.5 text-[13.5px]">
                    <time className="tabular-nums text-muted-foreground">{event.at}</time>
                    <div>
                      {event.text}
                      {event.sub ? <div className="text-[12.5px] text-muted-foreground">{event.sub}</div> : null}
                    </div>
                  </li>
                ))}
              </ol>
            </Card>

            <Card>
              <CardHeader title={`Beskeder med ${need.place.split(",")[0]}`} />
              {need.id === NIGHT_NEED_ID ? (
                <div className="grid gap-3 px-5 pb-5">
                  {state.thread.map((message, index) => (
                    <div key={index} className={cn("rounded-2xl px-3.5 py-2.5 text-[13.5px]", message.from === "partner" ? "bg-accent" : "ml-8 bg-secondary")}>
                      <div className="mb-0.5 text-xs text-muted-foreground">
                        {message.from === "partner" ? "Egelunden Nord" : "Tilkaldt"} · {message.at}
                      </div>
                      {message.text}
                    </div>
                  ))}
                  {state.draft ? (
                    <div className="grid grid-cols-[30px_1fr] gap-3 rounded-2xl border border-line px-3.5 py-3 text-[13.5px]">
                      <Assistant />
                      <div>
                        <div className="mb-[3px] text-xs font-semibold text-muted-foreground">Udkast fra Roberta</div>
                        {editing ? (
                          <textarea id="draft" aria-label="Ret udkastet" value={draftText} onChange={(event) => setDraftText(event.target.value)} rows={4} className="w-full resize-none rounded-xl border border-border p-2 outline-none focus:border-primary" />
                        ) : (
                          draftText
                        )}
                        <div className="mt-2.5 flex gap-2">
                          <Button
                            size="sm"
                            onClick={() => {
                              actions.sendDraft(draftText);
                              setEditing(false);
                            }}
                          >
                            Send
                          </Button>
                          <Button variant="pill" size="sm" onClick={() => setEditing(!editing)}>
                            {editing ? "Færdig" : "Ret"}
                          </Button>
                        </div>
                      </div>
                    </div>
                  ) : null}
                </div>
              ) : (
                <p className="px-5 pb-5 text-[13.5px] text-muted-foreground">Der er ikke skrevet med stedet om denne vagt endnu.</p>
              )}
            </Card>
          </div>
        </div>
      </div>
    </AppShell>
  );
}

import { useEffect, useMemo, useState } from "react";
import { ChevronDown, CircleCheck, Phone, SlidersHorizontal } from "lucide-react";
import { AppShell } from "@/components/AppShell";
import { Assistant } from "@/components/Assistant";
import { DayBand } from "@/components/DayBand";
import { Risk } from "@/components/Risk";
import { ShiftChip, kindLabel } from "@/components/ShiftChip";
import { toast } from "@/components/Toast";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, GroupLabel } from "@/components/ui/card";
import { Chip, Kbd, Tag } from "@/components/ui/chip";
import { clock, kr, span, untilLong } from "@/lib/time";
import { cn } from "@/lib/utils";
import { NIGHT_NEED_ID, SCENARIO_START, TODAY_LABEL } from "@/prototype/data";
import { actions, useProto } from "@/prototype/store";
import type { Candidate, Need } from "@/prototype/types";

const PHONE_HINT = "I det rigtige system ringer Telavox op herfra.";

function offersOut(candidates: Candidate[]): number {
  return candidates.filter((c) => c.state === "sendt" || c.state === "set").length;
}

function CandidateStatus({ candidate }: { candidate: Candidate }) {
  switch (candidate.state) {
    case "set":
      return <span className="font-semibold text-success">Har set tilbuddet {candidate.at}</span>;
    case "ja":
      return <span className="font-semibold text-success">Sagde ja {candidate.at}</span>;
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

function CandidateRow({ need, candidate, open, onToggle }: { need: Need; candidate: Candidate; open: boolean; onToggle: () => void }) {
  const live = need.status === "open";
  const dimmed = candidate.state === "nej" || candidate.state === "trukket";
  return (
    <div className={cn("border-t border-line px-5 py-[11px]", dimmed && "opacity-60")}>
      <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
        <Chip>{candidate.initials.slice(0, 2)}</Chip>
        <div className="min-w-[12rem] flex-1">
          <div className="font-semibold">{candidate.name}</div>
          <div className="text-[12.5px] text-muted-foreground">
            {candidate.role} · {candidate.note}
          </div>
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

export default function Bemanding() {
  const state = useProto();
  const openNeeds = useMemo(() => state.needs.filter((n) => n.status === "open"), [state.needs]);
  const filledNeeds = state.needs.filter((n) => n.status === "filled");
  const ordered = useMemo(
    () => [
      ...openNeeds.filter((n) => n.group === "I nat").sort((a, b) => b.risk - a.risk),
      ...openNeeds.filter((n) => n.group === "I morgen").sort((a, b) => b.risk - a.risk),
      ...filledNeeds,
    ],
    [openNeeds, filledNeeds],
  );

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
      const index = ordered.findIndex((n) => n.id === need.id);
      if (event.key === "j" && index < ordered.length - 1) setSelectedId(ordered[index + 1].id);
      if (event.key === "k" && index > 0) setSelectedId(ordered[index - 1].id);
      if (event.key === "e" && canExpand) actions.expandRound(need.id);
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [ordered, need.id, canExpand]);

  const highRisk = openNeeds.filter((n) => n.risk >= 60).length;
  const totalOut = openNeeds.reduce((sum, n) => sum + offersOut(state.candidates[n.id] ?? []), 0);
  const headline = openNeeds.length === 0 ? "Alle vagter er besat" : openNeeds.length === 1 ? "1 vagt mangler en medarbejder" : `${openNeeds.length} vagter mangler en medarbejder`;
  const riskLine = highRisk === 0 ? "Ingen har høj risiko lige nu." : highRisk === 1 ? "Én har høj risiko for ikke at blive besat i tide." : `${highRisk} har høj risiko for ikke at blive besat i tide.`;

  const bandFrom = need.end > 12 * 60 + 1440 ? Math.ceil((need.end - 1440) / 180) * 180 : 12 * 60;
  const margin = Math.round(((need.price - need.pay) / need.price) * 100);
  const filledPercent = Math.round(((state.totalShiftsToday - openNeeds.length) / state.totalShiftsToday) * 100);
  const round1 = candidates.filter((c) => c.round === 1);
  const round2 = candidates.filter((c) => c.round === 2);
  const round2Untouched = round2.length > 0 && round2.every((c) => c.state === "venter");
  const seen = candidates.find((c) => c.state === "set");
  const events = state.events[need.id] ?? [];
  const excluded = state.excluded[need.id] ?? [];

  function queue(label: string, items: Need[]) {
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
            {riskLine} {totalOut > 0 ? `Tilbud er ude hos ${totalOut} vikarer.` : ""}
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
            {queue("I nat", ordered.filter((n) => n.status === "open" && n.group === "I nat"))}
            {queue("I morgen", ordered.filter((n) => n.status === "open" && n.group === "I morgen"))}
            {queue("Besat for nylig", filledNeeds)}
            <div className="flex justify-between border-t border-line px-5 py-3.5 font-semibold">
              Torsdag <span className="font-normal text-muted-foreground">6</span>
            </div>
            <div className="flex justify-between border-t border-line px-5 pb-4 pt-3.5 font-semibold">
              Resten af ugen <span className="font-normal text-muted-foreground">31</span>
            </div>
          </Card>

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
            <CardHeader
              title={need.fullPlace}
              hint={
                <span className="max-md:hidden">
                  Tastatur: J og K flytter · E udfører
                </span>
              }
            />
            <p className="px-5 pb-4 text-lead">
              {need.group} {span(need.start, need.end)} · {kindLabel(need.kind, true)} · {need.professionLong}
              {need.urgent ? (
                <>
                  {" · "}
                  <span className="font-semibold text-destructive">Akut</span>
                </>
              ) : null}
              {" · "}Bestilt {need.orderedAt} {need.orderedVia}
            </p>

            {isOpen ? null : (
              <div className="mx-5 mb-4 flex items-center gap-3 rounded-2xl bg-success-tint px-4 py-3 text-[#1c6b4a]">
                <CircleCheck aria-hidden="true" className="size-5 flex-none" />
                <div>
                  <div className="font-semibold">{need.filledBy} har taget vagten</div>
                  <div className="text-[12.5px]">Sagde ja kl. {need.filledAt} · Stedet har fået besked · Briefing er sendt</div>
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
            </div>
          </Card>

          <Card>
            <CardHeader
              title={isOpen ? (out > 0 ? `Tilbuddet er ude hos ${out}` : "Ingen tilbud er ude") : "Vagten er besat"}
              hint={
                canExpand ? (
                  <span>
                    Runde 1 · Udvides automatisk kl. {clock(Math.max(SCENARIO_START, state.now) + 3)}
                  </span>
                ) : undefined
              }
            />
            <GroupLabel count={round1.length}>Første runde</GroupLabel>
            {round1.map((candidate) => (
              <CandidateRow
                key={candidate.id}
                need={need}
                candidate={candidate}
                open={expanded === candidate.id}
                onToggle={() => setExpanded(expanded === candidate.id ? null : candidate.id)}
              />
            ))}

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
                  round2.map((candidate) => <CandidateRow key={candidate.id} need={need} candidate={candidate} open={false} onToggle={() => undefined} />)
                )}
              </>
            ) : null}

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
                {isOpen ? (
                  <>
                    <b className="font-semibold text-foreground">Ingen har sagt ja endnu.</b>
                    {seen ? ` ${seen.name.split(" ")[0]} har set tilbuddet.` : ""}
                  </>
                ) : (
                  <>
                    <b className="font-semibold text-foreground">Der er ikke mere at gøre her.</b> Øvrige tilbud er trukket tilbage.
                  </>
                )}
              </p>
              {isOpen && seen ? (
                <Button variant="pill" onClick={() => toast(PHONE_HINT)}>
                  Ring til {seen.name.split(" ")[0]}
                </Button>
              ) : null}
              {isOpen ? (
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
                          <textarea
                            id="draft"
                            aria-label="Ret udkastet"
                            value={draftText}
                            onChange={(event) => setDraftText(event.target.value)}
                            rows={4}
                            className="w-full resize-none rounded-xl border border-border p-2 outline-none focus:border-primary"
                          />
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

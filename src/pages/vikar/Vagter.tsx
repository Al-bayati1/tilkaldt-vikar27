import { useEffect, useRef, useState } from "react";
import { Banknote, CircleCheck, FastForward, Handshake, MapPin, Siren } from "lucide-react";
import { DayBand } from "@/components/DayBand";
import { PhoneHeader, Row } from "@/components/Phone";
import { ShiftChip, kindLabel } from "@/components/ShiftChip";
import { Button } from "@/components/ui/button";
import { Card, CardHeader } from "@/components/ui/card";
import { Chip } from "@/components/ui/chip";
import { calcPay } from "@/lib/pay";
import { clock, hoursBetween, kr, span, whenLabel } from "@/lib/time";
import { CONTACT, ME, NIGHT_NEED_ID } from "@/prototype/data";
import { findNeed, isIntroduced, onAkutFor, openShiftsForMe, shiftOptions, upcomingShifts } from "@/prototype/logic";
import { actions } from "@/prototype/store";
import type { ProtoState } from "@/prototype/types";
import { Empty, ShiftRow, payFor, type Go } from "./parts";

const TRAVEL: Record<string, string> = { Egelunden: "12 min. i bil hjemmefra", Kastaniehuset: "24 min. i bil hjemmefra" };

export function Ledige({ state, go }: { state: ProtoState; go: Go }) {
  const open = openShiftsForMe(state);
  return (
    <>
      <PhoneHeader kicker={`${open.length} vagter, du er uddannet til`} title="Ledige vagter" />
      <Card className="flex-none rounded-[22px]">
        {open.length === 0 ? <Empty>Der er ingen ledige vagter til dig lige nu. Skriv dig på akutlisten, så ringer vi først til dig.</Empty> : open.map((need) => <ShiftRow key={need.id} state={state} need={need} go={go} />)}
      </Card>
      <p className="px-1 text-[13px] text-muted-foreground">På steder, du er introduceret til, kan du tage vagten med ét tryk. Andre steder viser du interesse, og disponenten vælger.</p>
    </>
  );
}

export function Mine({ state, go }: { state: ProtoState; go: Go }) {
  const mine = upcomingShifts(state);
  const sick = state.needs.filter((need) => state.vikar.sick.includes(need.id));
  return (
    <>
      <PhoneHeader kicker={mine.length === 1 ? "1 kommende vagt" : `${mine.length} kommende vagter`} title="Mine vagter" />
      <Card className="flex-none rounded-[22px]">
        {mine.length === 0 ? <Empty>Du har ingen kommende vagter. Se de ledige vagter, eller skriv dig på akutlisten.</Empty> : mine.map((need) => <ShiftRow key={need.id} state={state} need={need} go={go} mine />)}
      </Card>
      {sick.length > 0 ? (
        <Card className="flex-none rounded-[22px]">
          <CardHeader title="Sygemeldt fra" className="px-4 pb-2.5 pt-4" />
          {sick.map((need) => (
            <Row key={need.id} className="border-t opacity-70" lead={<ShiftChip kind={need.kind} />} title={`${whenLabel(need.start, state.now)} ${span(need.start, need.end)}`} sub={`${need.fullPlace} · Vagten er frigivet`} />
          ))}
        </Card>
      ) : null}
      <Button variant="pill" size="lg" className="flex-none" onClick={() => go({ name: "ledige" })}>
        Se ledige vagter
      </Button>
    </>
  );
}

export function Interesse({ state, go }: { state: ProtoState; go: Go }) {
  const interests = state.needs.filter((need) => state.vikar.interests.includes(need.id));
  return (
    <>
      <PhoneHeader kicker="Disponenten vælger blandt de interesserede" title="Min interesse" />
      <Card className="flex-none rounded-[22px]">
        {interests.length === 0 ? <Empty>Du har ikke vist interesse for nogen vagter endnu.</Empty> : interests.map((need) => <ShiftRow key={need.id} state={state} need={need} go={go} />)}
      </Card>
      <Button variant="pill" size="lg" className="flex-none" onClick={() => go({ name: "ledige" })}>
        Se ledige vagter
      </Button>
    </>
  );
}

/** Én vagt – uanset om den er tilbudt, ledig, vist interesse for eller ens egen. */
export function Vagt({ state, needId, go }: { state: ProtoState; needId: string; go: Go }) {
  const [confirmSick, setConfirmSick] = useState(false);
  const confirmRef = useRef<HTMLDivElement>(null);
  // Bekræftelsen skal kunne ses, også når den ligger under skærmens kant.
  useEffect(() => {
    if (confirmSick) confirmRef.current?.scrollIntoView({ block: "center" });
  }, [confirmSick]);
  const need = findNeed(state, needId);
  if (!need) return <Empty>Vagten findes ikke længere.</Empty>;

  const mine = need.status === "filled" && need.filledBy === ME.name;
  const options = shiftOptions(state, need);
  const lines = calcPay(need.start, need.end);
  const when = `${whenLabel(need.start, state.now)} ${span(need.start, need.end)}`;
  const known = isIntroduced(need);
  const wasSick = state.vikar.sick.includes(need.id);
  const takenByOther = need.status === "filled" && !mine;
  const bandFrom = Math.floor((need.start - 6 * 60) / 180) * 180;
  const placeKey = need.place.split(",")[0];

  return (
    <>
      <PhoneHeader
        kicker={options.offered ? `Svar inden ${clock(state.now + 3)} · 3 min tilbage` : when}
        kickerClassName={options.offered ? "font-semibold text-destructive" : undefined}
        title={mine ? "Vagten er din" : kindLabel(need.kind, true)}
      />

      {mine ? (
        <div className="flex flex-none items-center gap-3 rounded-[22px] bg-success-tint px-4 py-3 text-[13.5px] text-[#1c6b4a]">
          <CircleCheck aria-hidden="true" className="size-5 flex-none" />
          {placeKey} har fået besked om, at du kommer.
        </div>
      ) : null}
      {wasSick ? <p className="flex-none rounded-[22px] bg-card/70 px-4 py-3 text-[13.5px] text-muted-foreground">Du har meldt dig syg fra denne vagt. Den er frigivet. God bedring.</p> : null}
      {takenByOther ? <p className="flex-none rounded-[22px] bg-card/70 px-4 py-3 text-[13.5px] text-muted-foreground">Vagten er besat af en kollega.</p> : null}
      {!mine && !wasSick && !takenByOther && options.blocked ? <p className="flex-none rounded-[22px] bg-destructive-tint px-4 py-3 text-[13.5px] font-medium text-destructive">{options.blocked}</p> : null}

      <Card className="flex-none rounded-[22px] p-4">
        <DayBand from={bandFrom} start={need.start} end={need.end} now={state.now} ticks={4} className="mt-1.5" />
      </Card>

      <Card className="flex-none rounded-[22px]">
        <Row lead={<ShiftChip kind={need.kind} />} title={`${span(need.start, need.end)}, ${hoursBetween(need.start, need.end)} timer`} sub={`${whenLabel(need.start, state.now)} · ${need.professionLong}`} />
        <Row
          lead={
            <Chip tone="green">
              <MapPin aria-hidden="true" />
            </Chip>
          }
          title={need.fullPlace}
          sub={TRAVEL[placeKey] ?? "Rutevejledning åbner i dit kort"}
        />
        <Row
          lead={
            <Chip tone="peach">
              <Handshake aria-hidden="true" />
            </Chip>
          }
          title={known ? "Du kender stedet" : "Du er ikke introduceret her endnu"}
          sub={known ? "Introduceret, og du har haft vagter her før" : "Vis interesse, så aftaler vi en introduktion"}
        />
        <Row
          lead={
            <Chip tone="yellow">
              <Banknote aria-hidden="true" />
            </Chip>
          }
          title={`${kr(payFor(need))} før skat`}
          sub={lines.map((line, index) => `${index === 0 ? line.label : line.label.toLowerCase()} ${kr(line.amount)}`).join(" og ")}
        />
        {!mine && onAkutFor(state, need) ? (
          <Row
            lead={
              <Chip tone="blue">
                <Siren aria-hidden="true" />
              </Chip>
            }
            title="Du står på akutlisten til dette tidsrum"
            sub="Derfor bliver du spurgt blandt de første"
          />
        ) : null}
      </Card>

      {mine ? (
        <>
          <Card className="flex-none rounded-[22px]">
            <CardHeader title="Før du møder" className="px-4 pb-2.5 pt-4" />
            <Row className="border-t" title="Overlevering" sub="Den afgående vagt giver overlevering, når du møder" />
            <Row title="Kontakt på stedet" sub={`Spørg efter den ansvarlige på ${need.place.split(", ")[1] ?? placeKey}`} />
          </Card>

          {confirmSick ? (
            <Card ref={confirmRef} className="flex-none rounded-[22px] p-4">
              <b className="font-semibold">Meld dig syg fra denne vagt?</b>
              <p className="mb-3 mt-1 text-[13.5px] text-muted-foreground">
                Vagten frigives med det samme, og vi går i gang med at finde en afløser. Er der under to timer til vagtstart, så ring også til akutvagten på {CONTACT.urgent}.
              </p>
              <div className="grid grid-cols-2 gap-2">
                <Button variant="pill" size="lg" onClick={() => setConfirmSick(false)}>
                  Fortryd
                </Button>
                <Button
                  size="lg"
                  className="bg-destructive hover:bg-destructive/90"
                  onClick={() => {
                    actions.reportSick(need.id);
                    setConfirmSick(false);
                  }}
                >
                  Ja, meld mig syg
                </Button>
              </div>
            </Card>
          ) : (
            <Button variant="pill" size="lg" className="flex-none" onClick={() => setConfirmSick(true)}>
              Meld dig syg
            </Button>
          )}

          {need.id === NIGHT_NEED_ID && !state.vikar.shiftDone ? (
            <button
              type="button"
              onClick={() => {
                actions.finishShift();
                go({ name: "timer" });
              }}
              className="flex flex-none items-center justify-center gap-2 rounded-full border border-dashed border-faint px-4 py-3 text-[13px] font-semibold text-muted-foreground"
            >
              <FastForward aria-hidden="true" className="size-4" />
              Prototype: spol frem til vagten er slut
            </button>
          ) : null}
        </>
      ) : null}

      {!mine && !wasSick && !takenByOther ? (
        <div className="grid flex-none gap-2 pb-1">
          {options.offered ? (
            <>
              <Button size="lg" disabled={Boolean(options.blocked)} onClick={() => actions.acceptOffer()}>
                Tag vagten
              </Button>
              <Button
                variant="pill"
                size="lg"
                onClick={() => {
                  actions.declineOffer();
                  go({ name: "oversigt" });
                }}
              >
                Nej tak
              </Button>
              <p className="text-center text-[13px] text-muted-foreground">Et nej påvirker ikke dine fremtidige tilbud.</p>
            </>
          ) : options.instant ? (
            <>
              <Button size="lg" onClick={() => actions.takeShift(need.id)}>
                Tag vagten
              </Button>
              <p className="text-center text-[13px] text-muted-foreground">Du kender stedet, så vagten er din med det samme.</p>
            </>
          ) : options.interested ? (
            <>
              <div className="flex items-center gap-3 rounded-[22px] bg-secondary px-4 py-3 text-[13.5px]">
                <CircleCheck aria-hidden="true" className="size-5 flex-none text-primary" />
                Du har vist interesse. Du får besked, når disponenten har valgt.
              </div>
              <Button variant="pill" size="lg" onClick={() => actions.withdrawInterest(need.id)}>
                Fortryd interesse
              </Button>
            </>
          ) : (
            <>
              <Button size="lg" disabled={Boolean(options.blocked)} onClick={() => actions.showInterest(need.id)}>
                Vis interesse
              </Button>
              <p className="text-center text-[13px] text-muted-foreground">Disponenten vælger blandt de interesserede. Du får besked i appen.</p>
            </>
          )}
        </div>
      ) : null}
    </>
  );
}

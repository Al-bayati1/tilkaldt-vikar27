import { Clock, Phone as PhoneIcon } from "lucide-react";
import { DayBand } from "@/components/DayBand";
import { Row } from "@/components/Phone";
import { toast } from "@/components/Toast";
import { Button } from "@/components/ui/button";
import { Card, CardHeader } from "@/components/ui/card";
import { Chip } from "@/components/ui/chip";
import { clock, kr, span } from "@/lib/time";
import { CONTACT, NIGHT_NEED_ID } from "@/prototype/data";
import { findNeed, openShiftsForMe, upcomingShifts } from "@/prototype/logic";
import { actions } from "@/prototype/store";
import type { ProtoState } from "@/prototype/types";
import { AkutGrid, AvailabilityDays, AvailabilityLegend, Empty, LinkRow, ShiftRow, payFor, type Go } from "./parts";

const head = "px-4 pb-2.5 pt-4";
const few = <span className="italic">Op til 5 kommende</span>;

export function Oversigt({ state, go }: { state: ProtoState; go: Go }) {
  const night = findNeed(state, NIGHT_NEED_ID)!;
  const { offer, shiftDone, hoursConfirmed } = state.vikar;
  const offerOpen = offer === "open" && night.status === "open";
  const mine = upcomingShifts(state);
  const open = openShiftsForMe(state);
  const interests = open.filter((need) => state.vikar.interests.includes(need.id));

  return (
    <>
      {offerOpen ? (
        <Card className="flex-none rounded-[22px]">
          <div className="p-4">
            <span className="text-[13px] font-semibold text-destructive">Nyt tilbud · Svar inden {clock(state.now + 3)}</span>
            <button type="button" onClick={() => go({ name: "vagt", needId: night.id })} className="block text-left">
              <h2 className="mb-0.5 mt-[3px] font-display text-[23px] font-semibold tracking-[-0.03em]">I nat {span(night.start, night.end)}</h2>
              <span className="text-muted-foreground">{night.fullPlace} · Vågen nattevagt</span>
            </button>
            <DayBand from={state.now} start={night.start} end={night.end} now={state.now} size="sm" className="mb-3.5 mt-4" />
            <div className="flex items-baseline justify-between text-muted-foreground">
              Forventet løn før skat <b className="text-[19px] font-semibold text-foreground">{kr(payFor(night))}</b>
            </div>
            <div className="mt-3.5 grid grid-cols-2 gap-2">
              <Button variant="pill" size="lg" onClick={() => actions.declineOffer()}>
                Nej tak
              </Button>
              <Button
                size="lg"
                onClick={() => {
                  actions.acceptOffer();
                  go({ name: "vagt", needId: night.id });
                }}
              >
                Tag vagten
              </Button>
            </div>
          </div>
        </Card>
      ) : null}

      {offer === "declined" ? <p className="flex-none rounded-[22px] bg-card/70 px-4 py-3 text-[13.5px] text-muted-foreground">Du sagde nej tak til nattevagten. Det påvirker ikke dine fremtidige tilbud.</p> : null}

      {shiftDone && !hoursConfirmed ? (
        <Card className="flex-none rounded-[22px]">
          <Row
            onClick={() => go({ name: "timer" })}
            lead={
              <Chip tone="yellow">
                <Clock aria-hidden="true" />
              </Chip>
            }
            title="Bekræft dine timer"
            sub={`${night.fullPlace} · ${span(night.start, night.end)}`}
            side={<span className="text-[13px] font-semibold text-primary">Åbn</span>}
          />
        </Card>
      ) : null}

      <Card className="flex-none rounded-[22px]">
        <CardHeader title="Mine vagter" hint={few} className={head} />
        {mine.length === 0 ? <Empty>Ingen vagter</Empty> : mine.slice(0, 5).map((need) => <ShiftRow key={need.id} state={state} need={need} go={go} mine />)}
        <LinkRow onClick={() => go({ name: "mine" })}>Se alle mine vagter</LinkRow>
      </Card>

      <Card className="flex-none rounded-[22px]">
        <CardHeader title="Min interesse" hint={few} className={head} />
        {interests.length === 0 ? <Empty>Ingen vagter</Empty> : interests.slice(0, 5).map((need) => <ShiftRow key={need.id} state={state} need={need} go={go} />)}
        <LinkRow onClick={() => go({ name: "interesse" })}>Se alle vagter med min interesse</LinkRow>
      </Card>

      <Card className="flex-none rounded-[22px]">
        <CardHeader title="Ledige vagter" hint={few} className={head} />
        {open.length === 0 ? <Empty>Ingen vagter</Empty> : open.slice(0, 5).map((need) => <ShiftRow key={need.id} state={state} need={need} go={go} />)}
        <LinkRow onClick={() => go({ name: "ledige" })}>Se alle ledige vagter</LinkRow>
      </Card>

      <Card className="flex-none rounded-[22px]">
        <CardHeader title="Akutliste" className={head} />
        <p className="px-4 pb-3 text-[13.5px] text-muted-foreground">
          Skriv dig på akutlisten for dag, aften eller nat. Du er ikke garanteret en vagt, men vi ringer til akutlisten først.
        </p>
        <AkutGrid state={state} />
      </Card>

      <Card className="flex-none rounded-[22px]">
        <CardHeader title="Tilgængelighed" className={head} />
        <div className="grid gap-3 px-4 pb-4">
          <AvailabilityDays state={state} from={0} count={7} />
          <AvailabilityLegend />
        </div>
        <LinkRow onClick={() => go({ name: "tilgaengelighed" })}>Se al tilgængelighed</LinkRow>
      </Card>

      <Card className="flex-none rounded-[22px]">
        <CardHeader title="Kontakt" className={head} />
        <p className="px-4 pb-3 text-[13.5px] text-muted-foreground">
          Skal du melde dig syg, så gør det på vagten under Mine vagter. Er der under to timer til vagtstart, så ring også til akutvagten på {CONTACT.urgent}.
        </p>
        <div className="flex flex-wrap gap-2 px-4 pb-4">
          <Button variant="pill" onClick={() => toast("Prototype: her ringer telefonen op til akutvagten.")}>
            <PhoneIcon aria-hidden="true" className="size-4" />
            Ring
          </Button>
          <Button variant="pill" onClick={() => go({ name: "beskeder" })}>
            Skriv besked
          </Button>
          <Button variant="pill" onClick={() => go({ name: "kontakt" })}>
            Alle kontakter
          </Button>
        </div>
      </Card>

      <Card className="flex-none rounded-[22px]">
        <LinkRow onClick={() => go({ name: "nyt" })}>Se hvad der er nyt i appen</LinkRow>
      </Card>
    </>
  );
}

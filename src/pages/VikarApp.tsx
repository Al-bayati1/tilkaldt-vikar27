import { useState } from "react";
import { Banknote, CalendarDays, ChevronLeft, CircleCheck, FastForward, Handshake, House, MapPin, Moon, Search, UserRound, Wallet } from "lucide-react";
import { DayBand } from "@/components/DayBand";
import { Phone, PhoneHeader, PhoneStage, Row, TabBar, type Tab } from "@/components/Phone";
import { ShiftChip } from "@/components/ShiftChip";
import { toast } from "@/components/Toast";
import { Button } from "@/components/ui/button";
import { Card, CardHeader } from "@/components/ui/card";
import { Chip } from "@/components/ui/chip";
import { calcPay, totalPay } from "@/lib/pay";
import { clock, kr, span } from "@/lib/time";
import { cn } from "@/lib/utils";
import { ME, NIGHT_NEED_ID, TODAY_LABEL, TOMORROW_LABEL } from "@/prototype/data";
import { actions, useProto } from "@/prototype/store";

type Screen = "hjem" | "tilbud" | "vagt" | "efter";

const tabs: Tab[] = [
  { id: "hjem", label: "Hjem", icon: <House aria-hidden="true" /> },
  { id: "vagter", label: "Vagter", icon: <CalendarDays aria-hidden="true" /> },
  { id: "ledige", label: "Ledige", icon: <Search aria-hidden="true" /> },
  { id: "loen", label: "Løn", icon: <Wallet aria-hidden="true" /> },
  { id: "profil", label: "Profil", icon: <UserRound aria-hidden="true" /> },
];

const leads: Record<Screen, string> = {
  hjem: "Tilbuddet ligger øverst og kan besvares med ét tryk.",
  tilbud: "Sted, tid, løn og transport, før man svarer.",
  vagt: "Alt, hvad man skal vide, før man møder.",
  efter: "Timerne bekræftes med ét tryk, og lønnen er forklaret.",
};

function Back({ onClick }: { onClick: () => void }) {
  return (
    <button type="button" onClick={onClick} className="-mb-1 flex items-center gap-1 self-start rounded-full py-1 pl-1 pr-3 text-[13px] font-semibold text-muted-foreground">
      <ChevronLeft aria-hidden="true" className="size-4" />
      Tilbage
    </button>
  );
}

export default function VikarApp() {
  const state = useProto();
  const need = state.needs.find((n) => n.id === NIGHT_NEED_ID)!;
  const { offer, shiftDone, hoursConfirmed, handover } = state.vikar;
  const [screen, setScreen] = useState<Screen>(shiftDone ? "efter" : "hjem");

  const lines = calcPay(need.start, need.end);
  const pay = totalPay(lines);
  const when = `I nat ${span(need.start, need.end)}`;
  // Hvis en anden nåede at tage vagten, findes tilbuddet ikke længere.
  const offerOpen = offer === "open" && need.status === "open";

  function selectTab(id: string) {
    if (id === "hjem") setScreen("hjem");
    else toast("Ikke en del af prototypen endnu.");
  }

  const tabBar = <TabBar tabs={tabs} current="hjem" onSelect={selectTab} />;

  return (
    <PhoneStage title="Vikarens app" lead={leads[screen]}>
      {screen === "hjem" ? (
        <Phone time={shiftDone ? "07:02" : clock(state.now)} tabs={tabBar}>
          <PhoneHeader kicker={shiftDone ? TOMORROW_LABEL : TODAY_LABEL} title={shiftDone ? `God morgen, ${ME.first}` : `God aften, ${ME.first}`} />

          {offerOpen ? (
            <Card className="flex-none rounded-[22px]">
              <div className="p-4">
                <span className="text-[13px] font-semibold text-destructive">Nyt tilbud · Svar inden {clock(state.now + 3)}</span>
                <button type="button" onClick={() => setScreen("tilbud")} className="block text-left">
                  <h2 className="mb-0.5 mt-[3px] font-display text-[23px] font-semibold tracking-[-0.03em]">{when}</h2>
                  <span className="text-muted-foreground">{need.fullPlace} · Vågen nattevagt</span>
                </button>
                <DayBand from={state.now} start={need.start} end={need.end} now={state.now} size="sm" className="mb-3.5 mt-4" />
                <div className="flex items-baseline justify-between text-muted-foreground">
                  Forventet løn før skat <b className="text-[19px] font-semibold text-foreground">{kr(pay)}</b>
                </div>
                <div className="mt-3.5 grid grid-cols-2 gap-2">
                  <Button variant="pill" size="lg" onClick={() => actions.declineOffer()}>
                    Nej tak
                  </Button>
                  <Button
                    size="lg"
                    onClick={() => {
                      actions.acceptOffer();
                      setScreen("vagt");
                    }}
                  >
                    Tag vagten
                  </Button>
                </div>
              </div>
            </Card>
          ) : null}

          {offer === "accepted" && !shiftDone ? (
            <Card className="flex-none rounded-[22px]">
              <Row
                onClick={() => setScreen("vagt")}
                lead={<ShiftChip kind="nat" />}
                title={<span>{when}</span>}
                sub={`${need.fullPlace} · Vagten er din`}
                side={<span className="text-[13px] font-semibold text-success">Bekræftet</span>}
              />
            </Card>
          ) : null}

          {offer === "declined" ? (
            <p className="rounded-[22px] bg-card/70 px-4 py-3 text-[13.5px] text-muted-foreground">Du sagde nej tak til nattevagten. Det påvirker ikke dine fremtidige tilbud.</p>
          ) : null}

          {offer === "open" && need.status === "filled" ? (
            <p className="rounded-[22px] bg-card/70 px-4 py-3 text-[13.5px] text-muted-foreground">Nattevagten på Egelunden er taget af en kollega.</p>
          ) : null}

          {shiftDone && !hoursConfirmed ? (
            <Card className="flex-none rounded-[22px]">
              <Row onClick={() => setScreen("efter")} lead={<ShiftChip kind="nat" />} title="Bekræft dine timer" sub={`${need.fullPlace} · ${span(need.start, need.end)}`} side={<span className="text-[13px] font-semibold text-primary">Åbn</span>} />
            </Card>
          ) : null}

          <Card className="flex-none rounded-[22px]">
            <CardHeader title="Din uge" hint={<span className="text-[12.5px] font-bold text-foreground">Åbn vagter</span>} className="px-4 pb-2.5 pt-4" />
            <Row className="border-t" lead={<ShiftChip kind="aften" />} title={<span>Torsdag 15:00–23:00</span>} sub="Egelunden, afdeling Nord · Aften" />
            <div className="border-t border-line px-4 py-[11px]">
              <b className="font-semibold">{offer === "accepted" ? "26" : "18"} af dine ønskede 25 timer</b>
              <div className="mt-2 h-2 overflow-hidden rounded-full bg-line">
                <span className="block h-full rounded-full bg-primary" style={{ width: offer === "accepted" ? "100%" : "72%" }} />
              </div>
            </div>
          </Card>

          <Card className="flex-none rounded-[22px]">
            <CardHeader title="Ledige vagter til dig" hint={<span className="text-[12.5px] font-bold text-foreground">Se alle 6</span>} className="px-4 pb-2.5 pt-4" />
            <Row className="border-t" lead={<ShiftChip kind="sovende" />} title={<span>Fredag 23:00–07:00</span>} sub="Pilehuset · Sovende nat" />
            <Row lead={<ShiftChip kind="dag" />} title={<span>Lørdag 07:00–15:00</span>} sub="Kastaniehuset · Dag" />
          </Card>
        </Phone>
      ) : null}

      {screen === "tilbud" ? (
        <Phone time={clock(state.now)}>
          <Back onClick={() => setScreen("hjem")} />
          <PhoneHeader kicker={`Svar inden ${clock(state.now + 3)} · 3 min tilbage`} kickerClassName="font-semibold text-destructive" title="Vågen nattevagt i nat" />

          <Card className="flex-none rounded-[22px] p-4">
            <DayBand from={12 * 60} start={need.start} end={need.end} now={state.now} ticks={4} className="mt-1.5" />
          </Card>

          <Card className="flex-none rounded-[22px]">
            <Row lead={<Chip tone="purple"><Moon aria-hidden="true" /></Chip>} title={<span>{span(need.start, need.end)}, 8 timer</span>} sub="Aftenvagten giver overlevering, når du møder" />
            <Row lead={<Chip tone="green"><MapPin aria-hidden="true" /></Chip>} title={`Bostedet ${need.fullPlace}`} sub="12 min. i bil hjemmefra" />
            <Row lead={<Chip tone="peach"><Handshake aria-hidden="true" /></Chip>} title="Du kender stedet" sub="14 vagter her, senest 24. november" />
            <Row
              lead={<Chip tone="yellow"><Banknote aria-hidden="true" /></Chip>}
              title={<span>{kr(pay)} før skat</span>}
              sub={lines.map((line, index) => `${index === 0 ? line.label : line.label.toLowerCase()} ${kr(line.amount)}`).join(" og ")}
            />
          </Card>

          <div className="mt-auto grid gap-2 pb-1">
            <Button
              size="lg"
              disabled={!offerOpen}
              onClick={() => {
                actions.acceptOffer();
                setScreen("vagt");
              }}
            >
              Tag vagten
            </Button>
            <Button
              variant="pill"
              size="lg"
              disabled={!offerOpen}
              onClick={() => {
                actions.declineOffer();
                setScreen("hjem");
              }}
            >
              Nej tak
            </Button>
            <p className="text-center text-[13px] text-muted-foreground">Et nej påvirker ikke dine fremtidige tilbud.</p>
          </div>
        </Phone>
      ) : null}

      {screen === "vagt" ? (
        <Phone time={clock(state.now)}>
          <Back onClick={() => setScreen("hjem")} />
          <PhoneHeader kicker={<span>{when}</span>} title="Vagten er din" />

          <div className="flex flex-none items-center gap-3 rounded-[22px] bg-success-tint px-4 py-3 text-[#1c6b4a]">
            <CircleCheck aria-hidden="true" className="size-5 flex-none" />
            <span className="text-[13.5px]">Egelunden har fået besked om, at du kommer.</span>
          </div>

          <Card className="flex-none rounded-[22px]">
            <CardHeader title="Før du møder" className="px-4 pb-2.5 pt-4" />
            <Row className="border-t" lead={<Chip tone="green"><MapPin aria-hidden="true" /></Chip>} title={`Bostedet ${need.fullPlace}`} sub="Hovedindgangen · 12 min. i bil" />
            <Row lead={<Chip tone="peach"><Handshake aria-hidden="true" /></Chip>} title="Overlevering fra aftenvagten" sub="Spørg efter den ansvarlige på Nord" />
            <Row lead={<Chip tone="purple"><Moon aria-hidden="true" /></Chip>} title="Du har medicinansvaret i nat" sub="Dit kursus gælder til marts 2027" />
          </Card>

          <button
            type="button"
            onClick={() => {
              actions.finishShift();
              setScreen("efter");
            }}
            className="mt-auto flex items-center justify-center gap-2 rounded-full border border-dashed border-faint px-4 py-3 text-[13px] font-semibold text-muted-foreground"
          >
            <FastForward aria-hidden="true" className="size-4" />
            Prototype: spol frem til vagten er slut
          </button>
        </Phone>
      ) : null}

      {screen === "efter" ? (
        <Phone time="07:02" tabs={tabBar}>
          <PhoneHeader kicker={TOMORROW_LABEL} title="Tak for i nat" />

          <Card className="flex-none rounded-[22px]">
            <Row lead={<ShiftChip kind="nat" />} title={<span>Planlagt {span(need.start, need.end)}</span>} sub={need.fullPlace} side={<b className="font-semibold">8 timer</b>} />
            {hoursConfirmed ? (
              <div className="flex items-center gap-3 border-t border-line px-4 py-3 text-[13.5px] text-[#1c6b4a]">
                <CircleCheck aria-hidden="true" className="size-5 flex-none" />
                Bekræftet. Timerne er sendt til godkendelse hos Egelunden.
              </div>
            ) : (
              <div className="grid gap-2 px-4 pb-4 pt-1">
                <Button size="lg" onClick={() => actions.confirmHours()}>
                  Ja, bekræft 8 timer
                </Button>
                <Button variant="pill" size="lg" onClick={() => toast("I det rigtige system kan du rette tiderne og skrive en begrundelse.")}>
                  Nej, jeg vil rette tiderne
                </Button>
              </div>
            )}
          </Card>

          <Card className="flex-none rounded-[22px]">
            <CardHeader title="Sådan er lønnen regnet ud" className="px-4 pb-2.5 pt-4" />
            <ul>
              {lines.map((line) => (
                <li key={line.code} className="grid grid-cols-[1fr_auto] gap-2 border-t border-line px-4 py-[11px]">
                  <span>
                    {line.label}, {line.hours.toLocaleString("da-DK")} timer
                    <small className="block text-[13px] text-muted-foreground">
                      {line.from}–{line.to} à {line.rate} kr.
                    </small>
                  </span>
                  <b className="font-semibold">{kr(line.amount)}</b>
                </li>
              ))}
              <li className="grid grid-cols-[1fr_auto] items-baseline gap-2 border-t border-line px-4 py-[11px]">
                <span className="font-semibold">Løn før skat</span>
                <b className="text-[19px] font-semibold">{kr(pay)}</b>
              </li>
            </ul>
          </Card>

          <Card className="flex-none rounded-[22px]">
            <CardHeader title="Hvordan var overleveringen?" className="px-4 pb-2.5 pt-4" />
            <div className="flex flex-wrap gap-2 px-4 pb-4 pt-0.5">
              {["God", "Mangelfuld", "Jeg fik ingen"].map((answer) => (
                <Button key={answer} variant="pill" onClick={() => actions.setHandover(answer)} aria-pressed={handover === answer} className={cn("px-3.5 py-2 text-[13.5px]", handover === answer && "border-secondary bg-secondary")}>
                  {answer}
                </Button>
              ))}
            </div>
          </Card>
        </Phone>
      ) : null}
    </PhoneStage>
  );
}

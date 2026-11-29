import { useState } from "react";
import { Check, ChevronLeft, CircleCheck, Clock, House, Plus } from "lucide-react";
import { Phone, PhoneHeader, PhoneStage, Row, TabBar, type Tab } from "@/components/Phone";
import { ShiftChip, kindLabel } from "@/components/ShiftChip";
import { toast } from "@/components/Toast";
import { Button } from "@/components/ui/button";
import { Card, CardHeader } from "@/components/ui/card";
import { Chip } from "@/components/ui/chip";
import { clock, hoursLabel, kr, span, whenLabel } from "@/lib/time";
import { cn } from "@/lib/utils";
import { ORDER_TEMPLATES, PARTNER_PLACE } from "@/prototype/data";
import { actions, useProto } from "@/prototype/store";
import type { Need } from "@/prototype/types";

type Screen = { name: "hjem" | "bestil" | "timer" } | { name: "status"; needId: string };

const tabs: Tab[] = [
  { id: "hjem", label: "Hjem", icon: <House aria-hidden="true" /> },
  { id: "bestil", label: "Bestil", icon: <Plus aria-hidden="true" /> },
  { id: "timer", label: "Timer", icon: <Clock aria-hidden="true" /> },
];

const leads = {
  hjem: "Bestillinger og timer samlet ét sted.",
  bestil: "Sidste bestilling er forudfyldt. Prisen vises, før man bestiller.",
  status: "Partneren ser, hvad der sker, uden at ringe.",
  timer: "Hele ugen på én gang. Kun afvigelser kræver et blik.",
};

function shortName(name?: string): string {
  if (!name) return "";
  const [first, last] = name.split(" ");
  return `${first} ${last[0]}.`;
}

function statusLine(need: Need, asked: number): string {
  if (need.status === "filled") return `Besat · ${shortName(need.filledBy)} kommer kl. ${clock(need.start)}`;
  return need.reopened ? "Vi finder en afløser" : `Vi har spurgt ${asked} medarbejdere`;
}

function Back({ onClick }: { onClick: () => void }) {
  return (
    <button type="button" onClick={onClick} className="-mb-1 flex items-center gap-1 self-start rounded-full py-1 pl-1 pr-3 text-[13px] font-semibold text-muted-foreground">
      <ChevronLeft aria-hidden="true" className="size-4" />
      Tilbage
    </button>
  );
}

export default function PartnerApp() {
  const state = useProto();
  const [screen, setScreen] = useState<Screen>({ name: "hjem" });
  const [templateId, setTemplateId] = useState(ORDER_TEMPLATES[0].id);
  const [wish, setWish] = useState("Gerne en, der kender huset");

  const orders = state.needs.filter((n) => n.fromPartnerApp);
  const pending = state.timesheets.filter((row) => row.status === "afventer");
  const template = ORDER_TEMPLATES.find((t) => t.id === templateId) ?? ORDER_TEMPLATES[0];
  const time = clock(state.now);

  const asked = (needId: string) => (state.candidates[needId] ?? []).filter((c) => c.round === 1 || c.state !== "venter").length;

  function selectTab(id: string) {
    setScreen({ name: id as "hjem" | "bestil" | "timer" });
  }
  const tabBar = (current: string) => <TabBar tabs={tabs} current={current} onSelect={selectTab} />;

  const statusNeed = screen.name === "status" ? state.needs.find((n) => n.id === screen.needId) : undefined;

  return (
    <PhoneStage title="Partnerens app" lead={leads[screen.name]}>
      {screen.name === "hjem" ? (
        <Phone time={time} tabs={tabBar("hjem")}>
          <PhoneHeader kicker={PARTNER_PLACE} title="Jeres vagter" />

          <Card className="flex-none rounded-[22px]">
            <CardHeader title="Bestillinger" className="px-4 pb-2.5 pt-4" />
            {orders.map((order, index) => (
              <Row
                key={order.id}
                className={cn(index === 0 && "border-t")}
                onClick={() => setScreen({ name: "status", needId: order.id })}
                lead={<ShiftChip kind={order.kind} />}
                title={
                  <span>
                    {whenLabel(order.start, state.now)} {span(order.start, order.end)}
                  </span>
                }
                sub={statusLine(order, asked(order.id))}
                side={order.status === "filled" ? <CircleCheck aria-hidden="true" className="size-5 text-success" /> : <span className="text-[13px] font-semibold text-primary">Følg</span>}
              />
            ))}
          </Card>

          <Card className="flex-none rounded-[22px]">
            <Row
              onClick={() => setScreen({ name: "timer" })}
              lead={
                <Chip tone={pending.length > 0 ? "yellow" : "green"}>
                  <Clock aria-hidden="true" />
                </Chip>
              }
              title={pending.length > 0 ? `${pending.length} vagter venter på godkendelse` : "Alle timer er godkendt"}
              sub="Uge 48 og 49"
              side={pending.length > 0 ? <span className="text-[13px] font-semibold text-primary">Åbn</span> : null}
            />
          </Card>

          <Button size="lg" className="flex-none" onClick={() => setScreen({ name: "bestil" })}>
            <Plus aria-hidden="true" className="size-4" />
            Bestil vikar
          </Button>
        </Phone>
      ) : null}

      {screen.name === "bestil" ? (
        <Phone time={time}>
          <Back onClick={() => setScreen({ name: "hjem" })} />
          <PhoneHeader kicker={PARTNER_PLACE} title="Bestil vikar" />

          <Card className="flex-none rounded-[22px]">
            <CardHeader title="Som sidst" className="px-4 pb-2.5 pt-4" />
            <div className="flex flex-wrap gap-2 px-4 pb-4 pt-0.5">
              {ORDER_TEMPLATES.map((option) => (
                <Button
                  key={option.id}
                  variant="pill"
                  onClick={() => setTemplateId(option.id)}
                  aria-pressed={option.id === templateId}
                  className={cn("px-3.5 py-2 text-[13.5px]", option.id === templateId && "border-secondary bg-secondary")}
                >
                  {option.label}
                </Button>
              ))}
            </div>
          </Card>

          <Card className="flex-none rounded-[22px]">
            <div className="px-4 py-[11px]">
              <small className="block text-[12.5px] text-muted-foreground">Hvornår</small>
              <b className="font-semibold">{template.when}</b>
            </div>
            <div className="border-t border-line px-4 py-[11px]">
              <small className="block text-[12.5px] text-muted-foreground">Hvem</small>
              <b className="font-semibold">{template.who}</b>
            </div>
            <label htmlFor="wish" className="block border-t border-line px-4 py-[11px]">
              <small className="block text-[12.5px] text-muted-foreground">Ønsker</small>
              <input id="wish" value={wish} onChange={(event) => setWish(event.target.value)} className="w-full bg-transparent font-semibold outline-none" />
            </label>
          </Card>

          <Card className="flex-none rounded-[22px]">
            <Row title="Forventet pris" sub="8 timer efter jeres aftale, ekskl. moms" side={<b className="whitespace-nowrap text-[19px] font-semibold">{kr(template.price)}</b>} />
          </Card>

          <div className="mt-auto grid gap-2 pb-1">
            <Button
              size="lg"
              onClick={() => {
                const needId = actions.placeOrder(template.id, wish.trim());
                setScreen({ name: "status", needId });
              }}
            >
              Bestil
            </Button>
            <p className="text-center text-[13px] text-muted-foreground">Vi går i gang med det samme.</p>
          </div>
        </Phone>
      ) : null}

      {screen.name === "status" && statusNeed ? (
        <Phone time={time}>
          <Back onClick={() => setScreen({ name: "hjem" })} />
          <PhoneHeader
            kicker={
              <span>
                {whenLabel(statusNeed.start, state.now)} {span(statusNeed.start, statusNeed.end)} · {kindLabel(statusNeed.kind, true)}
              </span>
            }
            title={statusNeed.status === "filled" ? "Vagten er besat" : statusNeed.reopened ? "Vi finder en afløser" : "Vi er i gang"}
          />

          {statusNeed.status === "filled" ? (
            <Card className="flex-none rounded-[22px]">
              <div className="grid grid-cols-[46px_1fr] items-center gap-3 p-4">
                <Chip tone="green" className="size-[46px] text-[15px]">
                  {statusNeed.filledBy
                    ?.split(" ")
                    .map((part) => part[0])
                    .join("")}
                </Chip>
                <div>
                  <b className="text-[17px] font-semibold">
                    {shortName(statusNeed.filledBy)} kommer kl. {clock(statusNeed.start)}
                  </b>
                  <small className="block text-[13.5px] text-muted-foreground">{statusNeed.professionLong}. Kender jeres hus.</small>
                </div>
              </div>
            </Card>
          ) : (
            <p className="flex-none rounded-[22px] bg-card/70 px-4 py-3 text-[13.5px] text-muted-foreground">{statusNeed.reopened ? "Medarbejderen er blevet forhindret. Vi er i gang med at finde en afløser, og I får besked her." : "I får besked her, så snart en medarbejder har sagt ja."}</p>
          )}

          <Card className="flex-none rounded-[22px]">
            <CardHeader title="Det skete der" className="px-4 pb-2.5 pt-4" />
            <ol>
              {[
                { at: statusNeed.orderedAt, text: "Bestilling modtaget", sub: undefined as string | undefined },
                { at: statusNeed.orderedAt, text: `${asked(statusNeed.id)} medarbejdere er spurgt`, sub: "Alle kender huset" },
                ...(statusNeed.reopened ? [{ at: "", text: "Medarbejderen blev forhindret", sub: "Vagten blev straks tilbudt til andre" }] : []),
                ...(statusNeed.status === "filled" ? [{ at: statusNeed.filledAt ?? "", text: `${statusNeed.filledBy?.split(" ")[0]} har sagt ja`, sub: undefined }] : []),
              ].map((step, index) => (
                <li key={index} className="grid grid-cols-[46px_20px_1fr] gap-2 border-t border-line px-4 py-2.5">
                  <time className="text-muted-foreground">{step.at}</time>
                  <Check aria-hidden="true" className="mt-px size-[17px] text-success" />
                  <div>
                    {step.text}
                    {step.sub ? <small className="block text-[13px] text-muted-foreground">{step.sub}</small> : null}
                  </div>
                </li>
              ))}
            </ol>
          </Card>

          <div className="mt-auto grid gap-2 pb-1">
            <Button variant="pill" size="lg" onClick={() => toast("I det rigtige system åbner samtalen med Tilkaldt her.")}>
              Skriv til Tilkaldt
            </Button>
            <Button size="lg" onClick={() => setScreen({ name: "bestil" })}>
              Bestil en vagt mere
            </Button>
          </div>
        </Phone>
      ) : null}

      {screen.name === "timer" ? (
        <Phone time={time} tabs={tabBar("timer")}>
          <PhoneHeader kicker={PARTNER_PLACE} title="Timer til godkendelse" />

          {pending.length > 0 ? (
            <div className="grid flex-none gap-2">
              <Button size="lg" onClick={() => actions.approveHours("alle")}>
                Godkend alle {pending.length} vagter
              </Button>
              {pending.some((row) => row.deviation) && pending.some((row) => !row.deviation) ? (
                <Button variant="pill" size="lg" onClick={() => actions.approveHours("uden-afvigelse")}>
                  Godkend de {pending.filter((row) => !row.deviation).length} uden afvigelse
                </Button>
              ) : null}
              <p className="text-center text-[13px] text-muted-foreground">{hoursLabel(pending.reduce((sum, row) => sum + row.hours, 0))} i alt.</p>
            </div>
          ) : (
            <div className="flex flex-none items-center gap-3 rounded-[22px] bg-success-tint px-4 py-3 text-[13.5px] text-[#1c6b4a]">
              <CircleCheck aria-hidden="true" className="size-5 flex-none" />
              Alle timer er godkendt. De indgår i næste faktura.
            </div>
          )}

          <Card className="flex-none rounded-[22px]">
            {state.timesheets.map((row) => (
              <div key={row.id} className="border-t border-line first:border-t-0">
                <Row
                  className="border-t-0"
                  title={
                    <span>
                      {row.day} {row.time}
                    </span>
                  }
                  sub={row.worker}
                  side={
                    row.status === "godkendt" ? (
                      <span className="text-[13px] font-semibold text-success">Godkendt</span>
                    ) : (
                      <b className={cn("whitespace-nowrap font-semibold", row.deviation && "text-destructive")}>{hoursLabel(row.hours)}</b>
                    )
                  }
                />
                {row.deviation && row.status === "afventer" ? <p className="mx-4 mb-3 rounded-xl bg-destructive-tint px-3 py-2 text-[13px] font-medium text-destructive">{row.deviation}</p> : null}
              </div>
            ))}
          </Card>

        </Phone>
      ) : null}
    </PhoneStage>
  );
}

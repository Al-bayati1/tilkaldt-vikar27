import { useEffect, useState, type FormEvent } from "react";
import { ArrowUp, Bell, CircleCheck, Clock, Info, LogOut, MessageCircle, Phone as PhoneIcon, Settings, Sparkles, X } from "lucide-react";
import { Logo } from "@/components/Logo";
import { Badge, PhoneHeader, Row, Toggle } from "@/components/Phone";
import { ShiftChip } from "@/components/ShiftChip";
import { toast } from "@/components/Toast";
import { Button } from "@/components/ui/button";
import { Card, CardHeader } from "@/components/ui/card";
import { Chip } from "@/components/ui/chip";
import { calcPay, totalPay } from "@/lib/pay";
import { hoursLabel, kr, parseSpan, span } from "@/lib/time";
import { cn } from "@/lib/utils";
import { CONTACT, ME, NIGHT_NEED_ID, WHATS_NEW } from "@/prototype/data";
import { findNeed, unreadChat, unreadNotifications } from "@/prototype/logic";
import { actions } from "@/prototype/store";
import type { ProtoState, VikarSettings } from "@/prototype/types";
import { AvailabilityDays, AvailabilityLegend, Empty, LinkRow, type Go, type Screen } from "./parts";

const head = "px-4 pb-2.5 pt-4";

export function Timer({ state }: { state: ProtoState }) {
  const night = findNeed(state, NIGHT_NEED_ID)!;
  const { shiftDone, hoursConfirmed, handover } = state.vikar;
  const lines = calcPay(night.start, night.end);
  const rows = state.timesheets
    .filter((row) => row.worker === ME.short)
    .map((row) => {
      const { start, end } = parseSpan(row.time);
      return { ...row, pay: totalPay(calcPay(start, end)) };
    })
    .reverse();
  const hours = rows.reduce((sum, row) => sum + row.hours, 0);
  const pay = rows.reduce((sum, row) => sum + row.pay, 0);
  const approved = rows.filter((row) => row.status === "godkendt").length;

  return (
    <>
      <PhoneHeader kicker={`${hoursLabel(hours)} · ${kr(pay)} før skat`} title="Mine timer" />

      {shiftDone ? (
        <Card className="flex-none rounded-[22px]">
          <Row lead={<ShiftChip kind="nat" />} title={`Planlagt ${span(night.start, night.end)}`} sub={night.fullPlace} side={<b className="font-semibold">8 timer</b>} />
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
      ) : null}

      {shiftDone ? (
        <Card className="flex-none rounded-[22px]">
          <CardHeader title="Sådan er lønnen regnet ud" className={head} />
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
              <b className="text-[19px] font-semibold">{kr(totalPay(lines))}</b>
            </li>
          </ul>
        </Card>
      ) : null}

      {shiftDone ? (
        <Card className="flex-none rounded-[22px]">
          <CardHeader title="Hvordan var overleveringen?" className={head} />
          <div className="flex flex-wrap gap-2 px-4 pb-4 pt-0.5">
            {["God", "Mangelfuld", "Jeg fik ingen"].map((answer) => (
              <Button key={answer} variant="pill" onClick={() => actions.setHandover(answer)} aria-pressed={handover === answer} className={cn("px-3.5 py-2 text-[13.5px]", handover === answer && "border-secondary bg-secondary")}>
                {answer}
              </Button>
            ))}
          </div>
        </Card>
      ) : null}

      <Card className="flex-none rounded-[22px]">
        <CardHeader title="Seneste vagter" hint={`${approved} af ${rows.length} godkendt`} className={head} />
        {rows.map((row) => (
          <Row
            key={row.id}
            className="border-t"
            title={`${row.day} ${row.time}`}
            sub={`${hoursLabel(row.hours)} · ${kr(row.pay)} før skat`}
            side={row.status === "godkendt" ? <span className="text-[13px] font-semibold text-success">Godkendt</span> : <span className="text-[13px] text-muted-foreground">Afventer</span>}
          />
        ))}
      </Card>
      <p className="px-1 text-[13px] text-muted-foreground">Timerne godkendes af arbejdsstedet. Du får besked her i appen, når det sker.</p>
    </>
  );
}

export function Beskeder({ state }: { state: ProtoState }) {
  const [text, setText] = useState("");
  const unread = unreadChat(state, "vikar");
  // Beskederne er læst, når samtalen er åben.
  useEffect(() => {
    if (unread > 0) actions.readChat("vikar");
  }, [unread]);

  function send(event: FormEvent) {
    event.preventDefault();
    if (!text.trim()) return;
    actions.sendChat("vikar", text);
    setText("");
  }

  return (
    <>
      <PhoneHeader kicker="Samtale med kontoret" title="Beskeder" />
      <div className="grid flex-none gap-2.5">
        {state.vikar.chat.map((message, index) => (
          <div key={index} className={cn("max-w-[85%] rounded-[18px] px-3.5 py-2.5 text-[14px] shadow-soft", message.from === "vikar" ? "ml-auto bg-primary text-primary-foreground" : "bg-card")}>
            <div className={cn("mb-0.5 text-xs", message.from === "vikar" ? "text-white/75" : "text-muted-foreground")}>
              {message.from === "vikar" ? "Dig" : "Tilkaldt"} · {message.at}
            </div>
            {message.text}
          </div>
        ))}
      </div>
      <form onSubmit={send} className="sticky bottom-0 mt-auto flex flex-none items-center gap-2 rounded-full bg-card py-1.5 pl-4 pr-1.5 shadow-card">
        <input id="vikar-besked" aria-label="Skriv en besked" value={text} onChange={(event) => setText(event.target.value)} placeholder="Skriv til Tilkaldt …" className="min-w-0 flex-1 bg-transparent outline-none placeholder:text-muted-foreground" />
        <button type="submit" aria-label="Send besked" className="grid size-9 place-items-center rounded-full bg-primary text-white">
          <ArrowUp aria-hidden="true" className="size-[17px]" />
        </button>
      </form>
    </>
  );
}

export function Notifikationer({ state, go }: { state: ProtoState; go: Go }) {
  const unread = unreadNotifications(state);
  return (
    <>
      <PhoneHeader kicker={unread === 0 ? "Alt er læst" : `${unread} ulæste`} title="Notifikationer" />
      <Card className="flex-none rounded-[22px]">
        {state.vikar.notifications.length === 0 ? <Empty>Du har ingen notifikationer.</Empty> : null}
        {state.vikar.notifications.map((notification) => (
          <Row
            key={notification.id}
            onClick={() => {
              actions.readNotification(notification.id);
              if (notification.target === "tilbud") go({ name: "vagt", needId: NIGHT_NEED_ID });
              else if (notification.target) go({ name: notification.target });
            }}
            lead={<span className={cn("size-2.5 flex-none rounded-full", notification.read ? "bg-transparent" : "bg-primary")} />}
            title={notification.title}
            sub={notification.body}
            side={<span className="self-start whitespace-nowrap text-xs text-muted-foreground">{notification.at}</span>}
          />
        ))}
      </Card>
      {unread > 0 ? (
        <Button variant="pill" size="lg" className="flex-none" onClick={() => actions.readAllNotifications()}>
          Markér alle som læst
        </Button>
      ) : null}
    </>
  );
}

export function Kontakt({ go }: { go: Go }) {
  const call = () => toast("Prototype: her ringer telefonen op.");
  return (
    <>
      <PhoneHeader kicker="Tilkaldt" title="Kontakt" />
      <Card className="flex-none rounded-[22px]">
        <Row
          onClick={call}
          lead={
            <Chip tone="red">
              <PhoneIcon aria-hidden="true" />
            </Chip>
          }
          title={`Akutvagten · ${CONTACT.urgent}`}
          sub="Døgnet rundt. Sygdom og ændringer tæt på vagtstart"
        />
        <Row
          onClick={call}
          lead={
            <Chip tone="blue">
              <PhoneIcon aria-hidden="true" />
            </Chip>
          }
          title={`Kontoret · ${CONTACT.office}`}
          sub={CONTACT.officeHours}
        />
        <Row
          onClick={() => go({ name: "beskeder" })}
          lead={
            <Chip tone="green">
              <MessageCircle aria-hidden="true" />
            </Chip>
          }
          title="Skriv en besked"
          sub="Vi svarer i kontorets åbningstid"
        />
      </Card>
      <Card className="flex-none rounded-[22px] p-4 text-[13.5px] text-muted-foreground">
        <b className="mb-1 block font-semibold text-foreground">Hvis du bliver syg</b>
        Meld dig syg på vagten under Mine vagter. Så frigives vagten med det samme, og vi finder en afløser. Er der under to timer til vagtstart, så ring også til akutvagten.
      </Card>
    </>
  );
}

const settingRows: { key: keyof VikarSettings; title: string; sub: string }[] = [
  { key: "push", title: "Notifikationer på telefonen", sub: "Tilbud, ændringer og beskeder" },
  { key: "sms", title: "Sms ved akutte tilbud", sub: "Hvis du ikke har set notifikationen" },
  { key: "quiet", title: "Stilletid 22–07", sub: "Gælder ikke ændringer i dine egne vagter" },
  { key: "calendar", title: "Vis vagter i telefonens kalender", sub: "Dine vagter lægges i din egen kalender" },
];

export function Indstillinger({ state, go }: { state: ProtoState; go: Go }) {
  return (
    <>
      <PhoneHeader kicker={`${ME.name} · ${ME.professionLong}`} title="Indstillinger" />
      <Card className="flex-none rounded-[22px]">
        {settingRows.map((row) => (
          <Row key={row.key} title={row.title} sub={row.sub} side={<Toggle id={`setting-${row.key}`} label={row.title} checked={state.vikar.settings[row.key]} onChange={(value) => actions.setSetting(row.key, value)} />} />
        ))}
      </Card>
      <Card className="flex-none rounded-[22px]">
        <CardHeader title="Dine dokumenter" className={head} />
        <Row className="border-t" title="Førstehjælpsbevis" sub="Udløber 17. december" side={<span className="text-[13px] font-semibold text-destructive">Forny</span>} onClick={() => toast("I det rigtige system fotograferer og uploader du det nye bevis her.")} />
        <Row title="Autorisation som SSA" sub="Kontrolleret i Autorisationsregistret" side={<span className="text-[13px] font-semibold text-success">I orden</span>} />
        <Row title="Kursus i medicinhåndtering" sub="Gælder til marts 2027" side={<span className="text-[13px] font-semibold text-success">I orden</span>} />
      </Card>
      <Card className="flex-none rounded-[22px]">
        <LinkRow onClick={() => go({ name: "nyt" })}>Nyt i appen</LinkRow>
        <LinkRow onClick={() => go({ name: "kontakt" })}>Kontakt</LinkRow>
      </Card>
      <Button variant="pill" size="lg" className="flex-none" onClick={() => actions.setLoggedIn(false)}>
        <LogOut aria-hidden="true" className="size-4" />
        Log ud
      </Button>
    </>
  );
}

export function Nyt() {
  return (
    <>
      <PhoneHeader kicker="Version 1.0" title="Nyt i appen" />
      <Card className="flex-none rounded-[22px]">
        {WHATS_NEW.map((item) => (
          <Row
            key={item.title}
            lead={
              <Chip tone="purple">
                <Sparkles aria-hidden="true" />
              </Chip>
            }
            title={item.title}
            sub={item.body}
          />
        ))}
      </Card>
    </>
  );
}

export function Tilgaengelighed({ state }: { state: ProtoState }) {
  return (
    <>
      <PhoneHeader kicker="De næste fire uger" title="Tilgængelighed" />
      <Card className="grid flex-none gap-3 rounded-[22px] p-4">
        <AvailabilityDays state={state} from={0} count={28} />
        <AvailabilityLegend />
      </Card>
      <p className="px-1 text-[13px] text-muted-foreground">
        Tryk på en dag for at skifte. Melder du en dag optaget, fjernes du fra akutlisten den dag. Skriver du dig på akutlisten, regnes dagen som ledig.
      </p>
    </>
  );
}

export function Login() {
  return (
    <div className="m-auto grid w-full justify-items-center gap-5 px-4 text-center">
      <Logo className="text-[40px]" />
      <p className="text-muted-foreground">Du er logget ud.</p>
      <Button size="lg" className="w-full" onClick={() => actions.setLoggedIn(true)}>
        Log ind med MitID
      </Button>
      <p className="text-[13px] text-muted-foreground">I prototypen logger knappen dig blot ind igen.</p>
    </div>
  );
}

const menuItems: { screen: Screen; label: string; icon: typeof Bell; count?: "chat" | "notifications" }[] = [
  { screen: { name: "oversigt" }, label: "Oversigt", icon: Sparkles },
  { screen: { name: "ledige" }, label: "Vagter", icon: Clock },
  { screen: { name: "timer" }, label: "Mine timer", icon: Clock },
  { screen: { name: "beskeder" }, label: "Beskeder", icon: MessageCircle, count: "chat" },
  { screen: { name: "notifikationer" }, label: "Notifikationer", icon: Bell, count: "notifications" },
  { screen: { name: "kontakt" }, label: "Kontakt", icon: Info },
  { screen: { name: "indstillinger" }, label: "Indstillinger", icon: Settings },
];

/** Menuen med alle appens funktioner – samme punkter som i den nuværende vikarapp. */
export function Menu({ state, current, go, close }: { state: ProtoState; current: string; go: Go; close: () => void }) {
  const counts = { chat: unreadChat(state, "vikar"), notifications: unreadNotifications(state) };
  return (
    <div className="absolute inset-0 z-20 flex">
      <div className="flex w-[78%] flex-col bg-card shadow-card">
        <div className="bg-page-phone px-5 pb-4 pt-12">
          <div className="font-display text-[24px] font-semibold tracking-[-0.03em]">{ME.name}</div>
          <div className="text-[13px] text-muted-foreground">{ME.professionLong}</div>
        </div>
        <nav aria-label="Menu" className="flex-1 overflow-y-auto">
          {menuItems.map(({ screen, label, icon: Icon, count }) => (
            <button
              key={label}
              type="button"
              onClick={() => {
                go(screen);
                close();
              }}
              className={cn("flex w-full items-center gap-4 border-b border-line px-5 py-3.5 text-left text-[15px]", current === screen.name && "bg-secondary font-semibold")}
            >
              <Icon aria-hidden="true" className="size-[18px] stroke-[1.8] text-muted-foreground" />
              <span className="flex-1">{label}</span>
              {count && counts[count] > 0 ? <Badge>{counts[count]}</Badge> : null}
            </button>
          ))}
        </nav>
        <button
          type="button"
          onClick={() => {
            actions.setLoggedIn(false);
            close();
          }}
          className="flex items-center justify-center gap-2 border-t border-line py-4 font-semibold text-primary"
        >
          <LogOut aria-hidden="true" className="size-4" />
          Log ud
        </button>
      </div>
      <button type="button" aria-label="Luk menu" onClick={close} className="grid flex-1 place-items-start justify-end bg-foreground/30 p-3 pt-12">
        <X aria-hidden="true" className="size-6 text-white" />
      </button>
    </div>
  );
}

import { useState } from "react";
import { Bell, CalendarDays, Clock, House, MessageCircle, Search } from "lucide-react";
import { Badge, Phone, PhoneHeader, PhoneStage, TabBar, type Tab } from "@/components/Phone";
import { clock } from "@/lib/time";
import { ME, TODAY_LABEL, TOMORROW_LABEL } from "@/prototype/data";
import { unreadChat, unreadNotifications } from "@/prototype/logic";
import { useProto } from "@/prototype/store";
import { Beskeder, Indstillinger, Kontakt, Login, Menu, Notifikationer, Nyt, Tilgaengelighed, Timer } from "./vikar/Mere";
import { Oversigt } from "./vikar/Oversigt";
import { Interesse, Ledige, Mine, Vagt } from "./vikar/Vagter";
import { Back, type Screen } from "./vikar/parts";

const leads: Record<Screen["name"], string> = {
  oversigt: "Samme funktioner som i den nuværende app, samlet på én side.",
  ledige: "Kun vagter, vikaren er uddannet til. Reglerne viser, hvad der kan tages.",
  mine: "Kommende vagter. Herfra melder man sig også syg.",
  interesse: "Vagter, vikaren har vist interesse for. Disponenten ser dem med det samme.",
  vagt: "Sted, tid, løn og transport – og hvad man kan gøre ved vagten.",
  timer: "Timer bekræftes med ét tryk, og lønnen er forklaret.",
  beskeder: "Samtale med kontoret. Disponenten ser og svarer på sin skærm.",
  notifikationer: "Hver notifikation fører hen til det, den handler om.",
  kontakt: "Hvem man ringer til, og hvornår.",
  indstillinger: "Notifikationer, dokumenter og log ud.",
  nyt: "Hvad der er nyt i appen.",
  tilgaengelighed: "Tilgængelighed og akutliste hænger sammen.",
};

const roots = ["oversigt", "ledige", "mine", "timer", "beskeder"];

export default function VikarApp() {
  const state = useProto();
  const [stack, setStack] = useState<Screen[]>([{ name: "oversigt" }]);
  const [menuOpen, setMenuOpen] = useState(false);
  const screen = stack[stack.length - 1];
  const isRoot = roots.includes(screen.name);

  const go = (next: Screen) => setStack((current) => (roots.includes(next.name) ? [next] : [...current, next]));
  const back = () => setStack((current) => (current.length > 1 ? current.slice(0, -1) : [{ name: "oversigt" }]));

  const chat = unreadChat(state, "vikar");
  const notifications = unreadNotifications(state);
  const morning = state.vikar.shiftDone;
  const time = morning ? "07:02" : clock(state.now);

  const tabs: Tab[] = [
    { id: "oversigt", label: "Oversigt", icon: <House aria-hidden="true" /> },
    { id: "ledige", label: "Ledige", icon: <Search aria-hidden="true" /> },
    { id: "mine", label: "Mine vagter", icon: <CalendarDays aria-hidden="true" /> },
    { id: "timer", label: "Timer", icon: <Clock aria-hidden="true" /> },
    { id: "beskeder", label: "Beskeder", icon: <MessageCircle aria-hidden="true" />, badge: chat },
  ];

  if (!state.vikar.loggedIn) {
    return (
      <PhoneStage title="Vikarens app" lead="Log ud findes i menuen og under Indstillinger.">
        <Phone time={time}>
          <Login />
        </Phone>
      </PhoneStage>
    );
  }

  return (
    <PhoneStage title="Vikarens app" lead={leads[screen.name]}>
      <Phone
        time={time}
        tabs={<TabBar tabs={tabs} current={isRoot ? screen.name : ""} onSelect={(id) => go({ name: id } as Screen)} />}
        overlay={menuOpen ? <Menu state={state} current={screen.name} go={go} close={() => setMenuOpen(false)} /> : null}
      >
        <div className="flex flex-none items-center justify-between">
          {isRoot ? (
            <button type="button" aria-label="Åbn menu" onClick={() => setMenuOpen(true)} className="relative grid size-10 place-items-center rounded-full bg-card text-xs font-bold shadow-soft">
              {ME.initials}
              {chat + notifications > 0 ? <Badge className="absolute -right-1 -top-1">{chat + notifications}</Badge> : null}
            </button>
          ) : (
            <Back onClick={back} />
          )}
          <button type="button" aria-label="Notifikationer" onClick={() => go({ name: "notifikationer" })} className="relative grid size-10 place-items-center rounded-full bg-card shadow-soft">
            <Bell aria-hidden="true" className="size-[18px] stroke-[1.8]" />
            {notifications > 0 ? <Badge className="absolute -right-1 -top-1">{notifications}</Badge> : null}
          </button>
        </div>

        {screen.name === "oversigt" ? (
          <>
            <PhoneHeader kicker={morning ? TOMORROW_LABEL : TODAY_LABEL} title={`${morning ? "God morgen" : "God aften"}, ${ME.first}`} />
            <Oversigt state={state} go={go} />
          </>
        ) : null}
        {screen.name === "ledige" ? <Ledige state={state} go={go} /> : null}
        {screen.name === "mine" ? <Mine state={state} go={go} /> : null}
        {screen.name === "interesse" ? <Interesse state={state} go={go} /> : null}
        {screen.name === "vagt" ? <Vagt state={state} needId={screen.needId} go={go} /> : null}
        {screen.name === "timer" ? <Timer state={state} /> : null}
        {screen.name === "beskeder" ? <Beskeder state={state} /> : null}
        {screen.name === "notifikationer" ? <Notifikationer state={state} go={go} /> : null}
        {screen.name === "kontakt" ? <Kontakt go={go} /> : null}
        {screen.name === "indstillinger" ? <Indstillinger state={state} go={go} /> : null}
        {screen.name === "nyt" ? <Nyt /> : null}
        {screen.name === "tilgaengelighed" ? <Tilgaengelighed state={state} /> : null}
      </Phone>
    </PhoneStage>
  );
}

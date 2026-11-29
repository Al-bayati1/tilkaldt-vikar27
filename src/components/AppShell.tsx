import type { FormEvent, ReactNode } from "react";
import { NavLink } from "react-router-dom";
import { ArrowUp, Bell, Building2, CalendarClock, CalendarDays, ChartColumn, History, ListChecks, Mail, Plus, Route, Search, Sun, Users } from "lucide-react";
import { Assistant } from "@/components/Assistant";
import { Logo } from "@/components/Logo";
import { toast } from "@/components/Toast";
import { Button } from "@/components/ui/button";
import { Chip, Kbd, type ChipTone } from "@/components/ui/chip";
import { cn } from "@/lib/utils";

const NOT_BUILT = "Ikke en del af prototypen endnu.";

// Menuen er rollebaseret. Her vises den, som en disponent ser den.
const nav: { label: string; to?: string; tone: ChipTone; icon: typeof Sun }[] = [
  { label: "I dag", tone: "peach", icon: Sun },
  { label: "Bemanding", to: "/bemanding", tone: "rose", icon: CalendarClock },
  { label: "Vikarer", tone: "teal", icon: Users },
  { label: "Partnere", tone: "green", icon: Building2 },
  { label: "Indbakke", tone: "blue", icon: Mail },
  { label: "Indsigt", tone: "purple", icon: ChartColumn },
];

const subnav = [
  { label: "Behov", icon: ListChecks, here: true },
  { label: "Vagtplan", icon: CalendarDays },
  { label: "Indsatser", icon: Route },
  { label: "Besatte vagter", icon: History },
];

const itemClass = "flex items-center gap-2 whitespace-nowrap rounded-full py-[5px] pl-1.5 pr-3 text-sm font-medium text-lead";

export function AppShell({ children }: { children: ReactNode }) {
  function ask(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    event.currentTarget.reset();
    toast("Roberta er ikke koblet på i prototypen.");
  }

  return (
    <div className="min-h-screen bg-page pb-28">
      <header className="flex h-16 items-center gap-4 px-4 sm:px-8">
        <Logo />
        <nav aria-label="Hovedmenu" className="ml-2 flex h-12 min-w-0 items-center gap-0.5 overflow-x-auto rounded-full bg-warm px-[5px] shadow-soft lg:ml-8">
          {nav.map(({ label, to, tone, icon: Icon }) =>
            to ? (
              <NavLink key={label} to={to} className={({ isActive }) => cn(itemClass, isActive && "bg-secondary font-semibold text-foreground")}>
                <Chip tone={tone} className="size-7">
                  <Icon aria-hidden="true" />
                </Chip>
                {label}
              </NavLink>
            ) : (
              <button key={label} type="button" onClick={() => toast(NOT_BUILT)} className={cn(itemClass, "max-md:hidden")}>
                <Chip tone={tone} className="size-7">
                  <Icon aria-hidden="true" />
                </Chip>
                {label}
              </button>
            ),
          )}
        </nav>
        <div className="ml-auto flex items-center gap-2">
          <button type="button" onClick={() => toast(NOT_BUILT)} className="flex h-10 w-[216px] items-center gap-2.5 rounded-full bg-warm pl-3.5 pr-2 text-muted-foreground shadow-soft max-xl:hidden">
            <Search aria-hidden="true" className="size-4 text-foreground" />
            Søg eller gå til …<Kbd className="ml-auto">Ctrl K</Kbd>
          </button>
          <Assistant className="mx-1 size-7 max-sm:hidden" />
          <button type="button" aria-label="Notifikationer" onClick={() => toast(NOT_BUILT)} className="grid size-[38px] place-items-center rounded-full bg-card max-sm:hidden">
            <Bell aria-hidden="true" className="size-4" />
          </button>
          <Button onClick={() => toast(NOT_BUILT)} className="max-lg:hidden">
            <Plus aria-hidden="true" className="size-4" />
            Opret ny
          </Button>
          <span className="grid size-10 place-items-center rounded-full bg-secondary text-xs font-bold">LN</span>
        </div>
      </header>

      <nav aria-label="Bemanding" className="flex gap-1.5 overflow-x-auto px-4 md:justify-center">
        {subnav.map(({ label, icon: Icon, here }) => (
          <button
            key={label}
            type="button"
            onClick={() => (here ? undefined : toast(NOT_BUILT))}
            aria-current={here ? "page" : undefined}
            className={cn("flex items-center gap-2 whitespace-nowrap rounded-full px-3.5 py-2 font-medium text-[#5b5d63]", here && "bg-card font-semibold text-foreground shadow-soft")}
          >
            <Icon aria-hidden="true" className="size-[15px]" />
            {label}
          </button>
        ))}
      </nav>

      <main className="mx-auto w-full max-w-[1232px] px-4">{children}</main>

      <form onSubmit={ask} className="fixed bottom-6 left-1/2 z-30 flex h-12 w-[384px] max-w-[calc(100vw-2rem)] -translate-x-1/2 items-center gap-3 rounded-full bg-card pl-[9px] pr-[7px] shadow-card">
        <Assistant />
        <input
          id="ask-roberta"
          aria-label="Spørg Roberta"
          placeholder="Spørg Roberta eller giv en opgave …"
          className="min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-muted-foreground"
        />
        <button type="submit" aria-label="Send til Roberta" className="grid size-9 place-items-center rounded-full bg-primary-soft text-white">
          <ArrowUp aria-hidden="true" className="size-[17px]" />
        </button>
      </form>
    </div>
  );
}

import type { ReactNode } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Row } from "@/components/Phone";
import { ShiftChip, kindLabel } from "@/components/ShiftChip";
import { calcPay, totalPay } from "@/lib/pay";
import { dateShort, kr, weekday } from "@/lib/time";
import { cn } from "@/lib/utils";
import { AKUT_SLOTS, akutKey, shiftInSlot, shiftOptions, shiftTitle } from "@/prototype/logic";
import { actions } from "@/prototype/store";
import type { AkutSlot, Need, ProtoState } from "@/prototype/types";

export type Screen =
  | { name: "oversigt" | "ledige" | "mine" | "interesse" | "timer" | "beskeder" | "notifikationer" | "kontakt" | "indstillinger" | "nyt" | "tilgaengelighed" }
  | { name: "vagt"; needId: string };

export type Go = (screen: Screen) => void;

export function payFor(need: Need): number {
  return totalPay(calcPay(need.start, need.end));
}

export function Back({ onClick }: { onClick: () => void }) {
  return (
    <button type="button" onClick={onClick} className="-mb-1 flex items-center gap-1 self-start rounded-full py-1 pl-1 pr-3 text-[13px] font-semibold text-muted-foreground">
      <ChevronLeft aria-hidden="true" className="size-4" />
      Tilbage
    </button>
  );
}

/** Linket nederst i et kort, fx »Se alle mine vagter«. */
export function LinkRow({ children, onClick }: { children: ReactNode; onClick: () => void }) {
  return (
    <button type="button" onClick={onClick} className="flex w-full items-center justify-between border-t border-line px-4 py-3 text-left font-semibold hover:bg-accent">
      {children}
      <ChevronRight aria-hidden="true" className="size-4 text-faint" />
    </button>
  );
}

export function Empty({ children }: { children: ReactNode }) {
  return <p className="border-t border-line px-4 py-3 text-[13.5px] text-muted-foreground">{children}</p>;
}

/** En vagt i en liste. Højre side viser, hvad vikaren kan gøre – eller hvorfor ikke. */
export function ShiftRow({ state, need, go, mine }: { state: ProtoState; need: Need; go: Go; mine?: boolean }) {
  const options = shiftOptions(state, need);
  let side: ReactNode = <ChevronRight aria-hidden="true" className="size-4 text-faint" />;
  if (!mine) {
    if (options.offered) side = <span className="text-[13px] font-semibold text-destructive">Tilbud</span>;
    else if (options.interested) side = <span className="text-[13px] font-semibold text-primary">Interesse vist</span>;
    else if (options.blocked) side = <span className="text-[13px] text-muted-foreground">Kan ikke tages</span>;
  }
  return (
    <Row
      className="border-t"
      onClick={() => go({ name: "vagt", needId: need.id })}
      lead={<ShiftChip kind={need.kind} />}
      title={shiftTitle(state, need)}
      sub={`${need.fullPlace} · ${kindLabel(need.kind)}${mine ? "" : ` · ${kr(payFor(need))}`}`}
      side={side}
    />
  );
}

const SLOT_LABEL: Record<AkutSlot, string> = { dag: "Dag", aften: "Aften", nat: "Nat" };

/** Akutlisten for de næste syv dage, fordelt på dag, aften og nat. */
export function AkutGrid({ state }: { state: ProtoState }) {
  const days = Array.from({ length: 7 }, (_, day) => day);
  return (
    <div className="grid grid-cols-7 gap-1 px-4 pb-4">
      {days.map((day) => (
        <div key={day} className="grid gap-1">
          <div className="rounded-lg py-1 text-center text-[11px] leading-tight text-muted-foreground">
            <b className="block font-semibold text-foreground">{weekday(day, true)}</b>
            {dateShort(day)}
          </div>
          {AKUT_SLOTS.map((slot) => {
            const on = Boolean(state.vikar.akut[akutKey(day, slot)]);
            const busy = shiftInSlot(state, day, slot);
            return (
              <button
                key={slot}
                type="button"
                disabled={Boolean(busy)}
                aria-pressed={on}
                aria-label={`${weekday(day)} ${SLOT_LABEL[slot].toLowerCase()}${busy ? ": du har en vagt" : ""}`}
                onClick={() => actions.toggleAkut(day, slot)}
                className={cn(
                  "rounded-lg border py-1.5 text-[11px] font-semibold",
                  on ? "border-primary bg-primary text-primary-foreground" : "border-border bg-card",
                  busy && "border-line bg-muted text-faint",
                )}
              >
                {busy ? "Vagt" : SLOT_LABEL[slot]}
              </button>
            );
          })}
        </div>
      ))}
    </div>
  );
}

/** Tilgængelighed pr. dag. Et tryk skifter mellem ikke angivet, ledig og optaget. */
export function AvailabilityDays({ state, from, count }: { state: ProtoState; from: number; count: number }) {
  const days = Array.from({ length: count }, (_, index) => from + index);
  return (
    <div className="grid grid-cols-7 gap-1">
      {days.map((day) => {
        const value = state.vikar.availability[day];
        return (
          <button
            key={day}
            type="button"
            onClick={() => actions.cycleAvailability(day)}
            aria-label={`${weekday(day)} ${dateShort(day)}: ${value ?? "ikke angivet"}`}
            className={cn(
              "rounded-lg border py-1.5 text-center text-[11px] leading-tight",
              value === "ledig" && "border-success-tint bg-success-tint text-[#1c6b4a]",
              value === "optaget" && "border-destructive-tint bg-destructive-tint text-destructive",
              value === undefined && "border-border bg-card text-muted-foreground",
            )}
          >
            <b className="block font-semibold">{weekday(day, true)}</b>
            {dateShort(day)}
          </button>
        );
      })}
    </div>
  );
}

export function AvailabilityLegend() {
  return (
    <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-muted-foreground">
      <span className="flex items-center gap-1.5">
        <i className="size-2.5 rounded-full bg-[#7fcfa6]" />
        Ledig
      </span>
      <span className="flex items-center gap-1.5">
        <i className="size-2.5 rounded-full bg-[#e3a0a6]" />
        Optaget
      </span>
      <span className="flex items-center gap-1.5">
        <i className="size-2.5 rounded-full border border-border bg-card" />
        Ikke angivet
      </span>
    </div>
  );
}

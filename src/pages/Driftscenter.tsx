import { useEffect, useState } from "react";
import { Assistant } from "@/components/Assistant";
import { dayGradient } from "@/components/DayBand";
import { Logo } from "@/components/Logo";
import { ShiftChip, kindLabel } from "@/components/ShiftChip";
import { Card } from "@/components/ui/card";
import { clock, untilShort } from "@/lib/time";
import { cn } from "@/lib/utils";
import { NIGHT_NEED_ID, TODAY_LABEL } from "@/prototype/data";
import { useProto } from "@/prototype/store";

// Opdigtede tal: planlagte pladser pr. time fra kl. 19 i dag til kl. 18 i morgen.
const FIRST_HOUR = 19;
const PLANNED = [42, 42, 41, 40, 31, 30, 30, 30, 30, 30, 30, 31, 52, 54, 55, 55, 54, 54, 53, 52, 44, 44, 43, 43];
const SCALE_MAX = 60;

/** Skalerer den faste skærm på 1920 × 1080 til vinduet, som på en TV-skærm. */
function useFit() {
  const [scale, setScale] = useState(1);
  useEffect(() => {
    const fit = () => setScale(Math.min(window.innerWidth / 1920, window.innerHeight / 1080));
    fit();
    window.addEventListener("resize", fit);
    return () => window.removeEventListener("resize", fit);
  }, []);
  return scale;
}

export default function Driftscenter() {
  const state = useProto();
  const scale = useFit();
  const open = state.needs.filter((n) => n.status === "open" && n.start < state.now + 1440).sort((a, b) => a.start - b.start || b.risk - a.risk);
  const filledPercent = Math.round(((state.totalShiftsToday - open.length) / state.totalShiftsToday) * 100);
  const night = state.needs.find((n) => n.id === NIGHT_NEED_ID);

  const columns = PLANNED.map((planned, index) => {
    const from = (FIRST_HOUR + index) * 60;
    const missing = open.filter((n) => n.start <= from && n.end > from).length;
    return { hour: clock(from).slice(0, 2), filled: planned - missing, missing };
  });

  const notes = [
    night?.status === "filled" && !night.reopened ? `Nattevagten i område ${night.area} blev besat ${untilShort(18 * 60 + 42, toMinutes(night.filledAt))} efter bestillingen.` : night?.reopened && night.status === "open" ? `Nattevagten i område ${night.area} er frigivet igen. Erstatning er startet.` : "Weekenden i uge 50 har 9 åbne nattevagter.",
    "3 børneattester udløber inden for 14 dage.",
    "Akutte bestillinger ligger 30 % over en normal tirsdag.",
  ];

  return (
    <div className="h-screen w-screen overflow-hidden bg-[#eef3f8]">
      <div
        className="grid h-[1080px] w-[1920px] origin-top-left grid-rows-[auto_auto_1fr_auto] gap-6 bg-page px-12 pb-[26px] pt-[34px]"
        style={{ transform: `scale(${scale})` }}
      >
        <header className="flex items-center justify-between">
          <div className="flex items-center gap-[18px]">
            <Logo className="text-[42px]" />
            <span className="text-2xl font-medium text-lead">Driftscenter</span>
          </div>
          <div className="flex items-center gap-[22px] text-2xl text-lead">
            {TODAY_LABEL}
            <time className="font-display text-[62px] font-semibold leading-none tracking-[-0.035em] text-foreground">{clock(state.now)}</time>
            <span className="flex items-center gap-2.5 rounded-full bg-card px-[18px] py-[9px] text-xl font-medium shadow-soft">
              <span className="size-[11px] rounded-full bg-[#2fa46f]" />
              Opdateres løbende
            </span>
          </div>
        </header>

        <Card className="grid grid-cols-4 rounded-[30px]">
          {[
            [String(state.totalShiftsToday), "vagter i dag", false],
            [`${filledPercent} %`, "er bemandet", false],
            [String(open.length), open.length === 1 ? "mangler en medarbejder" : "mangler en medarbejder", open.length > 0],
            ["43", "er på arbejde lige nu", false],
          ].map(([value, label, alert]) => (
            <div key={label as string} className="border-l border-line px-8 pb-5 pt-[18px] first:border-l-0">
              <b className={cn("block font-display text-[82px] font-semibold leading-none tracking-[-0.04em]", alert && "text-destructive")}>{value}</b>
              <span className="text-[25px] text-muted-foreground">{label}</span>
            </div>
          ))}
        </Card>

        <div className="grid min-h-0 grid-cols-[1.5fr_1fr] gap-6">
          <Card className="flex min-h-0 flex-col rounded-[30px]">
            <div className="flex items-center justify-between px-[30px] pb-4 pt-6">
              <h2 className="font-display text-[30px] font-semibold tracking-[-0.02em]">De næste 24 timer</h2>
              <div className="flex gap-6 text-xl text-muted-foreground">
                <span className="flex items-center gap-2.5">
                  <i className="size-[15px] rounded bg-primary-soft" />
                  Bemandet
                </span>
                <span className="flex items-center gap-2.5">
                  <i className="size-[15px] rounded bg-[#e2606b]" />
                  Mangler
                </span>
              </div>
            </div>
            <div className="relative mx-[30px] flex-1 overflow-hidden rounded-[18px]">
              <div className="absolute inset-0 opacity-45" style={{ background: dayGradient(FIRST_HOUR * 60) }} />
              <div className="absolute inset-0 bg-white/50" />
              <span className="absolute left-[1.3%] top-3 text-xl font-semibold text-[#8f4318]">Aften</span>
              <span className="absolute left-[17.9%] top-3 text-xl font-semibold text-[#4f3cab]">Nat</span>
              <span className="absolute left-[51.2%] top-3 text-xl font-semibold text-[#7a5510]">Dag, onsdag</span>
              <span className="absolute left-[84.5%] top-3 text-xl font-semibold text-[#8f4318]">Aften</span>
              <div className="relative grid h-full grid-cols-[repeat(24,1fr)] items-end gap-[7px] px-3 pt-11">
                {columns.map((column, index) => (
                  <div key={index} className="flex h-full flex-col justify-end">
                    {column.missing > 0 ? <span className="mb-[3px] rounded-t-md bg-[#e2606b]" style={{ height: `${(column.missing / SCALE_MAX) * 100}%` }} /> : null}
                    <span className={cn("bg-primary-soft", column.missing > 0 ? "" : "rounded-t-md")} style={{ height: `${(column.filled / SCALE_MAX) * 100}%` }} />
                  </div>
                ))}
              </div>
            </div>
            <div className="mx-[30px] grid grid-cols-[repeat(24,1fr)] gap-[7px] px-3 pb-[22px] pt-2.5 text-center text-[19px] text-muted-foreground">
              {columns.map((column, index) => (
                <span key={index}>{column.hour}</span>
              ))}
            </div>
          </Card>

          <div className="grid min-h-0 grid-rows-[auto_1fr] gap-6">
            <Card className="rounded-[30px]">
              <h2 className="px-[30px] pb-4 pt-6 font-display text-[30px] font-semibold tracking-[-0.02em]">Kræver handling</h2>
              {open.length === 0 ? (
                <p className="border-t border-line px-[30px] py-5 text-2xl text-muted-foreground">Alle vagter det næste døgn er besat.</p>
              ) : (
                <ul>
                  {open.slice(0, 3).map((need) => {
                    const out = (state.candidates[need.id] ?? []).filter((c) => c.state === "sendt" || c.state === "set").length;
                    return (
                      <li key={need.id} className="grid grid-cols-[52px_104px_1fr_auto] items-center gap-[18px] border-t border-line px-[30px] py-[11px] text-2xl">
                        <ShiftChip kind={need.kind} className="size-[52px] [&>svg]:size-[26px]" />
                        <time className="font-display text-[34px] font-semibold tracking-[-0.03em]">{clock(need.start)}</time>
                        <div>
                          <b className="font-semibold">
                            {need.profession}, område {need.area}
                          </b>
                          <small className="block text-xl text-muted-foreground">
                            {kindLabel(need.kind)} · {need.seats ?? `Tilbud ude hos ${out}`}
                          </small>
                        </div>
                        <em className="font-semibold not-italic text-destructive">{untilShort(state.now, need.start)}</em>
                      </li>
                    );
                  })}
                </ul>
              )}
              {open.length > 3 ? <p className="border-t border-line px-[30px] pb-5 pt-3 text-xl text-muted-foreground">{open.length - 3} mere venter med lavere risiko.</p> : null}
            </Card>

            <Card className="rounded-[30px]">
              <div className="flex items-center gap-4 px-[30px] pb-4 pt-6">
                <Assistant className="size-10 text-lg" />
                <h2 className="font-display text-[30px] font-semibold tracking-[-0.02em]">Roberta bemærker</h2>
              </div>
              <ul className="text-[23px] leading-[1.32]">
                {notes.map((note) => (
                  <li key={note} className="border-t border-line px-[30px] py-3">
                    {note}
                  </li>
                ))}
              </ul>
            </Card>
          </div>
        </div>

        <footer className="flex items-center justify-between text-xl text-muted-foreground">
          <div className="flex gap-1.5 whitespace-nowrap">
            {["Nu", "Kræver handling", "Kommende", "Advarsler", "Udvikling"].map((scene, index) => (
              <span key={scene} className={cn("rounded-full px-5 py-[9px] font-medium", index === 0 && "bg-card font-semibold text-foreground shadow-soft")}>
                {scene}
              </span>
            ))}
          </div>
          <div>Viser kun tal og område. Prototype med opdigtede tal.</div>
        </footer>
      </div>
    </div>
  );
}

function toMinutes(time?: string): number {
  if (!time) return 0;
  const [hours, minutes] = time.split(":").map(Number);
  return hours * 60 + minutes;
}

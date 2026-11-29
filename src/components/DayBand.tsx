import { MINUTES_PER_DAY, clock } from "@/lib/time";
import { cn } from "@/lib/utils";

const COLORS = { dag: "#f6df8e", aften: "#f9c8a8", nat: "#cdc3f4" } as const;
const BOUNDARIES = [7 * 60, 15 * 60, 23 * 60];

function partOfDay(minute: number): keyof typeof COLORS {
  const m = ((minute % MINUTES_PER_DAY) + MINUTES_PER_DAY) % MINUTES_PER_DAY;
  if (m >= 7 * 60 && m < 15 * 60) return "dag";
  if (m >= 15 * 60 && m < 23 * 60) return "aften";
  return "nat";
}

/** Baggrunden for et døgn fra `from`: gul for dag, fersken for aften og lilla for nat. */
export function dayGradient(from: number): string {
  const cuts = [from];
  const firstDay = Math.floor(from / MINUTES_PER_DAY);
  for (let day = firstDay - 1; day <= firstDay + 2; day++) {
    for (const boundary of BOUNDARIES) {
      const t = day * MINUTES_PER_DAY + boundary;
      if (t > from && t < from + MINUTES_PER_DAY) cuts.push(t);
    }
  }
  cuts.sort((a, b) => a - b);
  cuts.push(from + MINUTES_PER_DAY);
  const stops: string[] = [];
  for (let i = 0; i < cuts.length - 1; i++) {
    const a = ((cuts[i] - from) / MINUTES_PER_DAY) * 100;
    const b = ((cuts[i + 1] - from) / MINUTES_PER_DAY) * 100;
    stops.push(`${COLORS[partOfDay(cuts[i])]} ${a.toFixed(2)}% ${b.toFixed(2)}%`);
  }
  return `linear-gradient(90deg, ${stops.join(", ")})`;
}

type Props = {
  /** Båndets venstre kant i minutter fra midnat. Båndet dækker 24 timer. */
  from: number;
  start: number;
  end: number;
  now?: number;
  ticks?: number;
  size?: "sm" | "md";
  className?: string;
};

/** Døgnbåndet viser, hvor på døgnet en vagt ligger, og hvor langt der er til start. */
export function DayBand({ from, start, end, now, ticks, size = "md", className }: Props) {
  const left = Math.max(0, ((start - from) / MINUTES_PER_DAY) * 100);
  const right = Math.min(100, ((end - from) / MINUTES_PER_DAY) * 100);
  const nowAt = now === undefined ? null : ((now - from) / MINUTES_PER_DAY) * 100;
  return (
    <div className={className}>
      <div
        role="img"
        aria-label={`Vagten ligger ${clock(start)}–${clock(end)}`}
        className={cn("relative rounded-full", size === "md" ? "h-3" : "h-2.5")}
        style={{ background: dayGradient(from) }}
      >
        {nowAt !== null && nowAt >= 0 && nowAt <= 100 ? (
          <span className="absolute -bottom-[7px] -top-[7px] w-0.5 rounded-full bg-assistant" style={{ left: `${nowAt}%` }} />
        ) : null}
        <span
          className={cn("absolute rounded-lg bg-foreground shadow-[0_0_0_2px_#fff]", size === "md" ? "-bottom-1 -top-1" : "-bottom-[3px] -top-[3px]")}
          style={{ left: `${left}%`, width: `${Math.max(0, right - left)}%` }}
        />
      </div>
      {ticks ? (
        <div className="mt-[9px] flex justify-between text-xs text-faint">
          {Array.from({ length: ticks + 1 }, (_, i) => (
            <span key={i}>{clock(from + (i * MINUTES_PER_DAY) / ticks).slice(0, 2)}</span>
          ))}
        </div>
      ) : null}
    </div>
  );
}

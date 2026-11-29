import { cn } from "@/lib/utils";

/** Risikoen for, at en vagt ikke bliver besat i tide. */
export function Risk({ value, label, wide }: { value: number; label?: string; wide?: boolean }) {
  const level = value >= 60 ? "high" : value >= 30 ? "mid" : "low";
  return (
    <span
      className={cn(
        "inline-flex items-center gap-[7px] whitespace-nowrap text-[12.5px] font-semibold",
        level === "high" ? "text-destructive" : level === "mid" ? "text-[#7a5510]" : "text-muted-foreground",
      )}
    >
      {label}
      <span className={cn("block h-1.5 overflow-hidden rounded-full bg-line", wide ? "w-[90px]" : "w-10")}>
        <span
          className={cn("block h-full rounded-full", level === "high" ? "bg-destructive" : level === "mid" ? "bg-[#d39a1c]" : "bg-faint")}
          style={{ width: `${value}%` }}
        />
      </span>
      {value} %
    </span>
  );
}

import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export type ChipTone = "plain" | "peach" | "yellow" | "purple" | "green" | "blue" | "red" | "rose" | "teal" | "stripes";

const tones: Record<ChipTone, string> = {
  plain: "bg-secondary text-foreground",
  peach: "bg-[#ffe8da] text-[#8f4318]",
  yellow: "bg-[#fbf0c9] text-[#7a5510]",
  purple: "bg-[#ece8fb] text-[#4f3cab]",
  green: "bg-success-tint text-[#1c6b4a]",
  blue: "bg-[#e1eeff] text-primary",
  red: "bg-destructive-tint text-destructive",
  rose: "bg-[#fde3ea] text-[#a12a52]",
  teal: "bg-[#dcf2f3] text-[#0f6a73]",
  stripes: "bg-stripes text-[#4f3cab]",
};

/** Rund ikon- eller initialmarkør, som i CRM'ets lister og menu. */
export function Chip({ tone = "plain", className, children }: { tone?: ChipTone; className?: string; children: ReactNode }) {
  return (
    <span className={cn("grid size-8 flex-none place-items-center rounded-full text-xs font-bold [&>svg]:size-4 [&>svg]:stroke-[1.8]", tones[tone], className)}>
      {children}
    </span>
  );
}

export function Kbd({ className, children }: { className?: string; children: ReactNode }) {
  return <kbd className={cn("rounded-md bg-kbd px-[7px] py-0.5 font-sans text-[11.5px] font-semibold text-faint", className)}>{children}</kbd>;
}

export function Tag({ children }: { children: ReactNode }) {
  return <span className="rounded-full bg-kbd px-2.5 py-1 text-[12.5px] font-medium text-muted-foreground">{children}</span>;
}

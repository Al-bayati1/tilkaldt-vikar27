import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/** Rammen om mobilskærmene. På en rigtig telefon fylder appen hele skærmen uden ramme. */
export function PhoneStage({ title, lead, children }: { title: string; lead: string; children: ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col items-center bg-[#f4f6fa] px-4 pb-24 pt-8 max-[480px]:p-0">
      <div className="mb-4 w-[390px] max-w-full max-[480px]:hidden">
        <h1 className="font-display text-[21px] font-semibold tracking-[-0.02em]">{title}</h1>
        <p className="text-muted-foreground">{lead}</p>
      </div>
      {children}
    </div>
  );
}

export function Phone({ time, tabs, children }: { time: string; tabs?: ReactNode; children: ReactNode }) {
  return (
    <div className="relative flex h-[812px] w-[390px] max-w-full flex-col overflow-hidden rounded-[46px] border-[9px] border-foreground bg-page-phone text-[15px] max-[480px]:h-[100dvh] max-[480px]:w-full max-[480px]:rounded-none max-[480px]:border-0">
      <div className="flex justify-between px-7 pb-1 pt-[13px] text-sm font-semibold">
        <span>{time}</span>
        <span>5G</span>
      </div>
      <div className={cn("flex min-h-0 flex-1 flex-col gap-3 overflow-y-auto px-4 pt-3", tabs ? "pb-[92px]" : "pb-5")}>{children}</div>
      {tabs}
    </div>
  );
}

export function PhoneHeader({ kicker, title, kickerClassName }: { kicker: ReactNode; title: ReactNode; kickerClassName?: string }) {
  return (
    <div className="px-1">
      <div className={cn("text-[13px] text-[#5b5d63]", kickerClassName)}>{kicker}</div>
      <h1 className="font-display text-[30px] font-semibold leading-[1.1] tracking-[-0.035em]">{title}</h1>
    </div>
  );
}

export type Tab = { id: string; label: string; icon: ReactNode };

export function TabBar({ tabs, current, onSelect }: { tabs: Tab[]; current: string; onSelect: (id: string) => void }) {
  return (
    <nav
      aria-label="Appmenu"
      className="absolute inset-x-3.5 bottom-4 grid h-[58px] items-center rounded-full bg-warm px-1.5 shadow-card"
      style={{ gridTemplateColumns: `repeat(${tabs.length}, 1fr)` }}
    >
      {tabs.map((tab) => (
        <button
          key={tab.id}
          type="button"
          onClick={() => onSelect(tab.id)}
          aria-current={tab.id === current ? "page" : undefined}
          className={cn(
            "grid justify-items-center gap-0.5 rounded-full py-1.5 text-[11.5px] font-medium text-muted-foreground [&>svg]:size-[18px] [&>svg]:stroke-[1.8]",
            tab.id === current && "bg-secondary font-semibold text-foreground",
          )}
        >
          {tab.icon}
          {tab.label}
        </button>
      ))}
    </nav>
  );
}

/** En række i et kort på telefonen. */
export function Row({ lead, title, sub, side, onClick, className }: { lead?: ReactNode; title: ReactNode; sub?: ReactNode; side?: ReactNode; onClick?: () => void; className?: string }) {
  const content = (
    <>
      {lead}
      <span className="min-w-0 flex-1 text-left">
        <span className="block font-semibold">{title}</span>
        {sub ? <span className="block text-[13px] text-muted-foreground">{sub}</span> : null}
      </span>
      {side}
    </>
  );
  const classes = cn("flex w-full items-center gap-3 border-t border-line px-4 py-[11px] first:border-t-0", className);
  return onClick ? (
    <button type="button" onClick={onClick} className={cn(classes, "hover:bg-accent")}>
      {content}
    </button>
  ) : (
    <div className={classes}>{content}</div>
  );
}

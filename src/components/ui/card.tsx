import { forwardRef, type HTMLAttributes, type ReactNode } from "react";
import { cn } from "@/lib/utils";

export const Card = forwardRef<HTMLElement, HTMLAttributes<HTMLElement>>(({ className, ...props }, ref) => (
  <section ref={ref} className={cn("overflow-hidden rounded-3xl bg-card text-card-foreground shadow-card", className)} {...props} />
));
Card.displayName = "Card";

export function CardHeader({ title, hint, className }: { title: ReactNode; hint?: ReactNode; className?: string }) {
  return (
    <div className={cn("flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 px-5 pb-3.5 pt-[22px]", className)}>
      <h2 className="font-display text-[18.5px] font-semibold tracking-[-0.02em]">{title}</h2>
      {hint ? <div className="text-xs text-muted-foreground">{hint}</div> : null}
    </div>
  );
}

/** Gruppeoverskrift inde i et kort, fx »I nat 2«. */
export function GroupLabel({ children, count, className }: { children: ReactNode; count?: number; className?: string }) {
  return (
    <div className={cn("flex items-baseline gap-2 border-t border-line px-5 pb-1 pt-[15px] font-semibold", className)}>
      {children}
      {count !== undefined ? <span className="font-normal text-muted-foreground">{count}</span> : null}
    </div>
  );
}

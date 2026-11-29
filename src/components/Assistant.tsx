import { cn } from "@/lib/utils";

/** Roberta – assistenten fra CRM'et. */
export function Assistant({ className }: { className?: string }) {
  return (
    <span
      aria-label="Roberta"
      className={cn("grid size-[30px] flex-none place-items-center rounded-full bg-assistant text-[13px] font-bold text-white shadow-[0_0_0_3px_#fff6f1]", className)}
    >
      R
    </span>
  );
}

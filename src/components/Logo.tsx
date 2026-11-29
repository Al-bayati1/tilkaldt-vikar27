import { cn } from "@/lib/utils";

/** Efterligning af Tilkaldts logo. Skal erstattes af den rigtige logofil. */
export function Logo({ className }: { className?: string }) {
  return (
    <span className={cn("inline-flex items-center font-display text-[29px] font-extrabold leading-none tracking-[-0.045em]", className)} aria-label="Tilkaldt">
      <span aria-hidden="true">Tilk</span>
      <span aria-hidden="true" className="relative -mx-[0.07em] inline-grid size-[0.97em] place-items-center">
        <svg viewBox="0 0 24 24" className="absolute inset-0 size-full fill-[#e5252d] stroke-[#e5252d]">
          <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
        </svg>
        <span className="relative -top-px text-[0.59em]">a</span>
      </span>
      <span aria-hidden="true">ldt</span>
    </span>
  );
}

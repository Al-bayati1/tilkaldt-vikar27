import type { ButtonHTMLAttributes } from "react";
import { cn } from "@/lib/utils";

type Props = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "pill";
  size?: "sm" | "md" | "lg";
};

const sizes = {
  primary: { sm: "px-4 py-[7px] text-[12.5px]", md: "px-[18px] py-2.5 text-sm", lg: "px-5 py-3 text-[15px]" },
  pill: { sm: "px-[13px] py-[7px] text-[12.5px]", md: "px-4 py-2.5 text-sm", lg: "px-5 py-3 text-[15px]" },
};

/** Blå hovedknap eller hvid pilleknap – de to knaptyper i CRM'et. */
export function Button({ variant = "primary", size = "md", className, type = "button", ...props }: Props) {
  return (
    <button
      type={type}
      className={cn(
        "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full font-semibold transition-colors disabled:opacity-50",
        variant === "primary" ? "bg-primary text-primary-foreground hover:bg-primary/90" : "border border-border bg-card hover:bg-accent",
        sizes[variant][size],
        className,
      )}
      {...props}
    />
  );
}

import { NavLink, useLocation } from "react-router-dom";
import { Building2, Headset, RotateCcw, Smartphone, Tv } from "lucide-react";
import { toast } from "@/components/Toast";
import { cn } from "@/lib/utils";
import { actions } from "@/prototype/store";

const views = [
  { to: "/bemanding", label: "Disponent", icon: Headset },
  { to: "/vikar", label: "Vikar", icon: Smartphone },
  { to: "/partner", label: "Partner", icon: Building2 },
  { to: "/driftscenter", label: "Driftscenter", icon: Tv },
];

/** Skifter mellem prototypens fire sider. Er ikke en del af produktet. */
export function PrototypeBar() {
  const { pathname } = useLocation();
  const onTv = pathname === "/driftscenter";
  const onPhone = pathname === "/vikar" || pathname === "/partner";
  return (
    <aside
      aria-label="Prototype"
      className={cn(
        "fixed bottom-4 z-40 flex items-center gap-0.5 rounded-full bg-foreground p-1 text-[12.5px] font-medium text-white/75 shadow-card",
        onTv && "left-1/2 -translate-x-1/2",
        onPhone && "right-4 max-[480px]:bottom-auto max-[480px]:right-2 max-[480px]:top-9 max-[480px]:scale-90",
        !onTv && !onPhone && "right-4 max-sm:bottom-[84px] max-sm:right-1/2 max-sm:translate-x-1/2",
      )}
    >
      {views.map(({ to, label, icon: Icon }) => (
        <NavLink key={to} to={to} title={label} className={({ isActive }) => cn("flex items-center gap-1.5 rounded-full px-2.5 py-1.5 hover:text-white", isActive && "bg-white text-foreground hover:text-foreground")}>
          <Icon aria-hidden="true" className="size-3.5" />
          <span className="max-lg:sr-only">{label}</span>
        </NavLink>
      ))}
      <button
        type="button"
        title="Start forfra"
        onClick={() => {
          actions.reset();
          toast("Forløbet er startet forfra.");
        }}
        className="flex items-center gap-1.5 rounded-full px-2.5 py-1.5 hover:text-white"
      >
        <RotateCcw aria-hidden="true" className="size-3.5" />
        <span className="sr-only">Start forfra</span>
      </button>
    </aside>
  );
}

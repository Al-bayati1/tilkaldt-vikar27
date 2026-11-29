import { Bed, Moon, Sun, Sunset } from "lucide-react";
import { Chip, type ChipTone } from "@/components/ui/chip";
import type { ShiftKind } from "@/prototype/types";

const kinds: Record<ShiftKind, { tone: ChipTone; label: string; long: string; icon: typeof Sun }> = {
  nat: { tone: "purple", label: "Vågen nat", long: "Vågen nattevagt", icon: Moon },
  sovende: { tone: "stripes", label: "Sovende nat", long: "Sovende nattevagt", icon: Bed },
  dag: { tone: "yellow", label: "Dag", long: "Dagvagt", icon: Sun },
  aften: { tone: "peach", label: "Aften", long: "Aftenvagt", icon: Sunset },
};

export function kindLabel(kind: ShiftKind, long = false): string {
  return long ? kinds[kind].long : kinds[kind].label;
}

export function ShiftChip({ kind, className }: { kind: ShiftKind; className?: string }) {
  const { tone, icon: Icon } = kinds[kind];
  return (
    <Chip tone={tone} className={className}>
      <Icon aria-hidden="true" />
    </Chip>
  );
}

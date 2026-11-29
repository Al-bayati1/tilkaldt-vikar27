import { useSyncExternalStore } from "react";

let message: string | null = null;
let timer: number | undefined;
const listeners = new Set<() => void>();

/** Viser en kort besked nederst på skærmen, fx når en knap ikke gør noget i prototypen. */
export function toast(text: string) {
  message = text;
  window.clearTimeout(timer);
  timer = window.setTimeout(() => {
    message = null;
    listeners.forEach((l) => l());
  }, 3200);
  listeners.forEach((l) => l());
}

export function Toaster() {
  const current = useSyncExternalStore(
    (listener) => {
      listeners.add(listener);
      return () => listeners.delete(listener);
    },
    () => message,
  );
  if (!current) return null;
  return (
    <div role="status" className="fixed inset-x-0 bottom-24 z-50 flex justify-center px-4">
      <div className="max-w-md rounded-full bg-foreground px-5 py-2.5 text-center text-[13px] font-medium text-white shadow-card">{current}</div>
    </div>
  );
}

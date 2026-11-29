import { useSyncExternalStore } from 'react';

// ADR-0141: "Qualify for larger builds" on the Build page opens the connection's Qualify building
// with the model and benchmark picked and the confirmation shown. Only the page is steered here:
// the person still presses Start, and the server checks everything again.

export interface QualifyTarget {
  connection_id: string;
  model_id: string;
  benchmark_id: string;
}

let pending: QualifyTarget | null = null;
const listeners = new Set<() => void>();
const emit = () => listeners.forEach((l) => l());

/**
 * Review 1 N-5: how long a request waits for Models to show it. One that Models never shows (the
 * connection was removed, or its details didn't load) lapses instead of opening on a later visit.
 */
const TARGET_MS = 60_000;

/** Asks Models and connections to open this build qualification for confirmation. */
export function requestQualifyBuilding(target: QualifyTarget) {
  pending = target;
  emit();
  setTimeout(() => clearQualifyTarget(target), TARGET_MS);
}

/** Called once the page has shown the target, so a later visit opens normally. */
export function clearQualifyTarget(target: QualifyTarget) {
  if (pending !== target) return;
  pending = null;
  emit();
}

export function useQualifyTarget(): QualifyTarget | null {
  return useSyncExternalStore(
    (l) => {
      listeners.add(l);
      return () => listeners.delete(l);
    },
    () => pending,
  );
}

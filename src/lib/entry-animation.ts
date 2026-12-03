export const ENTRY_ANIMATION_MS = 2000;
export function canDismissEntry(elapsedMs: number): boolean {
  return elapsedMs >= ENTRY_ANIMATION_MS;
}

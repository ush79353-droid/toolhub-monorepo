import {
  DISCLAIMER,
  MODEL_NOTE,
  type MinecraftStackResult,
  type StackSlotBreakdown,
} from './types';

export function calculateFullStacks(n: number, s: number): number {
  if (s <= 0) return 0;
  return Math.floor(n / s);
}

export function calculateRemainingItems(n: number, s: number): number {
  if (s <= 0) return 0;
  return n % s;
}

export function calculateTotalSlots(n: number, s: number): number {
  if (n <= 0) return 0;
  if (s <= 0) return 0;
  return Math.ceil(n / s);
}

export function calculateTotalCapacity(slots: number, s: number): number {
  return slots * s;
}

export function calculateUnusedCapacity(
  capacity: number,
  n: number
): number {
  return capacity - n;
}

export function calculateTotalItems(
  fullStacks: number,
  stackSize: number,
  partial: number
): number {
  return fullStacks * stackSize + partial;
}

export function calculateStackBreakdown(
  n: number,
  s: number
): StackSlotBreakdown[] {
  if (n <= 0 || s <= 0) return [];
  const slots = calculateTotalSlots(n, s);
  const full = calculateFullStacks(n, s);
  const rem = calculateRemainingItems(n, s);
  const out: StackSlotBreakdown[] = [];
  for (let i = 0; i < full; i++) {
    out.push({ index: i + 1, filled: s, capacity: s });
  }
  if (rem > 0) {
    out.push({ index: full + 1, filled: rem, capacity: s });
  } else if (slots === 0) {
    return out;
  }
  // Cap visualization length for huge totals (math stays exact above).
  const MAX_BARS = 32;
  if (out.length > MAX_BARS) {
    return out.slice(0, MAX_BARS);
  }
  return out;
}

export function generateItemsToStacksResult(
  n: number,
  s: number
): MinecraftStackResult {
  const fullStacks = calculateFullStacks(n, s);
  const remainingItems = calculateRemainingItems(n, s);
  const totalSlots = calculateTotalSlots(n, s);
  const totalCapacity = calculateTotalCapacity(totalSlots, s);
  const unusedCapacity = calculateUnusedCapacity(totalCapacity, n);

  return {
    mode: 'items-to-stacks',
    stackSize: s,
    totalItems: n,
    fullStacks,
    remainingItems,
    totalSlots,
    totalCapacity,
    unusedCapacity,
    breakdown: calculateStackBreakdown(n, s),
    summaryText: `${n} items @ ${s}/stack → ${fullStacks} full + ${remainingItems} leftover (${totalSlots} slots)`,
    modelNote: MODEL_NOTE,
    disclaimer: DISCLAIMER,
  };
}

export function generateStacksToItemsResult(
  fullStacks: number,
  s: number,
  partial: number
): MinecraftStackResult {
  const n = calculateTotalItems(fullStacks, s, partial);
  return {
    mode: 'stacks-to-items',
    stackSize: s,
    totalItems: n,
    fullStacks,
    remainingItems: partial,
    totalSlots: calculateTotalSlots(n, s),
    totalCapacity: calculateTotalCapacity(calculateTotalSlots(n, s), s),
    unusedCapacity: calculateUnusedCapacity(
      calculateTotalCapacity(calculateTotalSlots(n, s), s),
      n
    ),
    breakdown: calculateStackBreakdown(n, s),
    summaryText: `${fullStacks}×${s} + ${partial} = ${n} items`,
    modelNote: MODEL_NOTE,
    disclaimer: DISCLAIMER,
  };
}

export function formatResultSummary(
  result: MinecraftStackResult,
  pageUrl: string
): string {
  return [
    result.summaryText,
    `Slots ${result.totalSlots} · capacity ${result.totalCapacity} · unused ${result.unusedCapacity}`,
    pageUrl,
  ].join('\n');
}

/**
 * Minecraft Stack Calculator — integer stack / inventory slot math.
 */

export const MODEL_NOTE =
  'Items→stacks: full=⌊N/S⌋, remainder=N mod S, slots=⌈N/S⌉, capacity=slots×S, unused=capacity−N. Stacks→items: total=F×S+R with 0≤R<S. Presets 64 / 16 / 1 match common Minecraft categories—not every item uses 64.';

export const DISCLAIMER =
  'Inventory aid only. Actual stack limits depend on the item and edition. Non-stackable tools/armor use S=1. Large totals are exact integers within JavaScript safe-integer range.';

export const GUIDANCE_NOTE =
  'Choose items→stacks or stacks→items, pick a max stack size (64 / 16 / 1 / custom), then enter quantities. Results update live.';

export const MAX_SAFE_ITEMS = Number.MAX_SAFE_INTEGER;

export type StackMode = 'items-to-stacks' | 'stacks-to-items';

export type StackSizePreset = '64' | '16' | '1' | 'custom';

export interface MinecraftStackInput {
  mode: StackMode;
  sizePreset: StackSizePreset;
  customSize: string;
  totalItems: string;
  fullStacks: string;
  partialItems: string;
}

export interface StackSlotBreakdown {
  index: number;
  filled: number;
  capacity: number;
}

export interface MinecraftStackResult {
  mode: StackMode;
  stackSize: number;
  totalItems: number;
  fullStacks: number;
  remainingItems: number;
  totalSlots: number;
  totalCapacity: number;
  unusedCapacity: number;
  breakdown: StackSlotBreakdown[];
  summaryText: string;
  modelNote: string;
  disclaimer: string;
}

export type MsFieldErrors = {
  form?: string;
  customSize?: string;
  totalItems?: string;
  fullStacks?: string;
  partialItems?: string;
};

export function createEmptyInput(): MinecraftStackInput {
  return {
    mode: 'items-to-stacks',
    sizePreset: '64',
    customSize: '64',
    totalItems: '250',
    fullStacks: '3',
    partialItems: '58',
  };
}

export function createBlankInput(): MinecraftStackInput {
  return {
    mode: 'items-to-stacks',
    sizePreset: '64',
    customSize: '',
    totalItems: '',
    fullStacks: '',
    partialItems: '',
  };
}

import {
  generateItemsToStacksResult,
  generateStacksToItemsResult,
} from './calculation';
import { MAX_SAFE_ITEMS } from './types';
import type {
  MinecraftStackInput,
  MinecraftStackResult,
  MsFieldErrors,
  StackSizePreset,
} from './types';

function resolveStackSize(
  preset: StackSizePreset,
  customRaw: string,
  errors: MsFieldErrors
): number | null {
  if (preset === '64') return 64;
  if (preset === '16') return 16;
  if (preset === '1') return 1;

  const t = customRaw.trim().replace(/,/g, '');
  if (t === '') {
    errors.customSize = 'Enter a custom stack size.';
    return null;
  }
  const n = Number(t);
  if (!Number.isFinite(n) || !Number.isInteger(n)) {
    errors.customSize = 'Stack size must be a whole number.';
    return null;
  }
  if (n < 1) {
    errors.customSize = 'Stack size must be ≥ 1.';
    return null;
  }
  if (n > 64) {
    errors.customSize =
      'Custom stack size above 64 is unusual in Minecraft; max supported here is 64.';
    return null;
  }
  return n;
}

function parseNonNegInt(
  raw: string,
  label: string,
  errors: MsFieldErrors,
  key: keyof MsFieldErrors,
  opts?: { maxExclusive?: number; max?: number }
): number | null {
  const t = raw.trim().replace(/,/g, '');
  if (t === '') {
    errors[key] = `Enter ${label}.`;
    return null;
  }
  const n = Number(t);
  if (!Number.isFinite(n)) {
    errors[key] = `${label} must be a number.`;
    return null;
  }
  if (!Number.isInteger(n)) {
    errors[key] = `${label} must be a whole number.`;
    return null;
  }
  if (n < 0) {
    errors[key] = `${label} cannot be negative.`;
    return null;
  }
  if (n > MAX_SAFE_ITEMS) {
    errors[key] = `${label} is too large.`;
    return null;
  }
  if (opts?.maxExclusive != null && n >= opts.maxExclusive) {
    errors[key] = `${label} must be < ${opts.maxExclusive}.`;
    return null;
  }
  if (opts?.max != null && n > opts.max) {
    errors[key] = `${label} must be ≤ ${opts.max}.`;
    return null;
  }
  return n;
}

export function evaluateMinecraftStack(input: MinecraftStackInput): {
  errors: MsFieldErrors;
  result: MinecraftStackResult | null;
} {
  const errors: MsFieldErrors = {};
  const s = resolveStackSize(input.sizePreset, input.customSize, errors);
  if (s == null) return { errors, result: null };

  if (input.mode === 'items-to-stacks') {
    const n = parseNonNegInt(
      input.totalItems,
      'total items',
      errors,
      'totalItems'
    );
    if (n == null || Object.keys(errors).length > 0) {
      return { errors, result: null };
    }
    return { errors, result: generateItemsToStacksResult(n, s) };
  }

  const full = parseNonNegInt(
    input.fullStacks,
    'full stacks',
    errors,
    'fullStacks',
    { max: 1e12 }
  );
  const partial = parseNonNegInt(
    input.partialItems,
    'partial stack items',
    errors,
    'partialItems',
    { maxExclusive: s }
  );

  if (full == null || partial == null || Object.keys(errors).length > 0) {
    return { errors, result: null };
  }

  // Guard product overflow into unsafe integers
  if (full > 0 && s > MAX_SAFE_ITEMS / full) {
    errors.fullStacks = 'Full stacks × stack size exceeds safe integer range.';
    return { errors, result: null };
  }

  return { errors, result: generateStacksToItemsResult(full, s, partial) };
}

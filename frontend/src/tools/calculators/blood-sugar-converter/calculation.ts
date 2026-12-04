/**
 * Blood glucose unit converter (mg/dL ↔ mmol/L).
 *
 * mg/dL = mmol/L × 18.018
 * mmol/L = mg/dL ÷ 18.018
 *
 * Unit converter only — not a glucose interpretation or diagnosis tool.
 */

import type { GlucoseUnit } from './types';

/** Prompt-specified conversion factor. */
export const MGDL_PER_MMOLL = 18.018;

export function toMgDl(value: number, unit: GlucoseUnit): number {
  return unit === 'mmol/L' ? value * MGDL_PER_MMOLL : value;
}

export function fromMgDl(mgDl: number, unit: GlucoseUnit): number {
  return unit === 'mmol/L' ? mgDl / MGDL_PER_MMOLL : mgDl;
}

export function roundDisplay(value: number, unit: GlucoseUnit): number {
  if (unit === 'mmol/L') return Math.round(value * 100) / 100;
  return Math.round(value * 10) / 10;
}

export function formatDisplay(value: number, unit: GlucoseUnit): string {
  const rounded = roundDisplay(value, unit);
  if (unit === 'mmol/L') return rounded.toFixed(2).replace(/\.?0+$/, '') === ''
    ? '0'
    : Number.isInteger(rounded)
      ? String(rounded)
      : rounded.toFixed(2).replace(/0$/, '').replace(/\.$/, '');
  return Number.isInteger(rounded) ? String(rounded) : rounded.toFixed(1);
}

/** Simpler stable formatters for UI sync. */
export function formatForInput(value: number, unit: GlucoseUnit): string {
  if (unit === 'mmol/L') {
    return (Math.round(value * 100) / 100).toFixed(2);
  }
  const r = Math.round(value * 10) / 10;
  return Number.isInteger(r) ? String(r) : r.toFixed(1);
}

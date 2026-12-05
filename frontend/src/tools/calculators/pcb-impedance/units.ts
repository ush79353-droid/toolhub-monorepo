import type { LengthUnit } from './types';

/** Convert length to millimeters (internal base). */
export function toMillimeters(value: number, unit: LengthUnit): number {
  switch (unit) {
    case 'um':
      return value / 1000;
    case 'mm':
      return value;
    case 'mil':
      return value * 0.0254;
    case 'in':
      return value * 25.4;
  }
}

/** Convert millimeters to a display unit. */
export function fromMillimeters(mm: number, unit: LengthUnit): number {
  switch (unit) {
    case 'um':
      return mm * 1000;
    case 'mm':
      return mm;
    case 'mil':
      return mm / 0.0254;
    case 'in':
      return mm / 25.4;
  }
}

/** Re-express a numeric string when the unit dropdown changes (physical size fixed). */
export function convertDisplayedLength(
  raw: string,
  from: LengthUnit,
  to: LengthUnit
): string {
  const n = Number(raw.trim());
  if (!Number.isFinite(n) || raw.trim() === '') return raw;
  if (from === to) return raw;
  const mm = toMillimeters(n, from);
  const next = fromMillimeters(mm, to);
  return String(parseFloat(next.toPrecision(8)));
}

export function formatLengthMm(mm: number, unit: LengthUnit = 'um'): string {
  const v = fromMillimeters(mm, unit);
  return `${parseFloat(v.toPrecision(6))} ${
    unit === 'um' ? 'µm' : unit
  }`;
}

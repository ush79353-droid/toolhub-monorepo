import type { DistanceUnit, SpeedUnit, TimeUnit } from './types';

export function distanceToMeters(value: number, unit: DistanceUnit): number {
  switch (unit) {
    case 'nm':
      return value * 1e-9;
    case 'um':
      return value * 1e-6;
    case 'mm':
      return value * 1e-3;
    case 'cm':
      return value * 1e-2;
    case 'm':
      return value;
    case 'km':
      return value * 1000;
    case 'in':
      return value * 0.0254;
    case 'ft':
      return value * 0.3048;
    case 'yd':
      return value * 0.9144;
    case 'mi':
      return value * 1609.344;
  }
}

export function metersToDistance(m: number, unit: DistanceUnit): number {
  switch (unit) {
    case 'nm':
      return m / 1e-9;
    case 'um':
      return m / 1e-6;
    case 'mm':
      return m / 1e-3;
    case 'cm':
      return m / 1e-2;
    case 'm':
      return m;
    case 'km':
      return m / 1000;
    case 'in':
      return m / 0.0254;
    case 'ft':
      return m / 0.3048;
    case 'yd':
      return m / 0.9144;
    case 'mi':
      return m / 1609.344;
  }
}

export function speedFromMps(mps: number, unit: SpeedUnit): number {
  switch (unit) {
    case 'mps':
      return mps;
    case 'kmps':
      return mps / 1000;
    case 'kmph':
      return mps * 3.6;
    case 'mips':
      return mps / 1609.344;
    case 'miph':
      return (mps / 1609.344) * 3600;
  }
}

export function secondsToTime(s: number, unit: TimeUnit): number {
  switch (unit) {
    case 's':
      return s;
    case 'ms':
      return s * 1e3;
    case 'us':
      return s * 1e6;
    case 'ns':
      return s * 1e9;
    case 'ps':
      return s * 1e12;
  }
}

export function pickReadableTimeUnit(delayS: number): TimeUnit {
  const abs = Math.abs(delayS);
  if (abs === 0) return 's';
  if (abs >= 1) return 's';
  if (abs >= 1e-3) return 'ms';
  if (abs >= 1e-6) return 'us';
  if (abs >= 1e-9) return 'ns';
  return 'ps';
}

export function convertDisplayedDistance(
  raw: string,
  from: DistanceUnit,
  to: DistanceUnit
): string {
  const n = Number(raw.trim());
  if (!Number.isFinite(n) || raw.trim() === '') return raw;
  if (from === to) return raw;
  const m = distanceToMeters(n, from);
  return String(parseFloat(metersToDistance(m, to).toPrecision(8)));
}

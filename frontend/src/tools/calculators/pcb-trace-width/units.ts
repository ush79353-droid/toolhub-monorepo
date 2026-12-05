import {
  OZ_FT2_TO_MM,
  type CurrentUnit,
  type DeltaTUnit,
  type LengthUnit,
  type TempUnit,
  type ThicknessUnit,
  type WidthUnit,
} from './types';

/** Copper weight / thickness → millimeters. 1 oz/ft² ≡ 35 µm. */
export function thicknessToMillimeters(
  value: number,
  unit: ThicknessUnit
): number {
  switch (unit) {
    case 'oz':
      return value * OZ_FT2_TO_MM;
    case 'um':
      return value / 1000;
    case 'mm':
      return value;
    case 'mil':
      return value * 0.0254;
  }
}

export function millimetersToThickness(
  mm: number,
  unit: ThicknessUnit
): number {
  switch (unit) {
    case 'oz':
      return mm / OZ_FT2_TO_MM;
    case 'um':
      return mm * 1000;
    case 'mm':
      return mm;
    case 'mil':
      return mm / 0.0254;
  }
}

export function convertCopperWeightToThicknessMm(ozFt2: number): number {
  return ozFt2 * OZ_FT2_TO_MM;
}

export function millimetersToMils(mm: number): number {
  return mm / 0.0254;
}

export function milsToMillimeters(mil: number): number {
  return mil * 0.0254;
}

export function widthFromMil(mil: number, unit: WidthUnit): number {
  switch (unit) {
    case 'mil':
      return mil;
    case 'mm':
      return mil * 0.0254;
    case 'um':
      return mil * 25.4;
    case 'in':
      return mil / 1000;
  }
}

export function toAmperes(value: number, unit: CurrentUnit): number {
  return unit === 'mA' ? value / 1000 : value;
}

export function fromAmperes(amperes: number, unit: CurrentUnit): number {
  return unit === 'mA' ? amperes * 1000 : amperes;
}

/** Temperature rise difference → °C (Δ°F → ×5/9; ΔK ≡ Δ°C). */
export function deltaToCelsius(value: number, unit: DeltaTUnit): number {
  switch (unit) {
    case 'C':
    case 'Kdiff':
      return value;
    case 'Fdiff':
      return value * (5 / 9);
  }
}

export function celsiusToDelta(c: number, unit: DeltaTUnit): number {
  switch (unit) {
    case 'C':
    case 'Kdiff':
      return c;
    case 'Fdiff':
      return c * (9 / 5);
  }
}

export function toCelsius(value: number, unit: TempUnit): number {
  switch (unit) {
    case 'C':
      return value;
    case 'F':
      return ((value - 32) * 5) / 9;
    case 'K':
      return value - 273.15;
  }
}

export function fromCelsius(c: number, unit: TempUnit): number {
  switch (unit) {
    case 'C':
      return c;
    case 'F':
      return (c * 9) / 5 + 32;
    case 'K':
      return c + 273.15;
  }
}

export function lengthToMeters(value: number, unit: LengthUnit): number {
  switch (unit) {
    case 'mm':
      return value / 1000;
    case 'cm':
      return value / 100;
    case 'm':
      return value;
    case 'in':
      return value * 0.0254;
    case 'ft':
      return value * 0.3048;
  }
}

export function metersToLength(m: number, unit: LengthUnit): number {
  switch (unit) {
    case 'mm':
      return m * 1000;
    case 'cm':
      return m * 100;
    case 'm':
      return m;
    case 'in':
      return m / 0.0254;
    case 'ft':
      return m / 0.3048;
  }
}

export function convertDisplayedThickness(
  raw: string,
  from: ThicknessUnit,
  to: ThicknessUnit
): string {
  const n = Number(raw.trim());
  if (!Number.isFinite(n) || raw.trim() === '') return raw;
  if (from === to) return raw;
  const mm = thicknessToMillimeters(n, from);
  return String(parseFloat(millimetersToThickness(mm, to).toPrecision(8)));
}

export function convertDisplayedCurrent(
  raw: string,
  from: CurrentUnit,
  to: CurrentUnit
): string {
  const n = Number(raw.trim());
  if (!Number.isFinite(n) || raw.trim() === '') return raw;
  if (from === to) return raw;
  const a = toAmperes(n, from);
  return String(parseFloat(fromAmperes(a, to).toPrecision(8)));
}

export function convertDisplayedDeltaT(
  raw: string,
  from: DeltaTUnit,
  to: DeltaTUnit
): string {
  const n = Number(raw.trim());
  if (!Number.isFinite(n) || raw.trim() === '') return raw;
  if (from === to) return raw;
  const c = deltaToCelsius(n, from);
  return String(parseFloat(celsiusToDelta(c, to).toPrecision(8)));
}

export function convertDisplayedTemp(
  raw: string,
  from: TempUnit,
  to: TempUnit
): string {
  const n = Number(raw.trim());
  if (!Number.isFinite(n) || raw.trim() === '') return raw;
  if (from === to) return raw;
  const c = toCelsius(n, from);
  return String(parseFloat(fromCelsius(c, to).toPrecision(8)));
}

export function convertDisplayedLength(
  raw: string,
  from: LengthUnit,
  to: LengthUnit
): string {
  const n = Number(raw.trim());
  if (!Number.isFinite(n) || raw.trim() === '') return raw;
  if (from === to) return raw;
  const m = lengthToMeters(n, from);
  return String(parseFloat(metersToLength(m, to).toPrecision(8)));
}

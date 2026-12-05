import type { DimUnit, LengthUnit } from './types';

export function dimToMillimeters(value: number, unit: DimUnit): number {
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

export function millimetersToDim(mm: number, unit: DimUnit): number {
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

export function millimetersToMils(mm: number): number {
  return mm / 0.0254;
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

export function convertDisplayedDim(
  raw: string,
  from: DimUnit,
  to: DimUnit
): string {
  const n = Number(raw.trim());
  if (!Number.isFinite(n) || raw.trim() === '') return raw;
  if (from === to) return raw;
  const mm = dimToMillimeters(n, from);
  return String(parseFloat(millimetersToDim(mm, to).toPrecision(8)));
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

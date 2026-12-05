import type {
  CurrentUnit,
  DimUnit,
  LengthUnit,
  ResistanceUnit,
  TempUnit,
} from './types';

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

export function toAmperes(value: number, unit: CurrentUnit): number {
  return unit === 'mA' ? value / 1000 : value;
}

export function fromAmperes(a: number, unit: CurrentUnit): number {
  return unit === 'mA' ? a * 1000 : a;
}

export function ohmToDisplay(ohm: number, unit: ResistanceUnit): number {
  switch (unit) {
    case 'ohm':
      return ohm;
    case 'mohm':
      return ohm * 1000;
    case 'uohm':
      return ohm * 1e6;
    case 'kohm':
      return ohm / 1000;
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
  return String(
    parseFloat(millimetersToDim(dimToMillimeters(n, from), to).toPrecision(8))
  );
}

export function convertDisplayedLength(
  raw: string,
  from: LengthUnit,
  to: LengthUnit
): string {
  const n = Number(raw.trim());
  if (!Number.isFinite(n) || raw.trim() === '') return raw;
  if (from === to) return raw;
  return String(
    parseFloat(metersToLength(lengthToMeters(n, from), to).toPrecision(8))
  );
}

export function convertDisplayedTemp(
  raw: string,
  from: TempUnit,
  to: TempUnit
): string {
  const n = Number(raw.trim());
  if (!Number.isFinite(n) || raw.trim() === '') return raw;
  if (from === to) return raw;
  return String(
    parseFloat(fromCelsius(toCelsius(n, from), to).toPrecision(8))
  );
}

export function convertDisplayedCurrent(
  raw: string,
  from: CurrentUnit,
  to: CurrentUnit
): string {
  const n = Number(raw.trim());
  if (!Number.isFinite(n) || raw.trim() === '') return raw;
  if (from === to) return raw;
  return String(
    parseFloat(fromAmperes(toAmperes(n, from), to).toPrecision(8))
  );
}

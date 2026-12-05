import type { ImpedanceUnit, ResistanceUnit } from './types';

export function toOhms(value: number, unit: ImpedanceUnit): number {
  switch (unit) {
    case 'ohm':
      return value;
    case 'mohm':
      return value / 1000;
    case 'kohm':
      return value * 1000;
    case 'Mohm':
      return value * 1_000_000;
  }
}

export function fromOhms(ohms: number, unit: ImpedanceUnit): number {
  switch (unit) {
    case 'ohm':
      return ohms;
    case 'mohm':
      return ohms * 1000;
    case 'kohm':
      return ohms / 1000;
    case 'Mohm':
      return ohms / 1_000_000;
  }
}

export function resistanceToDisplay(
  ohms: number,
  unit: ResistanceUnit
): number {
  switch (unit) {
    case 'ohm':
      return ohms;
    case 'kohm':
      return ohms / 1000;
    case 'Mohm':
      return ohms / 1_000_000;
  }
}

export function convertDisplayedImpedance(
  raw: string,
  from: ImpedanceUnit,
  to: ImpedanceUnit
): string {
  const n = Number(raw.trim());
  if (!Number.isFinite(n) || raw.trim() === '') return raw;
  if (from === to) return raw;
  const ohm = toOhms(n, from);
  return String(parseFloat(fromOhms(ohm, to).toPrecision(8)));
}

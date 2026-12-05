import type {
  CurrentUnit,
  ImpedanceUnit,
  PowerUnit,
  VoltageUnit,
} from './types';

const SQRT2 = Math.SQRT2;

export function impedanceToOhms(value: number, unit: ImpedanceUnit): number {
  switch (unit) {
    case 'ohm':
      return value;
    case 'mohm':
      return value * 0.001;
    case 'kohm':
      return value * 1000;
    case 'Mohm':
      return value * 1_000_000;
  }
}

export function ohmsToImpedance(ohm: number, unit: ImpedanceUnit): number {
  switch (unit) {
    case 'ohm':
      return ohm;
    case 'mohm':
      return ohm / 0.001;
    case 'kohm':
      return ohm / 1000;
    case 'Mohm':
      return ohm / 1_000_000;
  }
}

/** Magnitude in volts for the selected representation (not yet RMS). */
function voltageMagnitudeVolts(value: number, unit: VoltageUnit): number {
  const scale =
    unit.startsWith('mV') ? 1e-3 : unit.startsWith('uV') ? 1e-6 : 1;
  return value * scale;
}

export function voltageToRms(value: number, unit: VoltageUnit): number {
  const mag = voltageMagnitudeVolts(value, unit);
  if (unit.includes('rms')) return mag;
  if (unit.includes('peak') && !unit.includes('pp')) return mag / SQRT2;
  // peak-to-peak
  return mag / (2 * SQRT2);
}

export function rmsToPeak(vRms: number): number {
  return vRms * SQRT2;
}

export function rmsToPeakToPeak(vRms: number): number {
  return 2 * rmsToPeak(vRms);
}

export function wattsToDisplay(watts: number, unit: PowerUnit): number | null {
  switch (unit) {
    case 'W':
      return watts;
    case 'mW':
      return watts * 1000;
    case 'uW':
      return watts * 1e6;
    case 'nW':
      return watts * 1e9;
    case 'kW':
      return watts / 1000;
    case 'dBm':
      if (!(watts > 0)) return null;
      return 10 * Math.log10(watts * 1000);
    case 'dBW':
      if (!(watts > 0)) return null;
      return 10 * Math.log10(watts);
  }
}

export function currentFromAmps(amps: number, unit: CurrentUnit): number {
  switch (unit) {
    case 'A':
      return amps;
    case 'mA':
      return amps * 1000;
    case 'uA':
      return amps * 1e6;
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
  const ohm = impedanceToOhms(n, from);
  return String(parseFloat(ohmsToImpedance(ohm, to).toPrecision(8)));
}

/** Preserve physical RMS when switching voltage representation/scale. */
export function convertDisplayedVoltage(
  raw: string,
  from: VoltageUnit,
  to: VoltageUnit
): string {
  const n = Number(raw.trim());
  if (!Number.isFinite(n) || raw.trim() === '') return raw;
  if (from === to) return raw;
  const vRms = voltageToRms(n, from);
  const toMag = (() => {
    if (to.includes('rms')) return vRms;
    if (to.includes('peak') && !to.includes('pp')) return rmsToPeak(vRms);
    return rmsToPeakToPeak(vRms);
  })();
  const scale =
    to.startsWith('mV') ? 1e3 : to.startsWith('uV') ? 1e6 : 1;
  return String(parseFloat((toMag * scale).toPrecision(8)));
}

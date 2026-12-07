/**
 * Pure guitar string tension engine (no React / HTTP / Mongo).
 * T = 4 μ L² f²  (SI: N, kg/m, m, Hz)
 */

import {
  A4_DEFAULT_HZ,
  DISCLAIMER,
  LENGTH_UNITS,
  M_PER_INCH,
  MM_PER_INCH,
  MODEL_NOTE,
  NOTE_NAMES,
  PLAIN_MATERIAL_DENSITY,
  STRING_TYPES,
  type DensitySource,
  type DensityUnit,
  type GaugeUnit,
  type GuitarStringTensionInput,
  type GuitarStringTensionResult,
  type LengthUnit,
  type NoteName,
  type StringTypeId,
  type TensionUnit,
} from './types';

export const N_PER_LBF = 4.448221615;
export const N_PER_KGF = 9.80665;
export const KG_M_PER_LB_FT = 1.4881639436;
export const KG_M_PER_LB_IN = 17.8579683;

export function trimNum(n: number, maxDecimals: number): string {
  if (!Number.isFinite(n)) return '—';
  const fixed = n.toFixed(maxDecimals);
  return fixed.replace(/\.?0+$/, '') || '0';
}

export function lengthToMeters(value: number, unit: LengthUnit): number {
  if (unit === 'mm') return value / 1000;
  if (unit === 'cm') return value / 100;
  return value * M_PER_INCH;
}

export function metersToLength(m: number, unit: LengthUnit): number {
  if (unit === 'mm') return m * 1000;
  if (unit === 'cm') return m * 100;
  return m / M_PER_INCH;
}

export function convertLength(
  value: number,
  from: LengthUnit,
  to: LengthUnit
): number {
  if (from === to) return value;
  return metersToLength(lengthToMeters(value, from), to);
}

export function gaugeToMeters(value: number, unit: GaugeUnit): number {
  if (unit === 'mm') return value / 1000;
  return value * M_PER_INCH;
}

export function convertGauge(
  value: number,
  from: GaugeUnit,
  to: GaugeUnit
): number {
  if (from === to) return value;
  const m = gaugeToMeters(value, from);
  return to === 'mm' ? m * 1000 : m / M_PER_INCH;
}

export function densityToKgPerM(value: number, unit: DensityUnit): number {
  switch (unit) {
    case 'kg/m':
      return value;
    case 'g/m':
      return value / 1000;
    case 'lb/ft':
      return value * KG_M_PER_LB_FT;
    case 'lb/in':
      return value * KG_M_PER_LB_IN;
  }
}

export function densityFromKgPerM(kgPerM: number, unit: DensityUnit): number {
  switch (unit) {
    case 'kg/m':
      return kgPerM;
    case 'g/m':
      return kgPerM * 1000;
    case 'lb/ft':
      return kgPerM / KG_M_PER_LB_FT;
    case 'lb/in':
      return kgPerM / KG_M_PER_LB_IN;
  }
}

/** MIDI note number: C-1 = 0 … C4 = 60, A4 = 69. */
export function midiFromNote(note: NoteName, octave: number): number {
  const pc = NOTE_NAMES.indexOf(note);
  if (pc < 0) throw new Error(`Unknown note ${note}`);
  return (octave + 1) * 12 + pc;
}

export function frequencyFromMidi(
  midi: number,
  a4Hz = A4_DEFAULT_HZ
): number {
  return a4Hz * 2 ** ((midi - 69) / 12);
}

export function noteLabel(note: NoteName, octave: number): string {
  return `${note}${octave}`;
}

/**
 * Solid-cylinder linear density estimate for plain wire only.
 * μ = ρ · π · (d/2)²
 */
export function estimatePlainDensityKgPerM(
  diameterM: number,
  stringType: StringTypeId
): number | null {
  const rho = PLAIN_MATERIAL_DENSITY[stringType];
  if (rho == null || diameterM <= 0) return null;
  const r = diameterM / 2;
  return rho * Math.PI * r * r;
}

/** Ideal vibrating-string tension in newtons. */
export function tensionNewtons(
  muKgPerM: number,
  lengthM: number,
  frequencyHz: number
): number {
  return 4 * muKgPerM * lengthM * lengthM * frequencyHz * frequencyHz;
}

export function newtonsTo(unit: TensionUnit, n: number): number {
  if (unit === 'N') return n;
  if (unit === 'lbf') return n / N_PER_LBF;
  return n / N_PER_KGF;
}

export function formatTension(n: number, unit: TensionUnit): string {
  const v = newtonsTo(unit, n);
  const decimals = unit === 'N' ? 2 : 3;
  return `${trimNum(v, decimals)} ${unit}`;
}

export function formatLength(value: number, unit: LengthUnit): string {
  const short =
    LENGTH_UNITS.find((u) => u.id === unit)?.short ?? unit;
  const decimals = unit === 'mm' ? 2 : 3;
  return `${trimNum(value, decimals)} ${short}`;
}

export function resolveDensity(args: {
  stringType: StringTypeId;
  gaugeM: number | null;
  densityRaw: number | null;
  densityUnit: DensityUnit;
  densityLocked: boolean;
}): {
  densityKgPerM: number | null;
  source: DensitySource;
  note: string;
} {
  const typeDef = STRING_TYPES.find((s) => s.id === args.stringType);
  const canEstimate = !typeDef?.wound;

  if (args.densityRaw != null && args.densityRaw > 0) {
    return {
      densityKgPerM: densityToKgPerM(args.densityRaw, args.densityUnit),
      source: 'user',
      note: 'Using user-entered linear mass density.',
    };
  }

  if (
    !args.densityLocked &&
    canEstimate &&
    args.gaugeM != null &&
    args.gaugeM > 0
  ) {
    const est = estimatePlainDensityKgPerM(args.gaugeM, args.stringType);
    if (est != null && est > 0) {
      return {
        densityKgPerM: est,
        source: 'estimated',
        note: 'Estimated from plain-wire diameter × material density (not a manufacturer wound-string value).',
      };
    }
  }

  return {
    densityKgPerM: null,
    source: 'none',
    note: typeDef?.wound
      ? 'Enter manufacturer unit weight for wound strings.'
      : 'Enter linear mass density or a positive gauge for a plain-wire estimate.',
  };
}

export function calculateTension(
  input: GuitarStringTensionInput,
  parsed: {
    scaleLength: number;
    frequencyHz: number;
    a4Hz: number;
    gauge: number | null;
    density: number | null;
  }
): GuitarStringTensionResult {
  const lengthM = lengthToMeters(parsed.scaleLength, input.lengthUnit);
  const midi = midiFromNote(input.note, input.octave);
  const gaugeM =
    parsed.gauge != null && parsed.gauge > 0
      ? gaugeToMeters(parsed.gauge, input.gaugeUnit)
      : null;

  const dens = resolveDensity({
    stringType: input.stringType,
    gaugeM,
    densityRaw: parsed.density,
    densityUnit: input.densityUnit,
    densityLocked: input.densityLocked,
  });

  if (dens.densityKgPerM == null) {
    throw new Error(dens.note);
  }

  const tensionN = tensionNewtons(
    dens.densityKgPerM,
    lengthM,
    parsed.frequencyHz
  );
  if (!Number.isFinite(tensionN) || tensionN < 0) {
    throw new Error('Could not compute a finite tension.');
  }

  const typeDef = STRING_TYPES.find((s) => s.id === input.stringType);
  const tensionDisplay = newtonsTo(input.tensionUnit, tensionN);
  const noteLbl = noteLabel(input.note, input.octave);

  const summaryText = [
    `Scale: ${formatLength(parsed.scaleLength, input.lengthUnit)} (${trimNum(lengthM, 5)} m)`,
    `Pitch: ${noteLbl} (MIDI ${midi})`,
    `Frequency: ${trimNum(parsed.frequencyHz, 4)} Hz (${input.frequencyMode})`,
    `String: ${typeDef?.label ?? input.stringType}`,
    parsed.gauge != null
      ? `Gauge: ${trimNum(parsed.gauge, 4)} ${input.gaugeUnit}`
      : null,
    `μ: ${trimNum(dens.densityKgPerM, 8)} kg/m (${dens.source})`,
    `Tension: ${formatTension(tensionN, input.tensionUnit)}`,
    `Also: ${formatTension(tensionN, 'N')} · ${formatTension(tensionN, 'kgf')}`,
  ]
    .filter(Boolean)
    .join('\n');

  return {
    scaleLengthM: lengthM,
    scaleLengthLabel: formatLength(parsed.scaleLength, input.lengthUnit),
    noteLabel: noteLbl,
    midi,
    frequencyHz: parsed.frequencyHz,
    frequencyLabel: `${trimNum(parsed.frequencyHz, 4)} Hz`,
    frequencyMode: input.frequencyMode,
    stringTypeLabel: typeDef?.label ?? input.stringType,
    gaugeM: gaugeM ?? 0,
    gaugeLabel:
      parsed.gauge != null
        ? `${trimNum(parsed.gauge, 4)} ${input.gaugeUnit}`
        : '—',
    densityKgPerM: dens.densityKgPerM,
    densityLabel: `${trimNum(dens.densityKgPerM, 8)} kg/m`,
    densitySource: dens.source,
    densitySourceNote: dens.note,
    tensionN,
    tensionDisplay,
    tensionLabel: formatTension(tensionN, input.tensionUnit),
    tensionUnit: input.tensionUnit,
    summaryText,
    modelNote: MODEL_NOTE,
    disclaimer: DISCLAIMER,
  };
}

export function formatResultSummary(
  result: GuitarStringTensionResult,
  pageUrl: string
): string {
  return `${result.summaryText}\n${pageUrl}`;
}

export { MM_PER_INCH };

/**
 * NEC Chapter 9 Table 9 — AC resistance & reactance.
 * Ohms to neutral per 1000 ft, 75°C, 60 Hz, three single conductors in conduit.
 * Source: NFPA 70 Chapter 9 Table 9 (2017 edition values, cell-checked transcription).
 * Aluminum 14 AWG is not listed (null).
 */

export type NecWireSizeId =
  | '14'
  | '12'
  | '10'
  | '8'
  | '6'
  | '4'
  | '3'
  | '2'
  | '1'
  | '1/0'
  | '2/0'
  | '3/0'
  | '4/0'
  | '250'
  | '300'
  | '350'
  | '400'
  | '500'
  | '600'
  | '750'
  | '1000';

export type NecConduit = 'steel' | 'pvc' | 'aluminum';
export type NecMaterial = 'copper' | 'aluminum';

export interface NecImpedanceRow {
  size: NecWireSizeId;
  label: string;
  /** Ω / 1000 ft */
  rCopper: { pvc: number; aluminum: number; steel: number };
  rAluminum: { pvc: number; aluminum: number; steel: number } | null;
  /** XL for all wires — PVC/Al share one column; steel separate. */
  xPvcAl: number;
  xSteel: number;
}

/** NEC Ch.9 Table 9 (Ω / 1000 ft to neutral). */
export const NEC_TABLE9: readonly NecImpedanceRow[] = [
  {
    size: '14',
    label: '14 AWG',
    rCopper: { pvc: 3.1, aluminum: 3.1, steel: 3.1 },
    rAluminum: null,
    xPvcAl: 0.058,
    xSteel: 0.073,
  },
  {
    size: '12',
    label: '12 AWG',
    rCopper: { pvc: 2.0, aluminum: 2.0, steel: 2.0 },
    rAluminum: { pvc: 3.2, aluminum: 3.2, steel: 3.2 },
    xPvcAl: 0.054,
    xSteel: 0.068,
  },
  {
    size: '10',
    label: '10 AWG',
    rCopper: { pvc: 1.2, aluminum: 1.2, steel: 1.2 },
    rAluminum: { pvc: 2.0, aluminum: 2.0, steel: 2.0 },
    xPvcAl: 0.05,
    xSteel: 0.063,
  },
  {
    size: '8',
    label: '8 AWG',
    rCopper: { pvc: 0.78, aluminum: 0.78, steel: 0.78 },
    rAluminum: { pvc: 1.3, aluminum: 1.3, steel: 1.3 },
    xPvcAl: 0.052,
    xSteel: 0.065,
  },
  {
    size: '6',
    label: '6 AWG',
    rCopper: { pvc: 0.49, aluminum: 0.49, steel: 0.49 },
    rAluminum: { pvc: 0.81, aluminum: 0.81, steel: 0.81 },
    xPvcAl: 0.051,
    xSteel: 0.064,
  },
  {
    size: '4',
    label: '4 AWG',
    rCopper: { pvc: 0.31, aluminum: 0.31, steel: 0.31 },
    rAluminum: { pvc: 0.51, aluminum: 0.51, steel: 0.51 },
    xPvcAl: 0.048,
    xSteel: 0.06,
  },
  {
    size: '3',
    label: '3 AWG',
    rCopper: { pvc: 0.25, aluminum: 0.25, steel: 0.25 },
    rAluminum: { pvc: 0.4, aluminum: 0.41, steel: 0.4 },
    xPvcAl: 0.047,
    xSteel: 0.059,
  },
  {
    size: '2',
    label: '2 AWG',
    rCopper: { pvc: 0.19, aluminum: 0.2, steel: 0.2 },
    rAluminum: { pvc: 0.32, aluminum: 0.32, steel: 0.32 },
    xPvcAl: 0.045,
    xSteel: 0.057,
  },
  {
    size: '1',
    label: '1 AWG',
    rCopper: { pvc: 0.15, aluminum: 0.16, steel: 0.16 },
    rAluminum: { pvc: 0.25, aluminum: 0.26, steel: 0.25 },
    xPvcAl: 0.046,
    xSteel: 0.057,
  },
  {
    size: '1/0',
    label: '1/0 AWG (0)',
    rCopper: { pvc: 0.12, aluminum: 0.13, steel: 0.12 },
    rAluminum: { pvc: 0.2, aluminum: 0.21, steel: 0.2 },
    xPvcAl: 0.044,
    xSteel: 0.055,
  },
  {
    size: '2/0',
    label: '2/0 AWG (00)',
    rCopper: { pvc: 0.1, aluminum: 0.1, steel: 0.1 },
    rAluminum: { pvc: 0.16, aluminum: 0.16, steel: 0.16 },
    xPvcAl: 0.043,
    xSteel: 0.054,
  },
  {
    size: '3/0',
    label: '3/0 AWG (000)',
    rCopper: { pvc: 0.077, aluminum: 0.082, steel: 0.079 },
    rAluminum: { pvc: 0.13, aluminum: 0.13, steel: 0.13 },
    xPvcAl: 0.042,
    xSteel: 0.052,
  },
  {
    size: '4/0',
    label: '4/0 AWG (0000)',
    rCopper: { pvc: 0.062, aluminum: 0.067, steel: 0.063 },
    rAluminum: { pvc: 0.1, aluminum: 0.11, steel: 0.1 },
    xPvcAl: 0.041,
    xSteel: 0.051,
  },
  {
    size: '250',
    label: '250 kcmil',
    rCopper: { pvc: 0.052, aluminum: 0.057, steel: 0.054 },
    rAluminum: { pvc: 0.085, aluminum: 0.09, steel: 0.086 },
    xPvcAl: 0.041,
    xSteel: 0.052,
  },
  {
    size: '300',
    label: '300 kcmil',
    rCopper: { pvc: 0.044, aluminum: 0.049, steel: 0.045 },
    rAluminum: { pvc: 0.071, aluminum: 0.076, steel: 0.072 },
    xPvcAl: 0.041,
    xSteel: 0.051,
  },
  {
    size: '350',
    label: '350 kcmil',
    rCopper: { pvc: 0.038, aluminum: 0.043, steel: 0.039 },
    rAluminum: { pvc: 0.061, aluminum: 0.066, steel: 0.063 },
    xPvcAl: 0.04,
    xSteel: 0.05,
  },
  {
    size: '400',
    label: '400 kcmil',
    rCopper: { pvc: 0.033, aluminum: 0.038, steel: 0.035 },
    rAluminum: { pvc: 0.054, aluminum: 0.059, steel: 0.055 },
    xPvcAl: 0.04,
    xSteel: 0.049,
  },
  {
    size: '500',
    label: '500 kcmil',
    rCopper: { pvc: 0.027, aluminum: 0.032, steel: 0.029 },
    rAluminum: { pvc: 0.043, aluminum: 0.048, steel: 0.045 },
    xPvcAl: 0.039,
    xSteel: 0.048,
  },
  {
    size: '600',
    label: '600 kcmil',
    rCopper: { pvc: 0.023, aluminum: 0.028, steel: 0.025 },
    rAluminum: { pvc: 0.036, aluminum: 0.041, steel: 0.038 },
    xPvcAl: 0.039,
    xSteel: 0.048,
  },
  {
    size: '750',
    label: '750 kcmil',
    rCopper: { pvc: 0.019, aluminum: 0.024, steel: 0.021 },
    rAluminum: { pvc: 0.029, aluminum: 0.034, steel: 0.031 },
    xPvcAl: 0.038,
    xSteel: 0.048,
  },
  {
    size: '1000',
    label: '1000 kcmil',
    rCopper: { pvc: 0.015, aluminum: 0.019, steel: 0.018 },
    rAluminum: { pvc: 0.023, aluminum: 0.027, steel: 0.025 },
    xPvcAl: 0.037,
    xSteel: 0.046,
  },
];

/** NEC Chapter 9 Table 8 — DC resistance at 75°C (Ω / 1000 ft). */
export const NEC_TABLE8_DC: Record<
  NecWireSizeId,
  { copper: number; aluminum: number | null }
> = {
  '14': { copper: 3.14, aluminum: 5.17 },
  '12': { copper: 1.98, aluminum: 3.25 },
  '10': { copper: 1.24, aluminum: 2.04 },
  '8': { copper: 0.778, aluminum: 1.28 },
  '6': { copper: 0.491, aluminum: 0.808 },
  '4': { copper: 0.308, aluminum: 0.508 },
  '3': { copper: 0.245, aluminum: 0.403 },
  '2': { copper: 0.194, aluminum: 0.319 },
  '1': { copper: 0.154, aluminum: 0.253 },
  '1/0': { copper: 0.122, aluminum: 0.201 },
  '2/0': { copper: 0.0967, aluminum: 0.159 },
  '3/0': { copper: 0.0766, aluminum: 0.126 },
  '4/0': { copper: 0.0608, aluminum: 0.1 },
  '250': { copper: 0.0515, aluminum: 0.0847 },
  '300': { copper: 0.0429, aluminum: 0.0707 },
  '350': { copper: 0.0367, aluminum: 0.0605 },
  '400': { copper: 0.0321, aluminum: 0.0529 },
  '500': { copper: 0.0258, aluminum: 0.0424 },
  '600': { copper: 0.0214, aluminum: 0.0353 },
  '750': { copper: 0.0171, aluminum: 0.0282 },
  '1000': { copper: 0.0129, aluminum: 0.0212 },
};

export function getNecConductorData(
  size: NecWireSizeId,
  material: NecMaterial,
  conduit: NecConduit,
): { rPer1000Ft: number; xPer1000Ft: number; label: string } {
  const row = NEC_TABLE9.find((r) => r.size === size);
  if (!row) {
    throw new Error('Selected conductor data is unavailable.');
  }
  if (material === 'aluminum' && row.rAluminum == null) {
    throw new Error(
      'Selected conductor data is unavailable. Aluminum 14 AWG is not listed in NEC Table 9 — use Estimated resistance.',
    );
  }
  const r =
    material === 'copper'
      ? row.rCopper[conduit]
      : row.rAluminum![conduit];
  const x = conduit === 'steel' ? row.xSteel : row.xPvcAl;
  return { rPer1000Ft: r, xPer1000Ft: x, label: row.label };
}

export function getNecDcResistance(
  size: NecWireSizeId,
  material: NecMaterial,
): number {
  const row = NEC_TABLE8_DC[size];
  if (!row) throw new Error('Selected conductor data is unavailable.');
  const r = material === 'copper' ? row.copper : row.aluminum;
  if (r == null) {
    throw new Error('Selected conductor data is unavailable.');
  }
  return r;
}

export const NEC_WIRE_SIZES = NEC_TABLE9.map((r) => ({
  id: r.size,
  label: r.label,
}));

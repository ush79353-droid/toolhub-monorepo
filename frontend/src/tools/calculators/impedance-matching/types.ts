/**
 * Impedance Matching Calculator — L / Pi / T networks.
 */

export const MODEL_NOTE =
  'Networks are ideal lumped L/C elements. Q for L-match is set by the resistance ratio; Pi/T use your Q (≥ Qmin). Solutions are verified by recomputing Zin at the design frequency.';

export const DISCLAIMER =
  'Educational RF matching model. Real components have parasitics, Q limits, and layout effects. DC pass/block follows ideal topology (series L vs series C), not every physical layout.';

export const GUIDANCE_NOTE =
  'Enter Rs/Xs, RL/XL, frequency, topology, and DC mode. For Pi/T set Q ≥ √(Rhigh/Rlow − 1). Results update automatically.';

export type CircuitType = 'l-match' | 'pi-match' | 't-match';
export type DcMode = 'pass' | 'block';
export type FreqUnit = 'Hz' | 'kHz' | 'MHz' | 'GHz';
export type PlotMode =
  | 'real-imag'
  | 'real'
  | 'imag'
  | 'mag'
  | 'phase';

export const CIRCUIT_OPTIONS: readonly {
  value: CircuitType;
  label: string;
}[] = [
  { value: 'l-match', label: 'L-Match' },
  { value: 'pi-match', label: 'Pi-Match' },
  { value: 't-match', label: 'T-Match' },
];

export const FREQ_UNITS: readonly FreqUnit[] = ['Hz', 'kHz', 'MHz', 'GHz'];

export const PLOT_OPTIONS: readonly {
  value: PlotMode;
  label: string;
}[] = [
  { value: 'real-imag', label: 'Real & Imaginary' },
  { value: 'real', label: 'Real impedance' },
  { value: 'imag', label: 'Imaginary impedance' },
  { value: 'mag', label: 'Impedance magnitude' },
  { value: 'phase', label: 'Phase response' },
];

export interface ImpedanceMatchingInput {
  circuitType: CircuitType;
  frequency: string;
  freqUnit: FreqUnit;
  rs: string;
  xs: string;
  rl: string;
  xl: string;
  qFactor: string;
  dcMode: DcMode;
  plotMode: PlotMode;
}

export interface NetworkElement {
  kind: 'L' | 'C';
  /** Henries or Farads */
  value: number;
  /** Reactance at design f (Ω), signed */
  reactance: number;
  position: string;
}

export interface SweepPoint {
  freqHz: number;
  real: number;
  imag: number;
  mag: number;
  phaseDeg: number;
}

export interface ImpedanceMatchingResult {
  circuitType: CircuitType;
  dcMode: DcMode;
  freqHz: number;
  zsRe: number;
  zsIm: number;
  zlRe: number;
  zlIm: number;
  qUsed: number;
  qMin: number;
  qIsDerived: boolean;
  elements: NetworkElement[];
  /** Primary L display (first inductor) */
  inductanceH: number | null;
  /** Primary C display (first capacitor) */
  capacitanceF: number | null;
  inductanceLabel: string;
  capacitanceLabel: string;
  zinRe: number;
  zinIm: number;
  matchingErrorOhm: number;
  vswr: number | null;
  returnLossDb: number | null;
  topologyNote: string;
  dcNote: string;
  sweep: SweepPoint[];
  summaryText: string;
  modelNote: string;
  disclaimer: string;
}

export type ImFieldErrors = {
  form?: string;
  frequency?: string;
  rs?: string;
  xs?: string;
  rl?: string;
  xl?: string;
  qFactor?: string;
};

export function createEmptyInput(): ImpedanceMatchingInput {
  return {
    circuitType: 'l-match',
    frequency: '100',
    freqUnit: 'MHz',
    rs: '50',
    xs: '0',
    rl: '100',
    xl: '0',
    qFactor: '3',
    dcMode: 'pass',
    plotMode: 'real-imag',
  };
}

export function createBlankInput(): ImpedanceMatchingInput {
  return {
    circuitType: 'l-match',
    frequency: '',
    freqUnit: 'MHz',
    rs: '',
    xs: '',
    rl: '',
    xl: '',
    qFactor: '',
    dcMode: 'pass',
    plotMode: 'real-imag',
  };
}

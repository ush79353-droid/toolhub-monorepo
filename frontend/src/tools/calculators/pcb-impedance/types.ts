/**
 * PCB Impedance Calculator — microstrip / stripline topologies (analytical approx.).
 */

export const MODEL_NOTE =
  'Closed-form PCB approximations (Hammerstad/Wheeler-style microstrip; textbook stripline/coupled forms). Not a 2D/3D field solver—validate critical designs with your stack-up vendor or a simulator.';

export const DISCLAIMER =
  'Educational analytical models with finite validity ranges. Real boards include etch, soldermask, anisotropy, and roughness. Do not treat results as fabricator sign-off.';

export const GUIDANCE_NOTE =
  'Pick a conductor topology, enter geometry (µm/mm/mil/in) and εr. Defaults: microstrip · T 35 µm · W 200 µm · H 100 µm · εr 4.5.';

export type LengthUnit = 'um' | 'mm' | 'mil' | 'in';

export type PcbConductor =
  | 'microstrip'
  | 'edge-coupled-microstrip'
  | 'wire-microstrip'
  | 'embedded-microstrip'
  | 'edge-coupled-stripline'
  | 'broadside-coupled-stripline'
  | 'symmetric-stripline'
  | 'asymmetric-stripline';

export const LENGTH_UNITS: readonly { value: LengthUnit; label: string }[] = [
  { value: 'um', label: 'µm' },
  { value: 'mm', label: 'mm' },
  { value: 'mil', label: 'mil' },
  { value: 'in', label: 'in' },
];

export const CONDUCTOR_OPTIONS: readonly {
  value: PcbConductor;
  label: string;
}[] = [
  { value: 'microstrip', label: 'Microstrip' },
  { value: 'edge-coupled-microstrip', label: 'Edge-coupled microstrip' },
  { value: 'wire-microstrip', label: 'Wire microstrip' },
  { value: 'embedded-microstrip', label: 'Embedded microstrip' },
  { value: 'edge-coupled-stripline', label: 'Edge-coupled stripline' },
  {
    value: 'broadside-coupled-stripline',
    label: 'Broadside-coupled stripline',
  },
  { value: 'symmetric-stripline', label: 'Symmetric stripline' },
  { value: 'asymmetric-stripline', label: 'Asymmetric stripline' },
];

export interface PcbImpedanceInput {
  conductor: PcbConductor;
  /** Copper thickness T (or wire diameter for wire microstrip). */
  t: string;
  tUnit: LengthUnit;
  /** Trace width W (unused for wire microstrip). */
  w: string;
  wUnit: LengthUnit;
  /** Substrate / dielectric height H (or b/2 related). */
  h: string;
  hUnit: LengthUnit;
  /** Edge spacing S (coupled). */
  s: string;
  sUnit: LengthUnit;
  /** Second dielectric height / cover / lower ground distance. */
  h2: string;
  h2Unit: LengthUnit;
  er: string;
  useEffectiveWidth: boolean;
}

export interface PcbImpedanceResult {
  conductor: PcbConductor;
  z0Ohm: number | null;
  zOddOhm: number | null;
  zEvenOhm: number | null;
  zDiffOhm: number | null;
  zCommonOhm: number | null;
  eEff: number | null;
  weffMm: number | null;
  whRatio: number | null;
  modelLabel: string;
  summaryText: string;
  modelNote: string;
  disclaimer: string;
}

export type PcbFieldErrors = {
  form?: string;
  t?: string;
  w?: string;
  h?: string;
  s?: string;
  h2?: string;
  er?: string;
};

export function createEmptyInput(): PcbImpedanceInput {
  return {
    conductor: 'microstrip',
    t: '35',
    tUnit: 'um',
    w: '200',
    wUnit: 'um',
    h: '100',
    hUnit: 'um',
    s: '150',
    sUnit: 'um',
    h2: '100',
    h2Unit: 'um',
    er: '4.5',
    useEffectiveWidth: true,
  };
}

export function createBlankInput(): PcbImpedanceInput {
  return {
    ...createEmptyInput(),
    t: '',
    w: '',
    h: '',
    s: '',
    h2: '',
    er: '',
  };
}

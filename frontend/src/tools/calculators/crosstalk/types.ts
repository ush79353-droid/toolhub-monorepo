/**
 * Crosstalk Calculator — quasi-static NEXT estimate for microstrip / stripline.
 */

export const MODEL_NOTE =
  'Quasi-static near-end crosstalk (NEXT) estimate. Geometry: K_geom = 1/(1+(s/h)²) microstrip; 1/(1+(π·s/(2h))²) stripline. Length factor min(1, L/Lcrit) with Lcrit = vp·tr/2, vp = c/√εeff (εeff≈(εr+1)/2 microstrip, εr stripline). Vc = K·Vs. Not a full-wave EM simulation.';

export const DISCLAIMER =
  'Engineering estimate for loosely coupled parallel traces under stated assumptions. Real PCB crosstalk depends on stack-up, termination, discontinuities, and frequency. Validate critical designs with field solvers and measurement.';

export const GUIDANCE_NOTE =
  'Select Microstrip or Stripline, enter rise time, voltage, parallel length, height, spacing, and εr. Results update live. Defaults illustrate a short FR-4-like microstrip couple.';

export type ConductorType = 'microstrip' | 'stripline';

export interface CrosstalkInput {
  conductorType: ConductorType;
  riseTimeNs: string;
  sourceVoltageV: string;
  parallelLengthCm: string;
  substrateHeightUm: string;
  traceSpacingUm: string;
  dielectricEr: string;
  resultsOpen: boolean;
}

export interface CrosstalkResult {
  conductorType: ConductorType;
  couplingCoefficient: number;
  coupledVoltageV: number;
  geometryK: number;
  lengthFactor: number;
  criticalLengthCm: number;
  effectiveEr: number;
  velocityMs: number;
  saturated: boolean;
  displayK: string;
  displayVc: string;
  assumptions: string;
  summaryText: string;
  modelNote: string;
  disclaimer: string;
}

export type XtFieldErrors = {
  form?: string;
  riseTimeNs?: string;
  sourceVoltageV?: string;
  parallelLengthCm?: string;
  substrateHeightUm?: string;
  traceSpacingUm?: string;
  dielectricEr?: string;
};

export function createEmptyInput(): CrosstalkInput {
  return {
    conductorType: 'microstrip',
    riseTimeNs: '1',
    sourceVoltageV: '3.3',
    parallelLengthCm: '5',
    substrateHeightUm: '100',
    traceSpacingUm: '150',
    dielectricEr: '4.2',
    resultsOpen: true,
  };
}

export function createBlankInput(): CrosstalkInput {
  return {
    ...createEmptyInput(),
    riseTimeNs: '',
    sourceVoltageV: '',
    parallelLengthCm: '',
    substrateHeightUm: '',
    traceSpacingUm: '',
    dielectricEr: '',
  };
}

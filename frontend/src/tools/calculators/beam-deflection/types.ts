/** Maximum elastic beam deflection (Omni construction worksheet). */

export type SupportType = 'simply-supported' | 'cantilever';

export type SimplyLoad =
  | 'midspan'
  | 'off-center'
  | 'uniform'
  | 'triangular'
  | 'moment';

export type CantileverLoad = 'end-point' | 'uniform' | 'end-moment';

export interface BeamDeflectionInput {
  support: SupportType;
  simplyLoad: SimplyLoad;
  cantileverLoad: CantileverLoad;
  span: string;
  pointLoad: string;
  loadDistance: string;
  distributedLoad: string;
  moment: string;
  modulusE: string;
  inertiaI: string;
  flexuralEI: string;
}

export interface BeamDeflectionResult {
  deltaMaxM: number;
  deltaMaxMm: number;
  eiNMm2: number;
  caseLabel: string;
  interpretation: string;
  sourceNote: string;
  disclaimer: string;
}

export type BeamDeflectionFieldErrors = {
  form?: string;
  span?: string;
  pointLoad?: string;
  loadDistance?: string;
  distributedLoad?: string;
  moment?: string;
  modulusE?: string;
  inertiaI?: string;
  flexuralEI?: string;
};

export function createDefaultInput(): BeamDeflectionInput {
  return {
    support: 'simply-supported',
    simplyLoad: 'midspan',
    cantileverLoad: 'end-point',
    span: '',
    pointLoad: '',
    loadDistance: '',
    distributedLoad: '',
    moment: '',
    modulusE: '',
    inertiaI: '',
    flexuralEI: '',
  };
}

export function createEmptyInput(): BeamDeflectionInput {
  return createDefaultInput();
}

export function inputsEqual(
  a: BeamDeflectionInput,
  b: BeamDeflectionInput,
): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}

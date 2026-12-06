/** Simply-supported beam reactions from point loads (Omni worksheet). */

export interface BeamLoadEntry {
  force: string;
  distance: string;
}

export interface BeamLoadInput {
  span: string;
  loadCount: string;
  loads: BeamLoadEntry[];
}

export interface BeamLoadResult {
  raKn: number;
  rbKn: number;
  sumForcesKn: number;
  interpretation: string;
  sourceNote: string;
  disclaimer: string;
}

export type BeamLoadFieldErrors = {
  form?: string;
  span?: string;
  loadCount?: string;
  loads?: string[];
};

export function createDefaultInput(): BeamLoadInput {
  return {
    span: '10',
    loadCount: '1',
    loads: [{ force: '', distance: '' }],
  };
}

export function createEmptyInput(): BeamLoadInput {
  return {
    span: '',
    loadCount: '1',
    loads: [{ force: '', distance: '' }],
  };
}

export function inputsEqual(a: BeamLoadInput, b: BeamLoadInput): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}

export function resizeLoads(
  loads: BeamLoadEntry[],
  count: number,
): BeamLoadEntry[] {
  const next = loads.slice(0, count);
  while (next.length < count) next.push({ force: '', distance: '' });
  return next;
}

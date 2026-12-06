/** Steel carbon-equivalent composition inputs (wt %). */

export interface CarbonEquivalentInput {
  c: string;
  mn: string;
  si: string;
  cr: string;
  mo: string;
  v: string;
  cu: string;
  ni: string;
  b: string;
}

export interface CarbonEquivalentResult {
  ceAws: number;
  ceIiw: number;
  ceJwes: number;
  pcm: number;
  interpretation: string;
  sourceNote: string;
  disclaimer: string;
}

export type CarbonEquivalentFieldErrors = Partial<
  Record<keyof CarbonEquivalentInput | 'form', string>
>;

export function createDefaultInput(): CarbonEquivalentInput {
  return {
    c: '',
    mn: '',
    si: '',
    cr: '0',
    mo: '0',
    v: '0',
    cu: '0',
    ni: '0',
    b: '0',
  };
}

export function createEmptyInput(): CarbonEquivalentInput {
  return {
    c: '',
    mn: '',
    si: '',
    cr: '',
    mo: '',
    v: '',
    cu: '',
    ni: '',
    b: '',
  };
}

export function inputsEqual(
  a: CarbonEquivalentInput,
  b: CarbonEquivalentInput,
): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}

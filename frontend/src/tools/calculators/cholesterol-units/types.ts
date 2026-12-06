export interface CholesterolUnitsInput {
  cholMgDl: string;
  cholMmolL: string;
  trigMgDl: string;
  trigMmolL: string;
  lastEdited:
    | 'cholMgDl'
    | 'cholMmolL'
    | 'trigMgDl'
    | 'trigMmolL'
    | null;
}

export interface CholesterolUnitsResult {
  cholMgDl: number | null;
  cholMmolL: number | null;
  trigMgDl: number | null;
  trigMmolL: number | null;
}

export type CholesterolUnitsFieldErrors = {
  cholMgDl?: string;
  cholMmolL?: string;
  trigMgDl?: string;
  trigMmolL?: string;
};

export function createDefaultInput(): CholesterolUnitsInput {
  return {
    cholMgDl: '',
    cholMmolL: '',
    trigMgDl: '',
    trigMmolL: '',
    lastEdited: null,
  };
}

export function createEmptyInput(): CholesterolUnitsInput {
  return createDefaultInput();
}

export function inputsEqual(
  a: CholesterolUnitsInput,
  b: CholesterolUnitsInput,
): boolean {
  return (
    a.cholMgDl === b.cholMgDl &&
    a.cholMmolL === b.cholMmolL &&
    a.trigMgDl === b.trigMgDl &&
    a.trigMmolL === b.trigMmolL
  );
}

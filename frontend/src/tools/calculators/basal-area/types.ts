export type TreeCountMode = 'one' | 'many';

export interface BasalAreaInput {
  mode: TreeCountMode;
  dbhCm: string;
  treeCount: string;
}

export interface BasalAreaResult {
  perTreeM2: number;
  totalM2: number;
  treeCount: number;
  interpretation: string;
  sourceNote: string;
  disclaimer: string;
}

export type BasalAreaFieldErrors = Partial<
  Record<keyof BasalAreaInput | 'form', string>
>;

export function createDefaultInput(): BasalAreaInput {
  return { mode: 'one', dbhCm: '', treeCount: '1' };
}

export function createEmptyInput(): BasalAreaInput {
  return { mode: 'one', dbhCm: '', treeCount: '' };
}

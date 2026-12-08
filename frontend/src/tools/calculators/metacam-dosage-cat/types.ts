export type CatMetacamIndication =
  | 'postOp'
  | 'acuteMs'
  | 'chronicMs';

export interface CatMetacamInput {
  weightKg: string;
  indication: CatMetacamIndication;
}

export interface CatMetacamResult {
  weightKg: number;
  indicationMgPerKg: number;
  firstDayMg: number;
  firstDayMl: number;
  laterMg: number;
  laterDrops: number;
  interpretation: string;
  sourceNote: string;
  disclaimer: string;
}

export type CatMetacamFieldErrors = Partial<
  Record<keyof CatMetacamInput | 'form', string>
>;

export function createDefaultInput(): CatMetacamInput {
  return { weightKg: '', indication: 'postOp' };
}

export function createEmptyInput(): CatMetacamInput {
  return createDefaultInput();
}

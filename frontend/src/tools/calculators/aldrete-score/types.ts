export type AldreteSelect = '' | '0' | '1' | '2';

export type AldreteCategory =
  | 'consciousness'
  | 'mobility'
  | 'respiration'
  | 'circulation'
  | 'color';

export interface AldreteInput {
  consciousness: AldreteSelect;
  mobility: AldreteSelect;
  respiration: AldreteSelect;
  circulation: AldreteSelect;
  color: AldreteSelect;
}

export type AldreteBand = 'ready' | 'observe' | 'incomplete';

export interface AldreteResult {
  total: number;
  band: AldreteBand;
  bandLabel: string;
  breakdown: Record<AldreteCategory, number>;
  disclaimer: string;
}

export type AldreteFieldErrors = {
  form?: string;
};

export function createDefaultInput(): AldreteInput {
  return {
    consciousness: '',
    mobility: '',
    respiration: '',
    circulation: '',
    color: '',
  };
}

export function createEmptyInput(): AldreteInput {
  return createDefaultInput();
}

export function inputsEqual(a: AldreteInput, b: AldreteInput): boolean {
  return (
    a.consciousness === b.consciousness &&
    a.mobility === b.mobility &&
    a.respiration === b.respiration &&
    a.circulation === b.circulation &&
    a.color === b.color
  );
}

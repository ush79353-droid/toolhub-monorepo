export interface ApriInput {
  astLevel: string;
  astUpperLimit: string;
  plateletCount: string;
}

export interface ApriResult {
  apri: number;
  formattedApri: string;
  disclaimer: string;
}

export type ApriFieldErrors = {
  form?: string;
  astLevel?: string;
  astUpperLimit?: string;
  plateletCount?: string;
};

export function createDefaultInput(): ApriInput {
  return {
    astLevel: '',
    astUpperLimit: '40',
    plateletCount: '',
  };
}

export function createEmptyInput(): ApriInput {
  return {
    astLevel: '',
    astUpperLimit: '',
    plateletCount: '',
  };
}

export function inputsEqual(a: ApriInput, b: ApriInput): boolean {
  return (
    a.astLevel === b.astLevel &&
    a.astUpperLimit === b.astUpperLimit &&
    a.plateletCount === b.plateletCount
  );
}

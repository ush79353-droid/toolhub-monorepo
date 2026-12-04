export type YesNo = '' | 'yes' | 'no';
export type CentorAgeBand = '' | '3-14' | '15-44' | '45+';

export interface CentorInput {
  fever: YesNo;
  tonsillarExudate: YesNo;
  tenderNodes: YesNo;
  coughAbsent: YesNo;
  ageBand: CentorAgeBand;
}

export interface CentorResult {
  total: number;
  bandLabel: string;
  disclaimer: string;
}

export type CentorFieldErrors = {
  form?: string;
};

export function createDefaultInput(): CentorInput {
  return {
    fever: '',
    tonsillarExudate: '',
    tenderNodes: '',
    coughAbsent: '',
    ageBand: '',
  };
}

export function createEmptyInput(): CentorInput {
  return createDefaultInput();
}

export function inputsEqual(a: CentorInput, b: CentorInput): boolean {
  return (
    a.fever === b.fever &&
    a.tonsillarExudate === b.tonsillarExudate &&
    a.tenderNodes === b.tenderNodes &&
    a.coughAbsent === b.coughAbsent &&
    a.ageBand === b.ageBand
  );
}

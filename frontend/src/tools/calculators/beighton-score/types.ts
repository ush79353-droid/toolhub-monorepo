export type BeightonManeuver =
  | 'spine'
  | 'pinkyLeft'
  | 'pinkyRight'
  | 'thumbLeft'
  | 'thumbRight'
  | 'elbowLeft'
  | 'elbowRight'
  | 'kneeLeft'
  | 'kneeRight';

/** '' = unanswered; 'yes' = 1 point; 'no' = 0 points */
export type BeightonAnswer = '' | 'yes' | 'no';

export type BeightonInput = Record<BeightonManeuver, BeightonAnswer>;

export interface BeightonResult {
  total: number;
  positives: number;
  bandLabel: string;
  disclaimer: string;
}

export type BeightonFieldErrors = {
  form?: string;
};

export function createDefaultInput(): BeightonInput {
  return {
    spine: '',
    pinkyLeft: '',
    pinkyRight: '',
    thumbLeft: '',
    thumbRight: '',
    elbowLeft: '',
    elbowRight: '',
    kneeLeft: '',
    kneeRight: '',
  };
}

export function createEmptyInput(): BeightonInput {
  return createDefaultInput();
}

export function inputsEqual(a: BeightonInput, b: BeightonInput): boolean {
  return (Object.keys(a) as BeightonManeuver[]).every((k) => a[k] === b[k]);
}

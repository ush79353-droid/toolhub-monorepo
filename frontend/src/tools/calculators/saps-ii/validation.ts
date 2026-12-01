import {
  bunMgDlToUreaMmol,
  calculateSapsIi,
  fahrenheitToCelsius,
} from './calculation';
import type {
  SapsIiFieldErrors,
  SapsIiInput,
  SapsIiResult,
} from './types';

export interface SapsIiValidation {
  errors: SapsIiFieldErrors;
  result: SapsIiResult | null;
}

function parseNum(raw: string): number | null {
  const t = raw.trim();
  if (t === '') return null;
  const n = Number(t);
  if (!Number.isFinite(n)) return NaN;
  return n;
}

export function validateSapsIiInput(input: SapsIiInput): SapsIiValidation {
  const errors: SapsIiFieldErrors = {};
  const required: (keyof SapsIiInput)[] = [
    'ageRaw',
    'hrRaw',
    'sbpRaw',
    'tempRaw',
    'gcsRaw',
    'urineRaw',
    'ureaRaw',
    'sodiumRaw',
    'potassiumRaw',
    'bicarbonateRaw',
    'bilirubinRaw',
    'wbcRaw',
  ];
  const anyFilled = required.some(
    (k) => String(input[k]).trim() !== '' || input.ventilated,
  );
  if (!anyFilled) return { errors: {}, result: null };

  const age = parseNum(input.ageRaw);
  const hr = parseNum(input.hrRaw);
  const sbp = parseNum(input.sbpRaw);
  const temp = parseNum(input.tempRaw);
  const gcs = parseNum(input.gcsRaw);
  const urine = parseNum(input.urineRaw);
  const urea = parseNum(input.ureaRaw);
  const sodium = parseNum(input.sodiumRaw);
  const potassium = parseNum(input.potassiumRaw);
  const bicarbonate = parseNum(input.bicarbonateRaw);
  const bilirubin = parseNum(input.bilirubinRaw);
  const wbc = parseNum(input.wbcRaw);
  const pf = parseNum(input.pao2Fio2Raw);

  const need = (
    v: number | null,
    key: keyof SapsIiFieldErrors,
    label: string,
  ) => {
    if (v === null) errors[key] = `Enter ${label}.`;
    else if (Number.isNaN(v)) errors[key] = `${label} must be a number.`;
  };

  need(age, 'ageRaw', 'age');
  need(hr, 'hrRaw', 'heart rate');
  need(sbp, 'sbpRaw', 'SBP');
  need(temp, 'tempRaw', 'temperature');
  need(gcs, 'gcsRaw', 'GCS');
  need(urine, 'urineRaw', 'urine output');
  need(urea, 'ureaRaw', input.ureaMode === 'bun' ? 'BUN' : 'serum urea');
  need(sodium, 'sodiumRaw', 'sodium');
  need(potassium, 'potassiumRaw', 'potassium');
  need(bicarbonate, 'bicarbonateRaw', 'bicarbonate');
  need(bilirubin, 'bilirubinRaw', 'bilirubin');
  need(wbc, 'wbcRaw', 'WBC');

  if (gcs !== null && !Number.isNaN(gcs) && (gcs < 3 || gcs > 15)) {
    errors.gcsRaw = 'GCS must be 3–15.';
  }
  if (input.ventilated) {
    if (pf === null) errors.pao2Fio2Raw = 'Enter PaO₂/FiO₂ ratio.';
    else if (Number.isNaN(pf) || pf <= 0)
      errors.pao2Fio2Raw = 'PaO₂/FiO₂ must be positive.';
  }

  if (Object.keys(errors).length > 0) return { errors, result: null };

  const tempC =
    input.tempUnit === 'F' ? fahrenheitToCelsius(temp!) : temp!;
  const urineMlDay =
    input.urineUnit === 'L/day' ? urine! * 1000 : urine!;
  const ureaMmol =
    input.ureaMode === 'bun' ? bunMgDlToUreaMmol(urea!) : urea!;

  return {
    errors: {},
    result: calculateSapsIi({
      age: age!,
      hr: hr!,
      sbp: sbp!,
      tempC,
      gcs: gcs!,
      ventilated: input.ventilated,
      pao2Fio2: input.ventilated ? pf : null,
      urineMlDay,
      ureaMmol,
      sodium: sodium!,
      potassium: potassium!,
      bicarbonate: bicarbonate!,
      bilirubinMgDl: bilirubin!,
      wbc: wbc!,
      chronic: input.chronic,
      admission: input.admission,
    }),
  };
}

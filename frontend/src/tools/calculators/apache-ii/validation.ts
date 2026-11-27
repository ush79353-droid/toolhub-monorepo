import { calculateApacheIi } from './calculation';
import type {
  ApacheIiFieldErrors,
  ApacheIiInput,
  ApacheIiResult,
} from './types';

export interface ApacheIiValidation {
  errors: ApacheIiFieldErrors;
  result: ApacheIiResult | null;
}

function req(
  errors: ApacheIiFieldErrors,
  key: string,
  ok: boolean,
  message: string,
) {
  if (!ok) errors[key] = message;
}

export function validateApacheIiInput(
  input: ApacheIiInput,
): ApacheIiValidation {
  const errors: ApacheIiFieldErrors = {};

  req(errors, 'age', input.age != null && input.age >= 0, 'Enter age in years.');
  req(
    errors,
    'organInsufficiency',
    input.organInsufficiency != null,
    'Select organ insufficiency history.',
  );
  if (input.organInsufficiency === 'yes') {
    req(
      errors,
      'surgeryCategory',
      input.surgeryCategory === 'elective' ||
        input.surgeryCategory === 'emergency' ||
        input.surgeryCategory === 'none',
      'Select surgery category (or none if non-operative).',
    );
    // Allow 'none' for non-operative with organ failure → 5 points
  }
  req(errors, 'renalFailure', input.renalFailure != null, 'Select renal failure status.');
  req(
    errors,
    'temperature',
    input.temperature != null && Number.isFinite(input.temperature),
    'Enter temperature.',
  );
  req(
    errors,
    'gcs',
    input.gcs != null && input.gcs >= 3 && input.gcs <= 15,
    'GCS must be 3–15.',
  );
  req(errors, 'map', input.map != null && input.map > 0, 'Enter MAP.');
  req(
    errors,
    'heartRate',
    input.heartRate != null && input.heartRate > 0,
    'Enter heart rate.',
  );
  req(
    errors,
    'respiratoryRate',
    input.respiratoryRate != null && input.respiratoryRate >= 0,
    'Enter respiratory rate.',
  );
  req(errors, 'fio2Branch', input.fio2Branch != null, 'Select FiO₂ branch.');
  if (input.fio2Branch === 'lt50') {
    req(errors, 'pao2Band', input.pao2Band != null, 'Select PaO₂ band.');
  }
  if (input.fio2Branch === 'gte50') {
    req(
      errors,
      'aaGradient',
      input.aaGradient != null && input.aaGradient >= 0,
      'Enter A–a gradient.',
    );
  }
  req(
    errors,
    'hematocrit',
    input.hematocrit != null && Number.isFinite(input.hematocrit),
    'Enter hematocrit.',
  );
  req(
    errors,
    'wbcPerUl',
    input.wbcPerUl != null && input.wbcPerUl >= 0,
    'Enter WBC per µL.',
  );
  req(
    errors,
    'arterialPh',
    input.arterialPh != null && input.arterialPh > 6 && input.arterialPh < 8,
    'Enter arterial pH.',
  );
  req(
    errors,
    'potassium',
    input.potassium != null && Number.isFinite(input.potassium),
    'Enter potassium.',
  );
  req(
    errors,
    'sodium',
    input.sodium != null && Number.isFinite(input.sodium),
    'Enter sodium.',
  );
  req(
    errors,
    'creatinine',
    input.creatinine != null && Number.isFinite(input.creatinine),
    'Enter creatinine.',
  );

  if (Object.keys(errors).length > 0) {
    return { errors, result: null };
  }

  return { errors: {}, result: calculateApacheIi(input) };
}

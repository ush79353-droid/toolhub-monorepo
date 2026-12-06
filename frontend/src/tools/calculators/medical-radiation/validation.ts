import {
  EXAMS_BY_PROCEDURE,
  PROCEDURE_CATEGORIES,
  getExamOption,
  isCustomExam,
} from './dose-catalog';
import { calculateMedicalRadiation } from './calculation';
import type {
  MedicalRadiationFieldErrors,
  MedicalRadiationInput,
  MedicalRadiationResult,
  ProcedureCategory,
} from './types';

export interface MedicalRadiationValidation {
  isValid: boolean;
  errors: MedicalRadiationFieldErrors;
  result: MedicalRadiationResult | null;
  /** Resolved per-exam dose (mSv) for display when preset. */
  resolvedEffectiveDoseMSv: number | null;
}

function parseNumber(raw: string): {
  value: number | null;
  blank: boolean;
  invalid: boolean;
} {
  const cleaned = raw.trim().replace(/,/g, '');
  if (cleaned === '') return { value: null, blank: true, invalid: false };
  const value = Number(cleaned);
  if (!Number.isFinite(value)) {
    return { value: null, blank: false, invalid: true };
  }
  return { value, blank: false, invalid: false };
}

export function coerceInputForProcedureChange(
  input: MedicalRadiationInput,
  procedure: ProcedureCategory,
): MedicalRadiationInput {
  const exams = EXAMS_BY_PROCEDURE[procedure];
  const keepsExam = exams.some((e) => e.id === input.examId);
  const nextExamId = keepsExam ? input.examId : (exams[0]?.id ?? 'custom');
  return {
    ...input,
    procedure,
    examId: nextExamId,
    customEffectiveDoseMSv:
      isCustomExam(nextExamId) && keepsExam ? input.customEffectiveDoseMSv : '',
  };
}

export function resolveEffectiveDoseMSv(
  input: MedicalRadiationInput,
): { dose: number | null; error?: string } {
  const exam = getExamOption(input.procedure, input.examId);
  if (!exam) {
    return { dose: null, error: 'Select a valid exam type.' };
  }
  if (isCustomExam(input.examId)) {
    const parsed = parseNumber(input.customEffectiveDoseMSv);
    if (parsed.blank || parsed.invalid || parsed.value === null) {
      return { dose: null, error: 'Enter a positive custom effective dose (mSv).' };
    }
    if (!(parsed.value > 0)) {
      return { dose: null, error: 'Custom effective dose must be greater than zero.' };
    }
    return { dose: parsed.value };
  }
  if (exam.effectiveDoseMSv == null || !(exam.effectiveDoseMSv > 0)) {
    return { dose: null, error: 'Missing dose for selected exam.' };
  }
  return { dose: exam.effectiveDoseMSv };
}

export function validateMedicalRadiationInput(
  input: MedicalRadiationInput,
): MedicalRadiationValidation {
  const errors: MedicalRadiationFieldErrors = {};
  const countParsed = parseNumber(input.examCount);

  if (countParsed.blank) {
    return {
      isValid: false,
      errors: {},
      result: null,
      resolvedEffectiveDoseMSv: null,
    };
  }
  if (
    countParsed.invalid ||
    countParsed.value === null ||
    countParsed.value < 0 ||
    !Number.isInteger(countParsed.value)
  ) {
    errors.examCount = 'Enter a whole number of exams (0 or more).';
  }

  const doseResolution = resolveEffectiveDoseMSv(input);
  if (doseResolution.error) {
    if (isCustomExam(input.examId)) {
      errors.customEffectiveDoseMSv = doseResolution.error;
    } else {
      errors.form = doseResolution.error;
    }
  }

  if (Object.keys(errors).length > 0) {
    return {
      isValid: false,
      errors,
      result: null,
      resolvedEffectiveDoseMSv: doseResolution.dose,
    };
  }

  const procedureLabel =
    PROCEDURE_CATEGORIES.find((c) => c.id === input.procedure)?.label ?? input.procedure;
  const exam = getExamOption(input.procedure, input.examId);

  const result = calculateMedicalRadiation({
    effectiveDosePerExamMSv: doseResolution.dose!,
    examCount: countParsed.value!,
    examLabel: exam?.label ?? input.examId,
    procedureLabel,
  });

  if (!result) {
    return {
      isValid: false,
      errors: { form: 'Could not compute medical radiation dose.' },
      result: null,
      resolvedEffectiveDoseMSv: doseResolution.dose,
    };
  }

  return {
    isValid: true,
    errors: {},
    result,
    resolvedEffectiveDoseMSv: doseResolution.dose,
  };
}
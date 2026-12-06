import {
  DEFAULT_EXAM_ID,
  DEFAULT_PROCEDURE,
  type ProcedureCategory,
} from './dose-catalog';

export type { ProcedureCategory } from './dose-catalog';

export interface MedicalRadiationInput {
  procedure: ProcedureCategory;
  examId: string;
  /** Whole-number count of identical exams. */
  examCount: string;
  /** Used when exam type is Custom (mSv per exam). */
  customEffectiveDoseMSv: string;
}

export interface MedicalRadiationResult {
  effectiveDosePerExamMSv: number;
  examCount: number;
  totalDoseMSv: number;
  formattedEffectiveDose: string;
  formattedTotalDose: string;
  percentOfAnnualUS: number;
  percentOfNaturalBackground: number;
  formattedPercentAnnual: string;
  formattedPercentBackground: string;
  examLabel: string;
  procedureLabel: string;
  sourceNote: string;
  disclaimer: string;
}

export type MedicalRadiationFieldErrors = {
  form?: string;
  examCount?: string;
  customEffectiveDoseMSv?: string;
};

export function createDefaultInput(): MedicalRadiationInput {
  return {
    procedure: DEFAULT_PROCEDURE,
    examId: DEFAULT_EXAM_ID,
    examCount: '1',
    customEffectiveDoseMSv: '',
  };
}

export function createEmptyInput(): MedicalRadiationInput {
  return {
    procedure: DEFAULT_PROCEDURE,
    examId: DEFAULT_EXAM_ID,
    examCount: '',
    customEffectiveDoseMSv: '',
  };
}

export function inputsEqual(
  a: MedicalRadiationInput,
  b: MedicalRadiationInput,
): boolean {
  return (
    a.procedure === b.procedure &&
    a.examId === b.examId &&
    a.examCount === b.examCount &&
    a.customEffectiveDoseMSv === b.customEffectiveDoseMSv
  );
}
import { calculateAiJobRisk } from './calculation';
import {
  AI_USAGE_OPTIONS,
  INDUSTRIES,
  RESPONSIBILITIES,
  WORK_CHARACTERISTIC_OPTIONS,
  type AiJobRiskFieldErrors,
  type AiJobRiskInput,
  type AiJobRiskResult,
  type AiUsage,
  type ResponsibilityId,
  type WorkCharacteristic,
} from './types';

const RESP_IDS = new Set(RESPONSIBILITIES.map((r) => r.id));
const WORK_IDS = new Set(WORK_CHARACTERISTIC_OPTIONS.map((o) => o.id));
const USAGE_IDS = new Set(AI_USAGE_OPTIONS.map((o) => o.id));

export function evaluateAiJobRisk(input: AiJobRiskInput): {
  errors: AiJobRiskFieldErrors;
  result: AiJobRiskResult | null;
} {
  const errors: AiJobRiskFieldErrors = {};

  const occupation = input.occupation.trim();
  if (!occupation) {
    errors.occupation = 'Enter or select your occupation.';
  } else if (occupation.length > 120) {
    errors.occupation = 'Occupation must be 120 characters or fewer.';
  }

  const industry = input.industry.trim();
  if (!industry) {
    errors.industry = 'Select an industry.';
  } else if (!INDUSTRIES.includes(industry)) {
    errors.industry = 'Select an industry from the list.';
  }

  const responsibilities = input.responsibilities.filter((id) =>
    RESP_IDS.has(id)
  );
  if (responsibilities.length === 0) {
    errors.responsibilities = 'Select at least one job responsibility.';
  }

  if (responsibilities.includes('other')) {
    const other = input.otherResponsibility.trim();
    if (!other) {
      errors.otherResponsibility =
        'Describe your other responsibility, or uncheck Other.';
    } else if (other.length > 160) {
      errors.otherResponsibility =
        'Other responsibility must be 160 characters or fewer.';
    }
  }

  if (!input.workCharacteristic || !WORK_IDS.has(input.workCharacteristic as WorkCharacteristic)) {
    errors.workCharacteristic = 'Select how you would describe your work.';
  }

  if (!input.aiUsage || !USAGE_IDS.has(input.aiUsage as AiUsage)) {
    errors.aiUsage = 'Select how much AI is involved in your work.';
  }

  if (Object.keys(errors).length > 0) {
    return { errors, result: null };
  }

  try {
    const normalized: AiJobRiskInput = {
      ...input,
      occupation,
      industry,
      responsibilities: responsibilities as ResponsibilityId[],
    };
    return { errors, result: calculateAiJobRisk(normalized) };
  } catch {
    return {
      errors: { form: 'Unable to assess with the current selections.' },
      result: null,
    };
  }
}

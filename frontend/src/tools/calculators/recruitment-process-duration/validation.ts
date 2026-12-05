import { calculateRecruitment } from './calculation';
import type {
  RecruitmentFieldErrors,
  RecruitmentInput,
  RecruitmentResult,
  TimeUnit,
} from './types';

function parseNonNegDuration(raw: string): number | null {
  const t = raw.trim();
  if (!t) return null;
  if (!/^\d+(\.\d+)?$/.test(t)) return null;
  const n = Number(t);
  if (!Number.isFinite(n) || n < 0) return null;
  return n;
}

function parseNonNegInt(raw: string): number | null {
  const t = raw.trim();
  if (!t) return null;
  if (!/^\d+$/.test(t)) return null;
  const n = Number(t);
  if (!Number.isFinite(n) || n < 0 || !Number.isInteger(n)) return null;
  return n;
}

function parsePositiveInt(raw: string): number | null {
  const n = parseNonNegInt(raw);
  if (n == null || n <= 0) return null;
  return n;
}

function requireDuration(
  raw: string,
  empty: string,
  invalid: string
): string | undefined {
  if (!raw.trim()) return empty;
  if (parseNonNegDuration(raw) == null) return invalid;
  return undefined;
}

function requireNonNegInt(
  raw: string,
  empty: string,
  invalid: string
): string | undefined {
  if (!raw.trim()) return empty;
  if (parseNonNegInt(raw) == null) return invalid;
  return undefined;
}

function requirePositiveInt(
  raw: string,
  empty: string,
  invalid: string
): string | undefined {
  if (!raw.trim()) return empty;
  if (parsePositiveInt(raw) == null) return invalid;
  return undefined;
}

const UNITS: readonly TimeUnit[] = ['min', 'h'];

export function evaluateRecruitment(input: RecruitmentInput): {
  errors: RecruitmentFieldErrors;
  result: RecruitmentResult | null;
} {
  const errors: RecruitmentFieldErrors = {};

  const checkUnit = (u: TimeUnit) => UNITS.includes(u);

  if (
    !checkUnit(input.skillTimeUnit) ||
    !checkUnit(input.cvTimeUnit) ||
    !checkUnit(input.phoneTimeUnit) ||
    !checkUnit(input.otherTimeUnit) ||
    !checkUnit(input.referenceTimeUnit) ||
    !checkUnit(input.offerTimeUnit)
  ) {
    return { errors: { form: 'Select valid time units.' }, result: null };
  }

  errors.skillTime = requireDuration(
    input.skillTime,
    'Enter skill screening time.',
    'Enter a non-negative duration.'
  );
  errors.skillApplicants = requireNonNegInt(
    input.skillApplicants,
    'Enter skill-screened applicants.',
    'Enter a whole number ≥ 0.'
  );
  errors.cvTime = requireDuration(
    input.cvTime,
    'Enter CV screening time.',
    'Enter a non-negative duration.'
  );
  errors.cvApplicants = requireNonNegInt(
    input.cvApplicants,
    'Enter CV-screened applicants.',
    'Enter a whole number ≥ 0.'
  );
  errors.phoneTime = requireDuration(
    input.phoneTime,
    'Enter phone screening time.',
    'Enter a non-negative duration.'
  );
  errors.phoneApplicants = requireNonNegInt(
    input.phoneApplicants,
    'Enter phone-screened applicants.',
    'Enter a whole number ≥ 0.'
  );
  errors.otherTime = requireDuration(
    input.otherTime,
    'Enter other screening time.',
    'Enter a non-negative duration.'
  );
  errors.otherApplicants = requireNonNegInt(
    input.otherApplicants,
    'Enter other-screened applicants.',
    'Enter a whole number ≥ 0.'
  );
  errors.screeningRecruiters = requirePositiveInt(
    input.screeningRecruiters,
    'Enter screening recruiters.',
    'Enter a whole number ≥ 1.'
  );

  if (input.interviewRounds < 1 || input.interviewRounds > 5) {
    errors.form = 'Select 1–5 interview rounds.';
  }

  for (let i = 0; i < input.interviewRounds; i += 1) {
    const round = input.rounds[i]!;
    if (!checkUnit(round.durationUnit)) {
      errors[`round${i}Duration`] = 'Select a valid unit.';
    }
    errors[`round${i}Duration`] =
      errors[`round${i}Duration`] ??
      requireDuration(
        round.duration,
        `Enter interview #${i + 1} duration.`,
        'Enter a non-negative duration.'
      );
    errors[`round${i}Count`] = requireNonNegInt(
      round.count,
      `Enter interviews in round #${i + 1}.`,
      'Enter a whole number ≥ 0.'
    );
  }

  errors.interviewers = requirePositiveInt(
    input.interviewers,
    'Enter number of interviewers.',
    'Enter a whole number ≥ 1.'
  );

  errors.referenceTime = requireDuration(
    input.referenceTime,
    'Enter reference-checking time.',
    'Enter a non-negative duration.'
  );
  errors.offerTime = requireDuration(
    input.offerTime,
    'Enter offer discussion time.',
    'Enter a non-negative duration.'
  );
  errors.offerCandidates = requireNonNegInt(
    input.offerCandidates,
    'Enter offer-stage candidates.',
    'Enter a whole number ≥ 0.'
  );
  errors.offerRecruiters = requirePositiveInt(
    input.offerRecruiters,
    'Enter offer-stage recruiters.',
    'Enter a whole number ≥ 1.'
  );

  for (const key of Object.keys(errors)) {
    if (errors[key] == null) delete errors[key];
  }

  if (Object.keys(errors).length > 0) {
    return { errors, result: null };
  }

  try {
    return { errors, result: calculateRecruitment(input) };
  } catch {
    return {
      errors: { form: 'Unable to calculate with the current inputs.' },
      result: null,
    };
  }
}

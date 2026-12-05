import { calculateWhatGradeWasIInYear } from './calculation';
import type {
  GradeId,
  WhatGradeWasIInYearFieldErrors,
  WhatGradeWasIInYearInput,
  WhatGradeWasIInYearResult,
} from './types';
import {
  GRADE_OPTIONS,
  YEAR_RANGE_START,
  yearRangeEnd,
} from './types';

function parseYear(raw: string): {
  value: number | null;
  blank: boolean;
  invalid: boolean;
} {
  const cleaned = raw.trim();
  if (cleaned === '') return { value: null, blank: true, invalid: false };
  if (!/^\d{4}$/.test(cleaned)) {
    return { value: null, blank: false, invalid: true };
  }
  const n = Number(cleaned);
  if (!Number.isFinite(n) || !Number.isInteger(n)) {
    return { value: null, blank: false, invalid: true };
  }
  return { value: n, blank: false, invalid: false };
}

export function evaluateWhatGradeWasIInYear(
  input: WhatGradeWasIInYearInput,
  nowYear = new Date().getFullYear()
): {
  errors: WhatGradeWasIInYearFieldErrors;
  result: WhatGradeWasIInYearResult | null;
} {
  const errors: WhatGradeWasIInYearFieldErrors = {};
  const maxYear = yearRangeEnd(nowYear);

  if (!GRADE_OPTIONS.some((g) => g.id === input.startingGradeId)) {
    errors.startingGradeId = 'Please select a valid starting grade.';
  }

  const startY = parseYear(input.schoolYearBeginning);
  if (startY.blank || startY.invalid || startY.value == null) {
    errors.schoolYearBeginning = 'Please select the school year beginning.';
  } else if (
    startY.value < YEAR_RANGE_START ||
    startY.value > maxYear
  ) {
    errors.schoolYearBeginning = 'School year beginning is out of range.';
  }

  const interestY = parseYear(input.yearOfInterest);
  if (interestY.blank) {
    errors.yearOfInterest = 'Please select a year of interest.';
  } else if (interestY.invalid || interestY.value == null) {
    errors.yearOfInterest = 'Please select a valid year of interest.';
  } else if (
    interestY.value < YEAR_RANGE_START ||
    interestY.value > maxYear
  ) {
    errors.yearOfInterest = 'Year of interest is out of range.';
  }

  if (Object.keys(errors).length > 0) {
    return { errors, result: null };
  }

  try {
    return {
      errors,
      result: calculateWhatGradeWasIInYear({
        startingGradeId: input.startingGradeId as GradeId,
        schoolYearBeginning: startY.value!,
        yearOfInterest: interestY.value!,
      }),
    };
  } catch {
    return {
      errors: { form: 'Unable to calculate grade for that year.' },
      result: null,
    };
  }
}

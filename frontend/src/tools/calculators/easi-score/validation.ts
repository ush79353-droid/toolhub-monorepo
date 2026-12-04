import { calculateEasi, REGIONS } from './calculation';
import type {
  AreaScore,
  EasiFieldErrors,
  EasiInput,
  EasiRegionInput,
  EasiResult,
  SeverityScore,
} from './types';

export interface EasiValidation {
  isValid: boolean;
  errors: EasiFieldErrors;
  result: EasiResult | null;
  answeredRegions: number;
}

function parseArea(v: AreaScore): number | null {
  if (v === '') return null;
  const n = Number(v);
  if (!Number.isInteger(n) || n < 0 || n > 6) return null;
  return n;
}

function parseSev(v: SeverityScore): number | null {
  if (v === '') return null;
  const n = Number(v);
  if (!Number.isInteger(n) || n < 0 || n > 3) return null;
  return n;
}

function regionComplete(r: EasiRegionInput): boolean {
  return (
    parseArea(r.area) !== null &&
    parseSev(r.redness) !== null &&
    parseSev(r.thickness) !== null &&
    parseSev(r.scratching) !== null &&
    parseSev(r.lichenification) !== null
  );
}

export function validateEasiInput(input: EasiInput): EasiValidation {
  const errors: EasiFieldErrors = {};
  let answeredRegions = 0;
  for (const region of REGIONS) {
    if (regionComplete(input[region])) answeredRegions += 1;
  }

  if (input.ageGroup === '' && answeredRegions === 0) {
    return { isValid: false, errors: {}, result: null, answeredRegions: 0 };
  }

  if (input.ageGroup === '') {
    errors.ageGroup = 'Select age group (under 8 or 8 and over).';
    return { isValid: false, errors, result: null, answeredRegions };
  }

  if (answeredRegions < REGIONS.length) {
    return { isValid: false, errors: {}, result: null, answeredRegions };
  }

  const regions = {} as Parameters<typeof calculateEasi>[0]['regions'];
  for (const region of REGIONS) {
    const r = input[region];
    regions[region] = {
      area: parseArea(r.area)!,
      redness: parseSev(r.redness)!,
      thickness: parseSev(r.thickness)!,
      scratching: parseSev(r.scratching)!,
      lichenification: parseSev(r.lichenification)!,
    };
  }

  const result = calculateEasi({
    ageGroup: input.ageGroup,
    regions,
  });
  return { isValid: true, errors: {}, result, answeredRegions };
}

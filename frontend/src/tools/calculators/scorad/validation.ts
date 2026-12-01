import { calculateScorad } from './calculation';
import type {
  Intensity,
  ScoradFieldErrors,
  ScoradInput,
  ScoradResult,
} from './types';

export interface ScoradValidation {
  errors: ScoradFieldErrors;
  result: ScoradResult | null;
}

function parsePct(raw: string, key: keyof ScoradFieldErrors, errors: ScoradFieldErrors): number | null {
  const t = raw.trim();
  if (t === '') {
    errors[key] = 'Enter a percentage (0–100).';
    return null;
  }
  const n = Number(t);
  if (!Number.isFinite(n) || n < 0 || n > 100) {
    errors[key] = 'Must be 0–100%.';
    return null;
  }
  return n;
}

function parseSymptom(raw: string, key: 'pruritusRaw' | 'sleeplessnessRaw', errors: ScoradFieldErrors): number | null {
  const t = raw.trim();
  if (t === '') {
    errors[key] = 'Enter 0–10.';
    return null;
  }
  const n = Number(t);
  if (!Number.isFinite(n) || n < 0 || n > 10) {
    errors[key] = 'Must be 0–10.';
    return null;
  }
  return n;
}

export function validateScoradInput(input: ScoradInput): ScoradValidation {
  const errors: ScoradFieldErrors = {};
  const headNeck = parsePct(input.headNeckRaw, 'headNeckRaw', errors);
  const upperLimbs = parsePct(input.upperLimbsRaw, 'upperLimbsRaw', errors);
  const anteriorTrunk = parsePct(
    input.anteriorTrunkRaw,
    'anteriorTrunkRaw',
    errors,
  );
  const back = parsePct(input.backRaw, 'backRaw', errors);
  const lowerLimbs = parsePct(input.lowerLimbsRaw, 'lowerLimbsRaw', errors);
  const genitals = parsePct(input.genitalsRaw, 'genitalsRaw', errors);
  const pruritus = parseSymptom(input.pruritusRaw, 'pruritusRaw', errors);
  const sleeplessness = parseSymptom(
    input.sleeplessnessRaw,
    'sleeplessnessRaw',
    errors,
  );

  if (Object.keys(errors).length > 0) return { errors, result: null };

  return {
    errors: {},
    result: calculateScorad({
      regions: {
        headNeck: headNeck!,
        upperLimbs: upperLimbs!,
        anteriorTrunk: anteriorTrunk!,
        back: back!,
        lowerLimbs: lowerLimbs!,
        genitals: genitals!,
      },
      intensities: [
        input.erythema,
        input.edema,
        input.oozing,
        input.excoriation,
        input.lichenification,
        input.dryness,
      ] as [Intensity, Intensity, Intensity, Intensity, Intensity, Intensity],
      pruritus: pruritus!,
      sleeplessness: sleeplessness!,
    }),
  };
}

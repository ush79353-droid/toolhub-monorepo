import { calculateBeamDeflection } from './calculation';
import type {
  BeamDeflectionFieldErrors,
  BeamDeflectionInput,
  BeamDeflectionResult,
} from './types';

export interface BeamDeflectionValidation {
  isValid: boolean;
  errors: BeamDeflectionFieldErrors;
  result: BeamDeflectionResult | null;
}

function parseNumber(raw: string): {
  value: number | null;
  blank: boolean;
  invalid: boolean;
} {
  const cleaned = raw.trim().replace(/,/g, '');
  if (cleaned === '') return { value: null, blank: true, invalid: false };
  const value = Number(cleaned);
  if (!Number.isFinite(value)) return { value: null, blank: false, invalid: true };
  return { value, blank: false, invalid: false };
}

export function validateBeamDeflectionInput(
  input: BeamDeflectionInput,
): BeamDeflectionValidation {
  const span = parseNumber(input.span);
  const point = parseNumber(input.pointLoad);
  const dist = parseNumber(input.loadDistance);
  const distLoad = parseNumber(input.distributedLoad);
  const moment = parseNumber(input.moment);
  const E = parseNumber(input.modulusE);
  const I = parseNumber(input.inertiaI);
  const EI = parseNumber(input.flexuralEI);

  if (
    span.blank &&
    point.blank &&
    dist.blank &&
    distLoad.blank &&
    moment.blank &&
    E.blank &&
    I.blank &&
    EI.blank
  ) {
    return { isValid: false, errors: {}, result: null };
  }

  const errors: BeamDeflectionFieldErrors = {};
  if (span.blank || span.invalid || span.value === null || span.value <= 0) {
    errors.span = 'Enter a positive span length (m).';
  }

  const needsPoint =
    (input.support === 'simply-supported' &&
      (input.simplyLoad === 'midspan' || input.simplyLoad === 'off-center')) ||
    (input.support === 'cantilever' && input.cantileverLoad === 'end-point');
  const needsDist =
    (input.support === 'simply-supported' &&
      (input.simplyLoad === 'uniform' || input.simplyLoad === 'triangular')) ||
    (input.support === 'cantilever' && input.cantileverLoad === 'uniform');
  const needsMoment =
    (input.support === 'simply-supported' && input.simplyLoad === 'moment') ||
    (input.support === 'cantilever' && input.cantileverLoad === 'end-moment');
  const needsA =
    input.support === 'simply-supported' && input.simplyLoad === 'off-center';

  if (needsPoint) {
    if (point.blank || point.invalid || point.value === null || point.value <= 0) {
      errors.pointLoad = 'Enter a positive point load (kN).';
    }
  }
  if (needsA) {
    if (dist.blank || dist.invalid || dist.value === null || dist.value <= 0) {
      errors.loadDistance = 'Enter load distance a (m) between 0 and L.';
    }
  }
  if (needsDist) {
    if (
      distLoad.blank ||
      distLoad.invalid ||
      distLoad.value === null ||
      distLoad.value <= 0
    ) {
      errors.distributedLoad = 'Enter a positive distributed load (kN/m).';
    }
  }
  if (needsMoment) {
    if (moment.blank || moment.invalid || moment.value === null || moment.value <= 0) {
      errors.moment = 'Enter a positive moment (kN·m).';
    }
  }

  const hasEI = !EI.blank && !EI.invalid && EI.value !== null && EI.value > 0;
  const hasE = !E.blank && !E.invalid && E.value !== null && E.value > 0;
  const hasI = !I.blank && !I.invalid && I.value !== null && I.value > 0;
  if (!hasEI && !(hasE && hasI)) {
    if (!hasE) errors.modulusE = 'Enter E (MPa) or EI.';
    if (!hasI) errors.inertiaI = 'Enter Ix (m⁴) or EI.';
    if (EI.invalid) errors.flexuralEI = 'Enter a positive EI, or leave blank.';
  }
  if (EI.invalid || (EI.value !== null && EI.value < 0)) {
    errors.flexuralEI = 'EI must be positive if provided.';
  }

  if (Object.keys(errors).length > 0) {
    return { isValid: false, errors, result: null };
  }

  try {
    const result = calculateBeamDeflection({
      support: input.support,
      simplyLoad: input.simplyLoad,
      cantileverLoad: input.cantileverLoad,
      L_m: span.value!,
      P_N: (point.value ?? 0) * 1000,
      a_m: dist.value ?? 0,
      w_Npm: (distLoad.value ?? 0) * 1000,
      M_Nm: (moment.value ?? 0) * 1000,
      E_Pa: hasE ? E.value! * 1e6 : null,
      I_m4: hasI ? I.value! : null,
      EI_Nm2: hasEI ? EI.value! * 1e6 : null,
    });
    return { isValid: true, errors: {}, result };
  } catch (e) {
    return {
      isValid: false,
      errors: {
        form:
          e instanceof Error ? e.message : 'Could not calculate deflection.',
      },
      result: null,
    };
  }
}

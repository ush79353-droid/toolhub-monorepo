import { calculateNedocs, toHours } from './calculation';
import type {
  NedocsFieldErrors,
  NedocsInput,
  NedocsResult,
} from './types';

export interface NedocsValidation {
  errors: NedocsFieldErrors;
  result: NedocsResult | null;
  unavailableReason: string | null;
}

function parseNonNeg(
  raw: string,
  label: string,
): { ok: true; n: number } | { ok: false; error: string } {
  if (raw.trim() === '') return { ok: false, error: '' };
  const n = Number(raw);
  if (!Number.isFinite(n) || n < 0) {
    return { ok: false, error: `Enter a non-negative ${label}.` };
  }
  return { ok: true, n };
}

export function validateNedocsInput(input: NedocsInput): NedocsValidation {
  const fields = [
    input.edBedsRaw,
    input.hospitalBedsRaw,
    input.edPatientsRaw,
    input.criticalCareRaw,
    input.admitsRaw,
    input.lastAdmitWaitRaw,
    input.longestWrWaitRaw,
  ];
  if (fields.some((f) => f.trim() === '')) {
    return { errors: {}, result: null, unavailableReason: null };
  }

  const errors: NedocsFieldErrors = {};
  const edBeds = parseNonNeg(input.edBedsRaw, 'ED beds');
  const hospitalBeds = parseNonNeg(input.hospitalBedsRaw, 'hospital beds');
  const edPatients = parseNonNeg(input.edPatientsRaw, 'ED patients');
  const critical = parseNonNeg(input.criticalCareRaw, 'critical care count');
  const admits = parseNonNeg(input.admitsRaw, 'admits');
  const admitWait = parseNonNeg(input.lastAdmitWaitRaw, 'admit wait');
  const wrWait = parseNonNeg(input.longestWrWaitRaw, 'waiting-room wait');

  if (!edBeds.ok) errors.edBedsRaw = edBeds.error || 'Required';
  if (!hospitalBeds.ok) errors.hospitalBedsRaw = hospitalBeds.error || 'Required';
  if (!edPatients.ok) errors.edPatientsRaw = edPatients.error || 'Required';
  if (!critical.ok) errors.criticalCareRaw = critical.error || 'Required';
  if (!admits.ok) errors.admitsRaw = admits.error || 'Required';
  if (!admitWait.ok) errors.lastAdmitWaitRaw = admitWait.error || 'Required';
  if (!wrWait.ok) errors.longestWrWaitRaw = wrWait.error || 'Required';

  if (Object.keys(errors).length > 0) {
    return { errors, result: null, unavailableReason: null };
  }

  if (
    !edBeds.ok ||
    !hospitalBeds.ok ||
    !edPatients.ok ||
    !critical.ok ||
    !admits.ok ||
    !admitWait.ok ||
    !wrWait.ok
  ) {
    return { errors, result: null, unavailableReason: null };
  }

  const computed = calculateNedocs({
    edBeds: edBeds.n,
    hospitalBeds: hospitalBeds.n,
    edPatients: edPatients.n,
    criticalCare: critical.n,
    admits: admits.n,
    lastAdmitWaitHours: toHours(admitWait.n, input.lastAdmitWaitUnit),
    longestWrWaitHours: toHours(wrWait.n, input.longestWrWaitUnit),
  });

  if ('error' in computed) {
    return { errors: {}, result: null, unavailableReason: computed.error };
  }

  return { errors: {}, result: computed, unavailableReason: null };
}

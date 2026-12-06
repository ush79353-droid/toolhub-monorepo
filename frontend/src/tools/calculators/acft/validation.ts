import {
  calculateAcft,
  ftToM,
  kgToLb,
  lbToKg,
  mToFt,
  normalizeDeadlift,
  normalizeThrow,
  toSeconds,
} from './calculation';
import type {
  AcftFieldErrors,
  AcftInput,
  AcftResult,
  DistanceUnit,
  WeightUnit,
} from './types';

export interface AcftValidation {
  isValid: boolean;
  errors: AcftFieldErrors;
  result: AcftResult | null;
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

export function formatMeasure(value: number, digits = 4): string {
  return String(Number(value.toFixed(digits)));
}

export function convertWeightDisplay(
  raw: string,
  from: WeightUnit,
  to: WeightUnit,
): string {
  if (from === to) return raw;
  const p = parseNumber(raw);
  if (p.value === null) return raw;
  const lb = from === 'kg' ? kgToLb(p.value) : p.value;
  return formatMeasure(to === 'kg' ? lbToKg(lb) : lb);
}

export function convertDistanceDisplay(
  raw: string,
  from: DistanceUnit,
  to: DistanceUnit,
): string {
  if (from === to) return raw;
  const p = parseNumber(raw);
  if (p.value === null) return raw;
  const m = from === 'ft' ? ftToM(p.value) : p.value;
  return formatMeasure(to === 'ft' ? mToFt(m) : m);
}

export function validateAcftInput(input: AcftInput): AcftValidation {
  const errors: AcftFieldErrors = {};
  const dl = parseNumber(input.deadlift);
  const pt = parseNumber(input.powerThrow);
  const pu = parseNumber(input.pushUps);
  const sdcM = parseNumber(input.sdcMin);
  const sdcS = parseNumber(input.sdcSec);
  const ltk = parseNumber(input.legTucks);
  const plkM = parseNumber(input.plankMin);
  const plkS = parseNumber(input.plankSec);
  const runM = parseNumber(input.runMin);
  const runS = parseNumber(input.runSec);

  const coreBlank =
    input.coreEvent === 'plank'
      ? plkM.blank && plkS.blank
      : ltk.blank;
  const allBlank =
    dl.blank &&
    pt.blank &&
    pu.blank &&
    sdcM.blank &&
    sdcS.blank &&
    coreBlank &&
    runM.blank &&
    runS.blank;
  if (allBlank) return { isValid: false, errors: {}, result: null };

  if (dl.blank || dl.invalid || dl.value === null || !(dl.value > 0)) {
    errors.deadlift = 'Enter a positive deadlift.';
  }
  if (pt.blank || pt.invalid || pt.value === null || !(pt.value > 0)) {
    errors.powerThrow = 'Enter a positive power-throw distance.';
  }
  if (pu.blank || pu.invalid || pu.value === null || pu.value < 0 || !Number.isInteger(pu.value)) {
    errors.pushUps = 'Enter a non-negative whole number of push-ups.';
  }
  if (
    sdcM.blank ||
    sdcS.blank ||
    sdcM.invalid ||
    sdcS.invalid ||
    sdcM.value === null ||
    sdcS.value === null ||
    sdcM.value < 0 ||
    sdcS.value < 0 ||
    sdcS.value >= 60
  ) {
    errors.sdc = 'Enter sprint-drag-carry as min and sec (0–59).';
  }
  if (input.coreEvent === 'legTuck') {
    if (ltk.blank || ltk.invalid || ltk.value === null || ltk.value < 0 || !Number.isInteger(ltk.value)) {
      errors.core = 'Enter a non-negative whole number of leg tucks.';
    }
  } else if (
    plkM.blank ||
    plkS.blank ||
    plkM.invalid ||
    plkS.invalid ||
    plkM.value === null ||
    plkS.value === null ||
    plkM.value < 0 ||
    plkS.value < 0 ||
    plkS.value >= 60
  ) {
    errors.core = 'Enter plank duration as min and sec (0–59).';
  }
  if (
    runM.blank ||
    runS.blank ||
    runM.invalid ||
    runS.invalid ||
    runM.value === null ||
    runS.value === null ||
    runM.value < 0 ||
    runS.value < 0 ||
    runS.value >= 60
  ) {
    errors.run = 'Enter two-mile run as min and sec (0–59).';
  }

  if (Object.keys(errors).length > 0) {
    return { isValid: false, errors, result: null };
  }

  const result = calculateAcft({
    demand: input.demand,
    coreEvent: input.coreEvent,
    deadliftLb: normalizeDeadlift(dl.value!, input.deadliftUnit),
    powerThrowM: normalizeThrow(pt.value!, input.powerThrowUnit),
    pushUps: pu.value!,
    sdcSec: toSeconds(sdcM.value!, sdcS.value!),
    legTucks: input.coreEvent === 'legTuck' ? ltk.value! : 0,
    plankSec:
      input.coreEvent === 'plank' ? toSeconds(plkM.value!, plkS.value!) : 0,
    runSec: toSeconds(runM.value!, runS.value!),
  });
  if (!result) {
    return { isValid: false, errors: { form: 'Could not score ACFT.' }, result: null };
  }
  return { isValid: true, errors: {}, result };
}

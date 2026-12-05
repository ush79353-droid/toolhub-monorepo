import {
  calculatePulseWidthNs,
  convertTimeToNanoseconds,
  generateDutyCycleResult,
} from './calculation';
import type {
  DcFieldErrors,
  DutyCycleInput,
  DutyCycleResult,
} from './types';

function parseNumber(
  raw: string,
  label: string
): { value: number | null; error?: string } {
  const t = raw.trim().replace(/,/g, '');
  if (t === '') {
    return { value: null, error: `Please enter ${label}.` };
  }
  const n = Number(t);
  if (!Number.isFinite(n)) {
    return { value: null, error: `Please enter a valid numeric ${label}.` };
  }
  return { value: n };
}

export function evaluateDutyCycle(input: DutyCycleInput): {
  errors: DcFieldErrors;
  result: DutyCycleResult | null;
} {
  const errors: DcFieldErrors = {};

  const periodParsed = parseNumber(input.period, 'period (T)');
  if (periodParsed.error) errors.period = periodParsed.error;
  else if (periodParsed.value != null && !(periodParsed.value > 0)) {
    errors.period = 'Period must be greater than zero.';
  }

  let pulseOnNs: number | null = null;
  let periodNs: number | null = null;

  if (periodParsed.value != null && periodParsed.value > 0) {
    periodNs = convertTimeToNanoseconds(
      periodParsed.value,
      input.periodUnit
    );
  }

  if (input.mode === 'pwm') {
    const pw = parseNumber(input.pulseWidth, 'pulse width (tON)');
    if (pw.error) errors.pulseWidth = pw.error;
    else if (pw.value != null && pw.value < 0) {
      errors.pulseWidth = 'Pulse width cannot be negative.';
    } else if (pw.value != null) {
      pulseOnNs = convertTimeToNanoseconds(pw.value, input.pulseWidthUnit);
      if (periodNs != null && pulseOnNs > periodNs) {
        errors.pulseWidth =
          'Pulse width cannot exceed the period.';
      }
    }
  } else {
    const d = parseNumber(input.dutyCyclePct, 'duty cycle');
    if (d.error) errors.dutyCyclePct = d.error;
    else if (d.value != null && (d.value < 0 || d.value > 100)) {
      errors.dutyCyclePct = 'Duty cycle must be between 0% and 100%.';
    } else if (d.value != null && periodNs != null) {
      pulseOnNs = calculatePulseWidthNs(d.value, periodNs);
    }
  }

  if (
    Object.keys(errors).length > 0 ||
    pulseOnNs == null ||
    periodNs == null
  ) {
    return { errors, result: null };
  }

  const result = generateDutyCycleResult({
    pulseOnNs,
    periodNs,
    resultTimeUnit: input.resultTimeUnit,
  });

  return { errors, result };
}

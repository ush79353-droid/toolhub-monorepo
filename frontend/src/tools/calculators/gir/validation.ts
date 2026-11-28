import { calculateGir } from './calculation';
import type { GirFieldErrors, GirInput, GirResult } from './types';

export interface GirValidation {
  errors: GirFieldErrors;
  result: GirResult | null;
}

function parsePos(
  raw: string,
  blankOk: boolean,
): { value: number | null; error?: string } {
  if (raw.trim() === '') {
    return blankOk
      ? { value: null }
      : { value: null, error: 'Required.' };
  }
  const n = Number(raw);
  if (!Number.isFinite(n) || n < 0) {
    return { value: null, error: 'Enter a non-negative number.' };
  }
  return { value: n };
}

export function validateGirInput(input: GirInput): GirValidation {
  const errors: GirFieldErrors = {};
  const weightBlank = input.weightKgRaw.trim() === '';
  const weight = parsePos(input.weightKgRaw, true);
  if (weight.error) errors.weightKgRaw = weight.error;
  else if (!weightBlank && weight.value === 0) {
    errors.weightKgRaw = 'Enter a positive weight.';
  }

  const limit = input.mode === 'single' ? 1 : 3;
  const parsedStreams: { concentrationPercent: number; rateMlHr: number }[] =
    [];

  for (let i = 0; i < limit; i++) {
    const s = input.streams[i]!;
    const concKey = `stream${i}Conc` as keyof GirFieldErrors;
    const rateKey = `stream${i}Rate` as keyof GirFieldErrors;
    const bothBlank =
      s.concentrationPercentRaw.trim() === '' && s.rateMlHrRaw.trim() === '';

    if (input.mode === 'mix' && bothBlank) {
      // Optional unused mix slots
      continue;
    }

    const require = input.mode === 'single' || !bothBlank;
    const conc = parsePos(s.concentrationPercentRaw, !require);
    const rate = parsePos(s.rateMlHrRaw, !require);
    if (conc.error) errors[concKey] = conc.error;
    if (rate.error) errors[rateKey] = rate.error;

    if (
      require &&
      conc.value != null &&
      rate.value != null &&
      !conc.error &&
      !rate.error
    ) {
      parsedStreams.push({
        concentrationPercent: conc.value,
        rateMlHr: rate.value,
      });
    }
  }

  if (input.mode === 'mix' && parsedStreams.length === 0 && !weightBlank) {
    // Need at least one filled stream when weight entered
    errors.stream0Conc = 'Enter at least one dextrose stream.';
  }

  if (Object.keys(errors).length > 0) {
    return { errors, result: null };
  }

  if (weightBlank || weight.value == null || weight.value <= 0) {
    return { errors: {}, result: null };
  }

  if (parsedStreams.length === 0) {
    return { errors: {}, result: null };
  }

  return {
    errors: {},
    result: calculateGir(weight.value, parsedStreams),
  };
}

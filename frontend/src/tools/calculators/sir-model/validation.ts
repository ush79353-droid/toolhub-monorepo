import { calculateSir } from './calculation';
import type { SirFieldErrors, SirInput, SirResult } from './types';

export interface SirValidation {
  errors: SirFieldErrors;
  result: SirResult | null;
}

export function validateSirInput(input: SirInput): SirValidation {
  const errors: SirFieldErrors = {};

  const parsePos = (raw: string, label: string) => {
    if (raw.trim() === '') return { value: null as number | null, blank: true };
    const n = Number(raw);
    if (!Number.isFinite(n) || n < 0) {
      return {
        value: null as number | null,
        blank: false,
        error: `Enter a non-negative ${label}.`,
      };
    }
    return { value: n, blank: false };
  };

  const pop = parsePos(input.populationRaw, 'population');
  const sPct = parsePos(input.susceptiblePercentRaw, 'susceptible %');
  const iPct = parsePos(input.infectedPercentRaw, 'infected %');
  const rPct = parsePos(input.recoveredPercentRaw, 'recovered %');
  const days = parsePos(input.daysRaw, 'days');

  if (pop.error) errors.populationRaw = pop.error;
  else if (!pop.blank && pop.value === 0) {
    errors.populationRaw = 'Population must be positive.';
  }
  if (sPct.error) errors.susceptiblePercentRaw = sPct.error;
  if (iPct.error) errors.infectedPercentRaw = iPct.error;
  if (rPct.error) errors.recoveredPercentRaw = rPct.error;
  if (days.error) errors.daysRaw = days.error;
  else if (!days.blank && days.value === 0) {
    errors.daysRaw = 'Enter a positive number of days.';
  }

  if (
    pop.blank ||
    sPct.blank ||
    iPct.blank ||
    rPct.blank ||
    days.blank ||
    Object.keys(errors).length > 0
  ) {
    return {
      errors,
      result: Object.keys(errors).length > 0 ? null : null,
    };
  }

  const pctSum =
    (sPct.value ?? 0) + (iPct.value ?? 0) + (rPct.value ?? 0);
  if (Math.abs(pctSum - 100) > 0.05) {
    errors.compartments = `Susceptible + Infected + Recovered must equal 100% (now ${pctSum.toFixed(2)}%).`;
    return { errors, result: null };
  }

  const N = pop.value!;
  const S = (sPct.value! / 100) * N;
  const I = (iPct.value! / 100) * N;
  const R = (rPct.value! / 100) * N;

  return {
    errors: {},
    result: calculateSir(input, { N, S, I, R, days: days.value! }),
  };
}

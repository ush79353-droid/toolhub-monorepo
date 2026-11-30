import { calculateHotTub } from './calculation';
import type {
  HotTubFieldErrors,
  HotTubInput,
  HotTubResult,
} from './types';

function parseNum(raw: string): number | null {
  const t = raw.trim().replace(/,/g, '');
  if (!t) return null;
  const n = Number(t);
  return Number.isFinite(n) ? n : NaN;
}

export function validateHotTubInputs(input: HotTubInput): HotTubFieldErrors {
  const errors: HotTubFieldErrors = {};

  const power = parseNum(input.power);
  if (power === null) errors.power = 'Power consumption is required.';
  else if (Number.isNaN(power) || power < 0)
    errors.power = 'Power cannot be negative.';

  const rate = parseNum(input.electricityRate);
  if (rate === null) errors.electricityRate = 'Electricity rate is required.';
  else if (Number.isNaN(rate) || rate < 0)
    errors.electricityRate = 'Electricity rate cannot be negative.';

  const usage = parseNum(input.usage);
  if (usage === null) errors.usage = 'Usage time is required.';
  else if (Number.isNaN(usage) || usage < 0)
    errors.usage = 'Usage cannot be negative.';
  else if (input.usageUnit === 'h-day' && usage > 24)
    errors.usage = 'Hours per day cannot exceed 24.';
  else if (input.usageUnit === 'min-day' && usage > 24 * 60)
    errors.usage = 'Minutes per day cannot exceed 1,440.';

  if (input.mode === 'advanced') {
    const vol = parseNum(input.volume);
    if (vol === null) errors.volume = 'Water capacity is required.';
    else if (Number.isNaN(vol) || vol <= 0)
      errors.volume = 'Water capacity must be positive.';

    const t0 = parseNum(input.initialTemp);
    if (t0 === null) errors.initialTemp = 'Initial temperature is required.';
    else if (Number.isNaN(t0)) errors.initialTemp = 'Invalid temperature.';

    const t1 = parseNum(input.targetTemp);
    if (t1 === null) errors.targetTemp = 'Target temperature is required.';
    else if (Number.isNaN(t1)) errors.targetTemp = 'Invalid temperature.';

    const hp = parseNum(input.heaterPower);
    if (hp === null) errors.heaterPower = 'Heater power is required.';
    else if (Number.isNaN(hp) || hp <= 0)
      errors.heaterPower = 'Heater power must be positive.';

    const eff = parseNum(input.heaterEfficiency);
    if (eff === null) errors.heaterEfficiency = 'Efficiency is required.';
    else if (Number.isNaN(eff) || eff <= 0 || eff > 100)
      errors.heaterEfficiency = 'Efficiency must be greater than 0 and at most 100%.';

    const hh = parseNum(input.heaterHoursPerDay);
    if (hh === null) errors.heaterHoursPerDay = 'Heater hours are required.';
    else if (Number.isNaN(hh) || hh < 0 || hh > 24)
      errors.heaterHoursPerDay = 'Heater hours must be 0–24 per day.';

    const pp = parseNum(input.pumpPower);
    if (pp === null) errors.pumpPower = 'Pump power is required.';
    else if (Number.isNaN(pp) || pp < 0)
      errors.pumpPower = 'Pump power cannot be negative.';

    const ph = parseNum(input.pumpHoursPerDay);
    if (ph === null) errors.pumpHoursPerDay = 'Pump hours are required.';
    else if (Number.isNaN(ph) || ph < 0 || ph > 24)
      errors.pumpHoursPerDay = 'Pump hours must be 0–24 per day.';

    if (input.includeStandby) {
      if (input.standbyMode === 'power') {
        const sp = parseNum(input.standbyPower);
        if (sp === null) errors.standbyPower = 'Standby power is required.';
        else if (Number.isNaN(sp) || sp < 0)
          errors.standbyPower = 'Standby power cannot be negative.';
      } else {
        const sk = parseNum(input.standbyKWhPerDay);
        if (sk === null)
          errors.standbyKWhPerDay = 'Standby kWh/day is required.';
        else if (Number.isNaN(sk) || sk < 0)
          errors.standbyKWhPerDay = 'Standby energy cannot be negative.';
      }
    }

    if (input.rateMode === 'tou') {
      const pr = parseNum(input.peakRate);
      if (pr === null) errors.peakRate = 'Peak rate is required.';
      else if (Number.isNaN(pr) || pr < 0)
        errors.peakRate = 'Peak rate cannot be negative.';
      const or_ = parseNum(input.offPeakRate);
      if (or_ === null) errors.offPeakRate = 'Off-peak rate is required.';
      else if (Number.isNaN(or_) || or_ < 0)
        errors.offPeakRate = 'Off-peak rate cannot be negative.';
      const pct = parseNum(input.peakPercent);
      if (pct === null) errors.peakPercent = 'Peak energy % is required.';
      else if (Number.isNaN(pct) || pct < 0 || pct > 100)
        errors.peakPercent = 'Peak energy % must be 0–100.';
    }

    const tax = parseNum(input.taxPercent);
    if (tax !== null && (Number.isNaN(tax) || tax < 0 || tax > 100))
      errors.taxPercent = 'Tax percent must be 0–100.';

    if (
      input.heatingFrequency === 'per-use' ||
      input.heatingFrequency === 'custom-month'
    ) {
      const e = parseNum(input.heatEventsPerMonth);
      if (e === null)
        errors.heatEventsPerMonth = 'Heat events per month are required.';
      else if (Number.isNaN(e) || e < 0)
        errors.heatEventsPerMonth = 'Events cannot be negative.';
    }

    const equipment: NonNullable<HotTubFieldErrors['equipment']> = {};
    for (const eq of input.equipment) {
      const row: NonNullable<HotTubFieldErrors['equipment']>[string] = {};
      if (!eq.name.trim()) row.name = 'Name is required.';
      const p = parseNum(eq.power);
      if (p === null) row.power = 'Power is required.';
      else if (Number.isNaN(p) || p < 0) row.power = 'Power cannot be negative.';
      const h = parseNum(eq.hoursPerDay);
      if (h === null) row.hoursPerDay = 'Hours are required.';
      else if (Number.isNaN(h) || h < 0 || h > 24)
        row.hoursPerDay = 'Hours must be 0–24.';
      const d = parseNum(eq.daysPerMonth);
      if (d === null) row.daysPerMonth = 'Days are required.';
      else if (Number.isNaN(d) || d <= 0 || d > 31)
        row.daysPerMonth = 'Days must be 1–31.';
      if (Object.keys(row).length) equipment[eq.id] = row;
    }
    if (Object.keys(equipment).length) errors.equipment = equipment;
  }

  if (input.showSavings) {
    const cur = parseNum(input.currentMonthlyKWh);
    if (cur === null)
      errors.currentMonthlyKWh = 'Current monthly energy is required.';
    else if (Number.isNaN(cur) || cur < 0)
      errors.currentMonthlyKWh = 'Energy cannot be negative.';

    if (input.improvedMonthlyKWh.trim()) {
      const imp = parseNum(input.improvedMonthlyKWh);
      if (imp === null || Number.isNaN(imp) || imp < 0)
        errors.improvedMonthlyKWh = 'Improved energy cannot be negative.';
    } else {
      const red = parseNum(input.reductionPercent);
      if (red === null)
        errors.reductionPercent =
          'Enter improved kWh or a reduction percentage.';
      else if (Number.isNaN(red) || red < 0 || red > 100)
        errors.reductionPercent = 'Reduction must be 0–100%.';
    }
  }

  return errors;
}

export function hasHotTubErrors(errors: HotTubFieldErrors): boolean {
  if (errors.form) return true;
  if (errors.equipment && Object.keys(errors.equipment).length) return true;
  return Object.keys(errors).some(
    (k) => k !== 'equipment' && !!(errors as Record<string, unknown>)[k],
  );
}

export function evaluateHotTub(input: HotTubInput): {
  errors: HotTubFieldErrors;
  result: HotTubResult | null;
} {
  const errors = validateHotTubInputs(input);
  if (hasHotTubErrors(errors)) {
    return { errors, result: null };
  }
  const result = calculateHotTub(input);
  if (!result) {
    return {
      errors: { form: 'Unable to calculate with the current inputs.' },
      result: null,
    };
  }
  return { errors, result };
}

/**
 * Cycle Time — input validation (pure).
 */

import {
  calculateCycle,
  toMinutes,
} from './calculation';
import type {
  CycleTimeFieldErrors,
  CycleTimeInput,
  CycleTimeResult,
} from './types';

function trim(s: string): string {
  return s.trim();
}

function parseNumber(raw: string): number | null {
  const t = trim(raw);
  if (t === '') return null;
  if (!/^-?\d+(\.\d+)?$/.test(t)) return null;
  const n = Number(t);
  return Number.isFinite(n) ? n : null;
}

export function validateCycleTimeInputs(input: CycleTimeInput): {
  ok: boolean;
  errors: CycleTimeFieldErrors;
} {
  const errors: CycleTimeFieldErrors = {};

  if (input.calcMode === 'simple') {
    if (input.solveTarget !== 'time') {
      if (trim(input.productionTime) === '') {
        errors.productionTime = 'Production time is required.';
      } else {
        const t = parseNumber(input.productionTime);
        if (t === null || t < 0)
          errors.productionTime = 'Production time cannot be negative.';
      }
    }
    if (input.solveTarget !== 'quantity') {
      if (trim(input.unitsProduced) === '') {
        errors.unitsProduced = 'Units produced is required.';
      } else {
        const q = parseNumber(input.unitsProduced);
        if (q === null || q < 0)
          errors.unitsProduced = 'Units cannot be negative.';
        else if (!Number.isInteger(q))
          errors.unitsProduced = 'Units produced must be a whole number.';
        else if (input.solveTarget === 'cycle' && q === 0)
          errors.unitsProduced =
            'Cycle time cannot be calculated when no units are produced.';
      }
    }
    if (input.solveTarget !== 'cycle') {
      if (trim(input.cycleTime) === '') {
        errors.cycleTime = 'Cycle time is required.';
      } else {
        const c = parseNumber(input.cycleTime);
        if (c === null || c <= 0)
          errors.cycleTime = 'Cycle time must be greater than zero.';
      }
    }
  } else {
    // weekly
    const d = parseNumber(input.workingDays);
    if (d === null || !Number.isInteger(d) || d < 1 || d > 7) {
      errors.workingDays = 'Working days must be an integer from 1 to 7.';
    }
    const h = parseNumber(input.hoursPerDay);
    if (h === null || h <= 0 || h > 24) {
      errors.hoursPerDay = 'Hours per day must be greater than 0 and at most 24.';
    }
    const b = parseNumber(input.breakMinutes);
    if (b === null || b < 0) {
      errors.breakMinutes = 'Break minutes cannot be negative.';
    }
    const x = parseNumber(input.downtimeMinutes);
    if (x === null || x < 0) {
      errors.downtimeMinutes = 'Downtime cannot be negative.';
    }
    const q = parseNumber(input.weeklyUnits);
    if (q === null || !Number.isInteger(q) || q <= 0) {
      errors.weeklyUnits =
        'Weekly units must be a positive whole number.';
    }
    if (
      h !== null &&
      b !== null &&
      x !== null &&
      !errors.hoursPerDay &&
      !errors.breakMinutes &&
      !errors.downtimeMinutes
    ) {
      if (b + x > h * 60) {
        errors.form =
          'Breaks and downtime exceed the scheduled working time.';
      }
    }
  }

  if (input.showTakt) {
    const t = parseNumber(input.taktAvailableTime);
    if (t === null || t < 0)
      errors.taktAvailableTime = 'Available time cannot be negative.';
    const dem = parseNumber(input.customerDemand);
    if (dem === null || !Number.isInteger(dem) || dem <= 0)
      errors.customerDemand =
        'Customer demand must be a positive whole number.';
  }

  if (input.showImprove) {
    const o = parseNumber(input.oldCycle);
    const n = parseNumber(input.newCycle);
    if (o === null || o <= 0) errors.oldCycle = 'Previous cycle time must be > 0.';
    if (n === null || n <= 0) errors.newCycle = 'New cycle time must be > 0.';
  }

  if (input.showPeriods) {
    for (const p of input.periods) {
      const t = parseNumber(p.time);
      const u = parseNumber(p.units);
      if (
        (t !== null && t < 0) ||
        (u !== null && (u < 0 || !Number.isInteger(u)))
      ) {
        errors.periods = 'Period times ≥ 0 and units must be whole numbers.';
        break;
      }
    }
  }

  return { ok: Object.keys(errors).length === 0, errors };
}

export function evaluateCycleTime(input: CycleTimeInput): {
  errors: CycleTimeFieldErrors;
  result: CycleTimeResult | null;
} {
  const { ok, errors } = validateCycleTimeInputs(input);
  if (!ok) return { errors, result: null };

  const num = (raw: string, fb = 0) => {
    const n = parseNumber(raw);
    return n === null ? fb : n;
  };

  const result = calculateCycle({
    calcMode: input.calcMode,
    solveTarget: input.solveTarget,
    productionTimeMinutes: toMinutes(
      num(input.productionTime),
      input.timeUnit
    ),
    units: num(input.unitsProduced),
    cycleMinutes: toMinutes(num(input.cycleTime), input.cycleUnit),
    weekly:
      input.calcMode === 'weekly'
        ? {
            days: num(input.workingDays),
            hoursPerDay: num(input.hoursPerDay),
            breakMinutes: num(input.breakMinutes),
            downtimeMinutes: num(input.downtimeMinutes),
            units: num(input.weeklyUnits),
          }
        : null,
    takt: input.showTakt
      ? {
          availableMinutes: toMinutes(
            num(input.taktAvailableTime),
            input.taktTimeUnit
          ),
          demand: num(input.customerDemand),
        }
      : null,
    showCapacity: input.showCapacity,
    improve: input.showImprove
      ? {
          oldMinutes: toMinutes(num(input.oldCycle), input.improveUnit),
          newMinutes: toMinutes(num(input.newCycle), input.improveUnit),
        }
      : null,
    periods: input.showPeriods
      ? input.periods.map((p) => ({
          name: p.name.trim() || 'Period',
          timeMinutes: toMinutes(num(p.time), p.timeUnit),
          units: num(p.units),
        }))
      : [],
    cycleDisplayUnit: input.cycleUnit,
  });

  if (
    !Number.isFinite(result.breakdown.cycleMinutes) ||
    !Number.isFinite(result.breakdown.netTimeMinutes)
  ) {
    return {
      errors: { form: 'Could not compute a finite cycle time.' },
      result: null,
    };
  }

  return { errors: {}, result };
}

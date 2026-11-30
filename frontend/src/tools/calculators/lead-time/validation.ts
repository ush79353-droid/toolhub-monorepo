/**
 * Lead Time Calculator — validation + evaluate (pure).
 */

import {
  computeLeadTime,
  isValidIsoDate,
  parseHolidays,
  toSeconds,
} from './calculation';
import type {
  LeadTimeFieldErrors,
  LeadTimeInput,
  LeadTimeResult,
  StageInput,
  Weekday,
} from './types';

function trim(s: string): string {
  return s.trim();
}

function parseNonNeg(raw: string): number | null {
  const t = trim(raw);
  if (t === '') return null;
  if (!/^-?\d+(\.\d+)?$/.test(t)) return null;
  const n = Number(t);
  return Number.isFinite(n) ? n : null;
}

function validateStage(
  stage: StageInput,
  label: string,
  errors: LeadTimeFieldErrors,
  key: string
): number | null {
  if (!stage.enabled) return 0;
  if (trim(stage.value) === '') {
    errors[key] = `${label} is required.`;
    return null;
  }
  const n = parseNonNeg(stage.value);
  if (n === null || n < 0) {
    errors[key] = `${label} must be a nonnegative number.`;
    return null;
  }
  return n;
}

export function validateLeadTimeInputs(input: LeadTimeInput): {
  ok: boolean;
  errors: LeadTimeFieldErrors;
} {
  const errors: LeadTimeFieldErrors = {};

  if (input.mode === 'manufacturing') {
    validateStage(input.preProduction, 'Pre-production', errors, 'preProduction');
    validateStage(input.production, 'Production', errors, 'production');
    validateStage(
      input.postProduction,
      'Post-production',
      errors,
      'postProduction'
    );
  }

  if (input.mode === 'order') {
    if (!isValidIsoDate(input.orderDate)) {
      errors.orderDate = 'Order date must be a valid YYYY-MM-DD date.';
    }
    if (!isValidIsoDate(input.receiptDate)) {
      errors.receiptDate = 'Receipt date must be a valid YYYY-MM-DD date.';
    }
    if (
      isValidIsoDate(input.orderDate) &&
      isValidIsoDate(input.receiptDate) &&
      input.receiptDate < input.orderDate
    ) {
      errors.receiptDate = 'Receipt date cannot be before the order date.';
    }
  }

  if (input.mode === 'supply') {
    validateStage(input.supplier, 'Supplier processing', errors, 'supplier');
    validateStage(input.procurement, 'Procurement', errors, 'procurement');
    validateStage(
      input.manufacturing,
      'Manufacturing',
      errors,
      'manufacturing'
    );
    validateStage(input.shipping, 'Shipping', errors, 'shipping');
    if (input.includeCustoms) {
      validateStage(input.customs, 'Customs', errors, 'customs');
    }
    if (input.includeReceiving) {
      validateStage(input.receiving, 'Receiving', errors, 'receiving');
    }
  }

  if (input.showCompletion) {
    if (!isValidIsoDate(input.startDate)) {
      errors.startDate = 'Start date must be YYYY-MM-DD.';
    }
    const lead = parseNonNeg(input.completionLeadValue);
    if (lead === null || lead < 0) {
      errors.completionLeadValue = 'Lead time must be nonnegative.';
    }
  }

  if (input.showReverse) {
    if (!isValidIsoDate(input.targetDate)) {
      errors.targetDate = 'Target date must be YYYY-MM-DD.';
    }
    const lead = parseNonNeg(input.reverseLeadValue);
    if (lead === null || lead < 0) {
      errors.reverseLeadValue = 'Lead time must be nonnegative.';
    }
  }

  if (input.showCompare) {
    const o = parseNonNeg(input.originalLead);
    const n = parseNonNeg(input.newLead);
    if (o === null || o < 0) {
      errors.originalLead = 'Original lead time must be nonnegative.';
    }
    if (n === null || n < 0) {
      errors.newLead = 'New lead time must be nonnegative.';
    }
  }

  if (input.weekendDays.length === 7) {
    errors.form = 'At least one working day is required in the week.';
  }

  return { ok: Object.keys(errors).length === 0, errors };
}

export function evaluateLeadTime(input: LeadTimeInput): {
  errors: LeadTimeFieldErrors;
  result: LeadTimeResult | null;
} {
  const { ok, errors } = validateLeadTimeInputs(input);
  if (!ok) return { errors, result: null };

  const weekends = new Set<Weekday>(input.weekendDays);
  const holidays = parseHolidays(input.holidaysCsv);

  const completion =
    input.showCompletion
      ? {
          startDate: trim(input.startDate),
          leadSeconds: toSeconds(
            parseNonNeg(input.completionLeadValue)!,
            input.completionLeadUnit
          ),
          dayMode: input.completionDayMode,
          leadUnit: input.completionLeadUnit,
          weekends,
          holidays,
        }
      : null;

  const reverse =
    input.showReverse
      ? {
          targetDate: trim(input.targetDate),
          leadSeconds: toSeconds(
            parseNonNeg(input.reverseLeadValue)!,
            input.reverseLeadUnit
          ),
          dayMode: input.reverseDayMode,
          leadUnit: input.reverseLeadUnit,
          weekends,
          holidays,
        }
      : null;

  const compare = input.showCompare
    ? {
        originalSeconds: toSeconds(
          parseNonNeg(input.originalLead)!,
          input.originalUnit
        ),
        newSeconds: toSeconds(parseNonNeg(input.newLead)!, input.newUnit),
      }
    : null;

  if (input.mode === 'manufacturing') {
    const result = computeLeadTime({
      mode: 'manufacturing',
      resultUnit: input.resultUnit,
      manufacturing: {
        pre: {
          value: parseNonNeg(input.preProduction.value)!,
          unit: input.preProduction.unit,
        },
        prod: {
          value: parseNonNeg(input.production.value)!,
          unit: input.production.unit,
        },
        post: {
          value: parseNonNeg(input.postProduction.value)!,
          unit: input.postProduction.unit,
        },
      },
      completion,
      reverse,
      compare,
    });
    return { errors: {}, result };
  }

  if (input.mode === 'order') {
    const result = computeLeadTime({
      mode: 'order',
      resultUnit: input.resultUnit,
      order: {
        orderDate: trim(input.orderDate),
        receiptDate: trim(input.receiptDate),
        dayMode: input.orderDayMode,
        weekends,
        holidays,
      },
      completion,
      reverse,
      compare,
    });
    return { errors: {}, result };
  }

  const supplyStages = [
    {
      key: 'supplier',
      label: 'Supplier processing',
      value: parseNonNeg(input.supplier.value)!,
      unit: input.supplier.unit,
    },
    {
      key: 'procurement',
      label: 'Procurement',
      value: parseNonNeg(input.procurement.value)!,
      unit: input.procurement.unit,
    },
    {
      key: 'manufacturing',
      label: 'Manufacturing',
      value: parseNonNeg(input.manufacturing.value)!,
      unit: input.manufacturing.unit,
    },
    {
      key: 'shipping',
      label: 'Shipping',
      value: parseNonNeg(input.shipping.value)!,
      unit: input.shipping.unit,
    },
  ];
  if (input.includeCustoms) {
    supplyStages.push({
      key: 'customs',
      label: 'Customs clearance',
      value: parseNonNeg(input.customs.value)!,
      unit: input.customs.unit,
    });
  }
  if (input.includeReceiving) {
    supplyStages.push({
      key: 'receiving',
      label: 'Receiving & inspection',
      value: parseNonNeg(input.receiving.value)!,
      unit: input.receiving.unit,
    });
  }

  const result = computeLeadTime({
    mode: 'supply',
    resultUnit: input.resultUnit,
    supply: { stages: supplyStages },
    completion,
    reverse,
    compare,
  });
  return { errors: {}, result };
}

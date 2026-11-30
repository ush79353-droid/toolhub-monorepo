/**
 * Pure house cleaning cost engine — no React / Mongo / HTTP.
 */

import { formatCurrencyValue } from '@/tools/shared/currency';
import type {
  AreaUnit,
  CleaningCostBreakdown,
  CleaningFrequency,
  DiscountType,
  ExtraRow,
  HouseCleaningInput,
  HouseCleaningResult,
  RoomRow,
} from './types';
import {
  FREQUENCY_LABELS,
  MODE_LABELS,
  RATE_TYPE_LABELS,
  SERVICE_TYPE_LABELS,
  SQFT_PER_SQM,
  SQFT_PER_SQYD,
} from './types';
const MONEY_EPS = 0.005;

export function roundMoney(n: number): number {
  if (!Number.isFinite(n)) return 0;
  return Math.round(n * 100) / 100;
}

export function convertCleaningArea(
  value: number,
  from: AreaUnit,
  to: AreaUnit
): number {
  if (!Number.isFinite(value) || value < 0) return 0;
  if (from === to) return value;
  const toSqFt =
    from === 'sqft'
      ? value
      : from === 'sqm'
        ? value * SQFT_PER_SQM
        : value * SQFT_PER_SQYD;
  if (to === 'sqft') return toSqFt;
  if (to === 'sqm') return toSqFt / SQFT_PER_SQM;
  return toSqFt / SQFT_PER_SQYD;
}

export function calculatePersonHours(
  cleaners: number,
  hours: number
): number {
  if (!Number.isFinite(cleaners) || !Number.isFinite(hours)) return 0;
  if (cleaners < 0 || hours < 0) return 0;
  return roundMoney(cleaners * hours);
}

export function calculateHourlyCleaningCost(input: {
  hourlyRate: number;
  hours: number;
  cleaners: number;
  rateType: 'per-cleaner' | 'per-team';
}): number {
  const { hourlyRate, hours, cleaners, rateType } = input;
  if (
    !Number.isFinite(hourlyRate) ||
    !Number.isFinite(hours) ||
    !Number.isFinite(cleaners)
  ) {
    return 0;
  }
  if (hourlyRate < 0 || hours < 0 || cleaners < 0) return 0;
  if (rateType === 'per-team') {
    return roundMoney(hourlyRate * hours);
  }
  return roundMoney(hourlyRate * hours * cleaners);
}

export function calculateAreaCleaningCost(input: {
  area: number;
  areaUnit: AreaUnit;
  rate: number;
  rateUnit: AreaUnit;
}): number {
  const { area, areaUnit, rate, rateUnit } = input;
  if (!Number.isFinite(area) || !Number.isFinite(rate)) return 0;
  if (area < 0 || rate < 0) return 0;
  const areaInRateUnit = convertCleaningArea(area, areaUnit, rateUnit);
  return roundMoney(areaInRateUnit * rate);
}

export function calculateRoomCleaningCost(
  rooms: { quantity: number; pricePerRoom: number }[]
): number {
  let total = 0;
  for (const room of rooms) {
    if (
      !Number.isFinite(room.quantity) ||
      !Number.isFinite(room.pricePerRoom) ||
      room.quantity < 0 ||
      room.pricePerRoom < 0
    ) {
      continue;
    }
    total += room.quantity * room.pricePerRoom;
  }
  return roundMoney(total);
}

export function calculateAdditionalCleaningServices(
  extras: { quantity: number; unitPrice: number }[]
): number {
  let total = 0;
  for (const e of extras) {
    if (
      !Number.isFinite(e.quantity) ||
      !Number.isFinite(e.unitPrice) ||
      e.quantity < 0 ||
      e.unitPrice < 0
    ) {
      continue;
    }
    total += e.quantity * e.unitPrice;
  }
  return roundMoney(total);
}

export function calculateCleaningSuppliesCost(input: {
  included: boolean;
  materials: number;
  equipment: number;
}): number {
  if (input.included) return 0;
  const m = Number.isFinite(input.materials) && input.materials > 0 ? input.materials : 0;
  const e = Number.isFinite(input.equipment) && input.equipment > 0 ? input.equipment : 0;
  return roundMoney(m + e);
}

export function calculateCleaningServiceFees(fees: {
  travel: number;
  parking: number;
  serviceCall: number;
  other: number;
}): number {
  const sum =
    (Number.isFinite(fees.travel) && fees.travel > 0 ? fees.travel : 0) +
    (Number.isFinite(fees.parking) && fees.parking > 0 ? fees.parking : 0) +
    (Number.isFinite(fees.serviceCall) && fees.serviceCall > 0
      ? fees.serviceCall
      : 0) +
    (Number.isFinite(fees.other) && fees.other > 0 ? fees.other : 0);
  return roundMoney(sum);
}

export function calculateMinimumBookingAdjustment(
  subtotal: number,
  minimum: number
): { amount: number; applied: boolean } {
  if (!Number.isFinite(subtotal) || subtotal < 0) {
    return { amount: 0, applied: false };
  }
  if (!Number.isFinite(minimum) || minimum <= 0) {
    return { amount: roundMoney(subtotal), applied: false };
  }
  if (subtotal < minimum) {
    return { amount: roundMoney(minimum), applied: true };
  }
  return { amount: roundMoney(subtotal), applied: false };
}

export function calculateCleaningDiscount(
  subtotal: number,
  type: DiscountType,
  value: number
): number {
  if (!Number.isFinite(subtotal) || subtotal <= 0 || type === 'none') return 0;
  if (!Number.isFinite(value) || value < 0) return 0;
  let discount = 0;
  if (type === 'percentage') {
    discount = subtotal * (Math.min(value, 100) / 100);
  } else {
    discount = value;
  }
  return roundMoney(Math.min(Math.max(0, discount), subtotal));
}

export function calculateCleaningTax(
  taxable: number,
  taxPercent: number
): number {
  if (!Number.isFinite(taxable) || taxable <= 0) return 0;
  if (!Number.isFinite(taxPercent) || taxPercent <= 0) return 0;
  return roundMoney(taxable * (taxPercent / 100));
}

export function calculateRecurringCleaningCost(
  costPerVisit: number,
  frequency: CleaningFrequency,
  customVisitsPerYear: number
): { annualVisits: number; annualCost: number; averageMonthlyCost: number } {
  const visit = Number.isFinite(costPerVisit) && costPerVisit > 0 ? costPerVisit : 0;
  let annualVisits = 1;
  switch (frequency) {
    case 'daily':
      annualVisits = 365;
      break;
    case 'weekly':
      annualVisits = 52;
      break;
    case 'biweekly':
      annualVisits = 26;
      break;
    case 'monthly':
      annualVisits = 12;
      break;
    case 'custom':
      annualVisits =
        Number.isFinite(customVisitsPerYear) && customVisitsPerYear > 0
          ? customVisitsPerYear
          : 0;
      break;
    default:
      annualVisits = 1;
  }
  const annualCost = roundMoney(visit * annualVisits);
  const averageMonthlyCost = roundMoney(annualCost / 12);
  return { annualVisits, annualCost, averageMonthlyCost };
}

export function calculateCleaningCostPerRoom(
  total: number,
  rooms: number
): number | null {
  if (!Number.isFinite(total) || !Number.isFinite(rooms) || rooms <= 0) {
    return null;
  }
  return roundMoney(total / rooms);
}

export function calculateCleaningCostPerSquareFoot(
  total: number,
  areaSqFt: number
): number | null {
  if (!Number.isFinite(total) || !Number.isFinite(areaSqFt) || areaSqFt <= 0) {
    return null;
  }
  return roundMoney(total / areaSqFt);
}

export function calculateCleaningCostPerSquareMeter(
  total: number,
  areaSqM: number
): number | null {
  if (!Number.isFinite(total) || !Number.isFinite(areaSqM) || areaSqM <= 0) {
    return null;
  }
  return roundMoney(total / areaSqM);
}

export function calculateCleaningBudget(
  budget: number,
  estimated: number
): { remaining: number; over: number } {
  const b = Number.isFinite(budget) ? budget : 0;
  const e = Number.isFinite(estimated) ? estimated : 0;
  const diff = roundMoney(b - e);
  return {
    remaining: diff >= 0 ? diff : 0,
    over: diff < 0 ? roundMoney(-diff) : 0,
  };
}

export function compareCleaningEstimates(
  hourly: number,
  area: number,
  rooms: number
): {
  cheapest: 'hourly' | 'area' | 'rooms' | 'tie';
  savingsPercent: number | null;
} {
  const vals = [
    { k: 'hourly' as const, v: hourly },
    { k: 'area' as const, v: area },
    { k: 'rooms' as const, v: rooms },
  ].filter((x) => Number.isFinite(x.v) && x.v >= 0);

  if (vals.length < 2) {
    return { cheapest: 'tie', savingsPercent: null };
  }

  const sorted = [...vals].sort((a, b) => a.v - b.v);
  const low = sorted[0]!;
  const high = sorted[sorted.length - 1]!;
  const ties = sorted.filter((x) => Math.abs(x.v - low.v) < MONEY_EPS);
  const cheapest = ties.length > 1 ? 'tie' : low.k;
  const savingsPercent =
    high.v > MONEY_EPS
      ? roundMoney(((high.v - low.v) / high.v) * 100)
      : null;
  return { cheapest, savingsPercent };
}

function parseNonNeg(raw: string): number {
  const t = raw.trim();
  if (t === '') return 0;
  const n = Number(t);
  return Number.isFinite(n) && n >= 0 ? n : 0;
}

function surchargeAmount(
  base: number,
  type: DiscountType,
  value: number
): number {
  if (type === 'none' || !Number.isFinite(value) || value <= 0) return 0;
  if (type === 'percentage') {
    return roundMoney(base * (Math.min(value, 100) / 100));
  }
  return roundMoney(value);
}

function roomLines(rooms: RoomRow[]) {
  return rooms.map((r) => {
    const quantity = parseNonNeg(r.quantity);
    const price = parseNonNeg(r.pricePerRoom);
    return {
      id: r.id,
      name: r.name.trim() || 'Room',
      quantity,
      total: roundMoney(quantity * price),
    };
  });
}

function extraLines(extras: ExtraRow[]) {
  return extras.map((e) => {
    const quantity = parseNonNeg(e.quantity);
    const price = parseNonNeg(e.unitPrice);
    return {
      id: e.id,
      name: e.name.trim() || 'Service',
      quantity,
      total: roundMoney(quantity * price),
    };
  });
}

export function calculateTotalCleaningCost(
  input: HouseCleaningInput
): CleaningCostBreakdown {
  let baseCost = 0;
  let personHours = 0;
  let elapsedHours = 0;
  let cleaners = 1;
  let areaSqFt: number | null = null;
  let totalRooms = 0;

  const rLines = roomLines(input.rooms);
  const eLines = extraLines(input.extras);

  if (input.mode === 'hourly') {
    const hourlyRate = parseNonNeg(input.hourlyRate);
    elapsedHours = parseNonNeg(input.hours);
    cleaners = Math.max(1, Math.floor(parseNonNeg(input.cleaners) || 1));
    personHours = calculatePersonHours(cleaners, elapsedHours);
    baseCost = calculateHourlyCleaningCost({
      hourlyRate,
      hours: elapsedHours,
      cleaners,
      rateType: input.rateType,
    });
  } else if (input.mode === 'area') {
    const area = parseNonNeg(input.area);
    const rate = parseNonNeg(input.areaRate);
    baseCost = calculateAreaCleaningCost({
      area,
      areaUnit: input.areaUnit,
      rate,
      rateUnit: input.areaRateUnit,
    });
    areaSqFt = convertCleaningArea(area, input.areaUnit, 'sqft');
  } else {
    baseCost = roundMoney(rLines.reduce((s, r) => s + r.total, 0));
    totalRooms = rLines.reduce((s, r) => s + r.quantity, 0);
  }

  // Property bedrooms/bathrooms for metrics when not in room mode
  if (input.mode !== 'rooms') {
    totalRooms =
      parseNonNeg(input.bedrooms) + parseNonNeg(input.bathrooms);
  }

  if (input.mode !== 'area' && parseNonNeg(input.area) > 0) {
    areaSqFt = convertCleaningArea(
      parseNonNeg(input.area),
      input.areaUnit,
      'sqft'
    );
  }

  const serviceSurcharge = surchargeAmount(
    baseCost,
    input.serviceSurchargeType,
    parseNonNeg(input.serviceSurchargeValue)
  );

  const extrasFinal = roundMoney(eLines.reduce((s, e) => s + e.total, 0));

  const suppliesCost = calculateCleaningSuppliesCost({
    included: input.suppliesIncluded,
    materials: parseNonNeg(input.materialsCost),
    equipment: parseNonNeg(input.equipmentCost),
  });

  const additionalFees = calculateCleaningServiceFees({
    travel: parseNonNeg(input.travelFee),
    parking: parseNonNeg(input.parkingFee),
    serviceCall: parseNonNeg(input.serviceCallFee),
    other: parseNonNeg(input.otherFees),
  });

  const subtotalBeforeMin = roundMoney(
    baseCost + serviceSurcharge + extrasFinal + suppliesCost + additionalFees
  );

  const minAdj = calculateMinimumBookingAdjustment(
    subtotalBeforeMin,
    parseNonNeg(input.minimumBooking)
  );
  const subtotal = minAdj.amount;

  const discountAmount = calculateCleaningDiscount(
    subtotal,
    input.discountType,
    parseNonNeg(input.discountValue)
  );
  const discountedSubtotal = roundMoney(
    Math.max(0, subtotal - discountAmount)
  );

  const taxAmount = calculateCleaningTax(
    discountedSubtotal,
    parseNonNeg(input.taxPercent)
  );
  const finalCost = roundMoney(discountedSubtotal + taxAmount);

  const recurring = calculateRecurringCleaningCost(
    finalCost,
    input.frequency,
    parseNonNeg(input.customVisitsPerYear)
  );

  const costPerPersonHour =
    personHours > 0 ? roundMoney(finalCost / personHours) : null;
  const costPerRoom = calculateCleaningCostPerRoom(finalCost, totalRooms);
  const costPerSqFt =
    areaSqFt != null
      ? calculateCleaningCostPerSquareFoot(finalCost, areaSqFt)
      : null;
  const areaSqM =
    areaSqFt != null ? convertCleaningArea(areaSqFt, 'sqft', 'sqm') : null;
  const costPerSqM =
    areaSqM != null
      ? calculateCleaningCostPerSquareMeter(finalCost, areaSqM)
      : null;

  let budgetRemaining: number | null = null;
  let overBudget: number | null = null;
  if (input.showBudget && input.cleaningBudget.trim() !== '') {
    const b = calculateCleaningBudget(
      parseNonNeg(input.cleaningBudget),
      finalCost
    );
    budgetRemaining = b.remaining;
    overBudget = b.over;
  }

  let compare: CleaningCostBreakdown['compare'] = null;
  if (input.showCompare) {
    const h = parseNonNeg(input.compareHourly);
    const a = parseNonNeg(input.compareArea);
    const r = parseNonNeg(input.compareRooms);
    const c = compareCleaningEstimates(h, a, r);
    compare = {
      hourly: h,
      area: a,
      rooms: r,
      cheapest: c.cheapest,
      savingsPercent: c.savingsPercent,
    };
  }

  const chartPoints = [
    { label: 'Base', value: baseCost },
    { label: 'Extras', value: extrasFinal },
    { label: 'Supplies', value: suppliesCost },
    { label: 'Fees', value: additionalFees },
    { label: 'Tax', value: taxAmount },
  ].filter((p) => p.value > MONEY_EPS);

  return {
    baseCost,
    serviceSurcharge,
    extrasCost: extrasFinal,
    suppliesCost,
    additionalFees,
    subtotalBeforeMin,
    minimumApplied: minAdj.applied,
    subtotal,
    discountAmount,
    discountedSubtotal,
    taxAmount,
    finalCost,
    personHours,
    elapsedHours,
    cleaners,
    costPerPersonHour,
    costPerRoom,
    costPerSqFt,
    costPerSqM,
    areaSqFt,
    totalRooms,
    costPerVisit: finalCost,
    annualVisits: recurring.annualVisits,
    annualCost: recurring.annualCost,
    averageMonthlyCost: recurring.averageMonthlyCost,
    budgetRemaining,
    overBudget,
    compare,
    roomLines: rLines,
    extraLines: eLines,
    chartPoints,
  };
}

export function generateCleaningCostBreakdown(
  input: HouseCleaningInput
): CleaningCostBreakdown {
  return calculateTotalCleaningCost(input);
}

export function calculateHouseCleaning(
  input: HouseCleaningInput
): HouseCleaningResult {
  const breakdown = calculateTotalCleaningCost(input);
  const money = (n: number) => formatCurrencyValue(n, input.currency);
  const formulaSteps: string[] = [];

  if (input.mode === 'hourly') {
    formulaSteps.push(
      input.rateType === 'per-cleaner'
        ? `Base = rate × hours × cleaners = ${money(parseNonNeg(input.hourlyRate))} × ${parseNonNeg(input.hours)} × ${breakdown.cleaners} = ${money(breakdown.baseCost)}`
        : `Base = team rate × hours = ${money(parseNonNeg(input.hourlyRate))} × ${parseNonNeg(input.hours)} = ${money(breakdown.baseCost)}`
    );
    formulaSteps.push(
      `Person-hours = ${breakdown.cleaners} × ${breakdown.elapsedHours} h = ${breakdown.personHours} (elapsed time stays ${breakdown.elapsedHours} h)`
    );
  } else if (input.mode === 'area') {
    formulaSteps.push(
      `Base = area × rate (normalized units) = ${money(breakdown.baseCost)}`
    );
  } else {
    formulaSteps.push(
      `Base = Σ (rooms × price) = ${money(breakdown.baseCost)}`
    );
  }

  if (breakdown.serviceSurcharge > MONEY_EPS) {
    formulaSteps.push(
      `Service surcharge (${SERVICE_TYPE_LABELS[input.serviceType]}) = ${money(breakdown.serviceSurcharge)}`
    );
  }
  if (breakdown.extrasCost > MONEY_EPS) {
    formulaSteps.push(`Extras = ${money(breakdown.extrasCost)}`);
  }
  if (breakdown.suppliesCost > MONEY_EPS) {
    formulaSteps.push(`Supplies = ${money(breakdown.suppliesCost)}`);
  }
  if (breakdown.additionalFees > MONEY_EPS) {
    formulaSteps.push(`Fees = ${money(breakdown.additionalFees)}`);
  }
  formulaSteps.push(
    `Subtotal = ${money(breakdown.subtotalBeforeMin)}${
      breakdown.minimumApplied
        ? ` → minimum booking floor ${money(breakdown.subtotal)}`
        : ''
    }`
  );
  if (breakdown.discountAmount > MONEY_EPS) {
    formulaSteps.push(
      `Discount (${input.discountType}) = ${money(breakdown.discountAmount)} → ${money(breakdown.discountedSubtotal)}`
    );
  }
  if (breakdown.taxAmount > MONEY_EPS) {
    formulaSteps.push(
      `Tax = ${money(breakdown.taxAmount)} → final ${money(breakdown.finalCost)}`
    );
  } else {
    formulaSteps.push(`Final = ${money(breakdown.finalCost)}`);
  }

  if (input.frequency !== 'one-time') {
    formulaSteps.push(
      `${FREQUENCY_LABELS[input.frequency]}: ${breakdown.annualVisits} visits/year × ${money(breakdown.costPerVisit)} = ${money(breakdown.annualCost)}/year (~${money(breakdown.averageMonthlyCost)}/mo)`
    );
  }

  const explanation = `${MODE_LABELS[input.mode]} · ${SERVICE_TYPE_LABELS[input.serviceType]} · ${FREQUENCY_LABELS[input.frequency]}. Estimated cleaning cost: ${money(breakdown.finalCost)}.`;

  const warnings: string[] = [];
  if (breakdown.minimumApplied) {
    warnings.push(
      'Minimum booking fee raised the payable amount to the floor you entered (not stacked as an extra fee).'
    );
  }
  if (input.mode === 'hourly' && input.rateType === 'per-team') {
    warnings.push(
      `${RATE_TYPE_LABELS['per-team']}: cleaner count does not multiply the rate (person-hours still shown for labor).`
    );
  }
  if (input.serviceSurchargeType === 'none') {
    warnings.push(
      'No automatic price multiplier for cleaning type — enter your own surcharge if needed.'
    );
  }

  return {
    currency: input.currency,
    mode: input.mode,
    frequency: input.frequency,
    breakdown,
    explanation,
    warnings,
    formulaSteps,
  };
}

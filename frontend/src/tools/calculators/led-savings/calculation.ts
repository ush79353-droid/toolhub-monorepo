/**
 * Pure LED savings engine — no React / Mongo / HTTP.
 */

import { formatCurrencyValue } from '@/tools/shared/currency';
import type {
  BulbCostResult,
  CumulativePoint,
  LedSavingsInput,
  LedSavingsResult,
  PeriodUnit,
  ProjectionPoint,
} from './types';
import {
  DAYS_PER_AVG_MONTH,
  DAYS_PER_YEAR,
  MAX_CUMULATIVE_POINTS,
  REGULAR_TYPE_LABELS,
} from './types';

export function roundMoney(n: number): number {
  if (!Number.isFinite(n)) return 0;
  return Math.round(n * 100) / 100;
}

export function roundKwh(n: number, digits = 6): number {
  if (!Number.isFinite(n)) return 0;
  const f = 10 ** digits;
  return Math.round(n * f) / f;
}

export function calculateEnergyConsumption(
  watts: number,
  usageHours: number
): number {
  if (!Number.isFinite(watts) || !Number.isFinite(usageHours)) return 0;
  if (watts < 0 || usageHours < 0) return 0;
  return roundKwh((watts * usageHours) / 1000);
}

export function calculateDailyEnergyCost(
  watts: number,
  hoursPerDay: number,
  rate: number
): number {
  return roundMoney(
    calculateEnergyConsumption(watts, hoursPerDay) * Math.max(0, rate)
  );
}

export function calculateAnnualEnergyCost(
  watts: number,
  hoursPerDay: number,
  rate: number
): number {
  return roundMoney(
    calculateDailyEnergyCost(watts, hoursPerDay, rate) * DAYS_PER_YEAR
  );
}

export function calculateTotalUsageHours(
  hoursPerDay: number,
  periodValue: number,
  periodUnit: PeriodUnit
): number {
  if (!Number.isFinite(hoursPerDay) || !Number.isFinite(periodValue)) return 0;
  if (hoursPerDay < 0 || periodValue < 0) return 0;
  switch (periodUnit) {
    case 'hours':
      return periodValue;
    case 'days':
      return hoursPerDay * periodValue;
    case 'months':
      return hoursPerDay * DAYS_PER_AVG_MONTH * periodValue;
    case 'years':
      return hoursPerDay * DAYS_PER_YEAR * periodValue;
    default:
      return 0;
  }
}

/**
 * Policy: for positive usage hours, ceil(totalHours / lifetime).
 * For zero usage hours, purchase the initially installed bulb (1) so ownership
 * still reflects buying the fixture lamps.
 */
export function calculateBulbsRequired(
  totalHours: number,
  lifetimeHours: number
): number {
  if (!Number.isFinite(lifetimeHours) || lifetimeHours <= 0) return 0;
  if (!Number.isFinite(totalHours) || totalHours < 0) return 0;
  if (totalHours === 0) return 1;
  return Math.ceil(totalHours / lifetimeHours);
}

export function calculateBulbReplacements(bulbsPurchased: number): number {
  if (!Number.isFinite(bulbsPurchased) || bulbsPurchased <= 0) return 0;
  return Math.max(0, Math.floor(bulbsPurchased) - 1);
}

export function calculateReplacementCost(
  bulbsPurchased: number,
  pricePerBulb: number
): number {
  if (!Number.isFinite(bulbsPurchased) || !Number.isFinite(pricePerBulb)) {
    return 0;
  }
  if (bulbsPurchased < 0 || pricePerBulb < 0) return 0;
  return roundMoney(bulbsPurchased * pricePerBulb);
}

export function calculateTotalOwnershipCost(
  electricityCost: number,
  purchaseCost: number
): number {
  return roundMoney(
    Math.max(0, electricityCost) + Math.max(0, purchaseCost)
  );
}

export function calculateEnergySavings(
  regularKwh: number,
  ledKwh: number
): number {
  return roundKwh(Math.max(0, regularKwh) - Math.max(0, ledKwh));
}

export function calculateMoneySavings(
  regularTotal: number,
  ledTotal: number
): number {
  return roundMoney(regularTotal - ledTotal);
}

export function calculateEnergySavingsPercentage(
  regularKwh: number,
  ledKwh: number
): number | null {
  if (!Number.isFinite(regularKwh) || regularKwh <= 0) return null;
  const saved = regularKwh - Math.max(0, ledKwh);
  return roundMoney((saved / regularKwh) * 100);
}

export function calculateCostSavingsPercentage(
  regularTotal: number,
  ledTotal: number
): number | null {
  if (!Number.isFinite(regularTotal) || regularTotal <= 0) return null;
  return roundMoney(((regularTotal - ledTotal) / regularTotal) * 100);
}

/** Simplified break-even ignoring replacements (purchase delta / hourly elec savings). */
export function calculateBreakEvenHours(input: {
  ledInitialPrice: number;
  regularInitialPrice: number;
  ledWatts: number;
  regularWatts: number;
  rate: number;
  numberOfBulbs: number;
}): number | null {
  const bulbs = Math.max(1, input.numberOfBulbs);
  const initialDiff =
    (input.ledInitialPrice - input.regularInitialPrice) * bulbs;
  const hourlySavings =
    ((input.regularWatts - input.ledWatts) / 1000) * input.rate * bulbs;
  if (!Number.isFinite(initialDiff) || !Number.isFinite(hourlySavings)) {
    return null;
  }
  if (hourlySavings <= 0) {
    // No electricity advantage
    if (initialDiff <= 0) return 0; // already cheaper or equal at t=0
    return null;
  }
  if (initialDiff <= 0) return 0;
  return roundKwh(initialDiff / hourlySavings, 4);
}

/**
 * Cumulative ownership at usage hour h for one socket, then × bulbs.
 * Purchases jump at 0, lifetime, 2×lifetime, …
 */
export function ownershipCostAtHours(
  hours: number,
  watts: number,
  lifetimeHours: number,
  price: number,
  rate: number,
  numberOfBulbs: number
): number {
  const h = Math.max(0, hours);
  const bulbs = Math.max(1, Math.floor(numberOfBulbs));
  const purchases =
    lifetimeHours > 0
      ? h === 0
        ? 1
        : Math.ceil(h / lifetimeHours)
      : 0;
  const purchase = purchases * price;
  const elec = (watts * h) / 1000 * rate;
  return roundMoney((purchase + elec) * bulbs);
}

/**
 * Scan for first crossover where LED cumulative ≤ regular cumulative
 * after LED started higher (or report 0 if LED always ≤).
 */
export function calculateOwnershipBreakEvenHours(input: {
  ledPrice: number;
  regularPrice: number;
  ledWatts: number;
  regularWatts: number;
  ledLifetime: number;
  regularLifetime: number;
  rate: number;
  numberOfBulbs: number;
  maxHours: number;
}): number | null {
  const {
    ledPrice,
    regularPrice,
    ledWatts,
    regularWatts,
    ledLifetime,
    regularLifetime,
    rate,
    numberOfBulbs,
    maxHours,
  } = input;

  if (!Number.isFinite(maxHours) || maxHours < 0) return null;

  const cost = (h: number, side: 'led' | 'regular') =>
    ownershipCostAtHours(
      h,
      side === 'led' ? ledWatts : regularWatts,
      side === 'led' ? ledLifetime : regularLifetime,
      side === 'led' ? ledPrice : regularPrice,
      rate,
      numberOfBulbs
    );

  const led0 = cost(0, 'led');
  const reg0 = cost(0, 'regular');
  if (led0 <= reg0) return 0;

  // Event-driven sample points: hour 0, replacements, and fine grid
  const events = new Set<number>([0, maxHours]);
  for (const life of [ledLifetime, regularLifetime]) {
    if (life > 0) {
      for (let k = 1; k * life <= maxHours + life; k++) {
        events.add(Math.min(maxHours, k * life));
        if (k * life - 1e-9 > 0) events.add(Math.min(maxHours, k * life - 1e-9));
      }
    }
  }
  const step = Math.max(1, Math.ceil(maxHours / 2000));
  for (let h = 0; h <= maxHours; h += step) events.add(h);
  events.add(maxHours);

  const sorted = [...events].filter((h) => h >= 0 && h <= maxHours).sort((a, b) => a - b);

  let prevLedAbove = led0 > reg0;
  for (const h of sorted) {
    const led = cost(h, 'led');
    const reg = cost(h, 'regular');
    const ledAbove = led > reg;
    if (prevLedAbove && !ledAbove) {
      // Binary refine between previous sample and h
      let lo = 0;
      let hi = h;
      // find previous point
      const idx = sorted.indexOf(h);
      if (idx > 0) lo = sorted[idx - 1]!;
      for (let i = 0; i < 40; i++) {
        const mid = (lo + hi) / 2;
        if (cost(mid, 'led') <= cost(mid, 'regular')) hi = mid;
        else lo = mid;
      }
      return roundKwh(hi, 4);
    }
    prevLedAbove = ledAbove;
  }

  return null;
}

export function calculateCumulativeCosts(input: {
  ledPrice: number;
  regularPrice: number;
  ledWatts: number;
  regularWatts: number;
  ledLifetime: number;
  regularLifetime: number;
  rate: number;
  numberOfBulbs: number;
  maxHours: number;
}): CumulativePoint[] {
  const maxH = Math.max(0, input.maxHours);
  if (maxH === 0) {
    const led = ownershipCostAtHours(
      0,
      input.ledWatts,
      input.ledLifetime,
      input.ledPrice,
      input.rate,
      input.numberOfBulbs
    );
    const regular = ownershipCostAtHours(
      0,
      input.regularWatts,
      input.regularLifetime,
      input.regularPrice,
      input.rate,
      input.numberOfBulbs
    );
    return [{ hours: 0, ledCost: led, regularCost: regular, savings: regular - led }];
  }

  const n = Math.min(MAX_CUMULATIVE_POINTS, Math.max(2, Math.ceil(maxH / 100) + 1));
  const points: CumulativePoint[] = [];
  for (let i = 0; i < n; i++) {
    const hours = (maxH * i) / (n - 1);
    const ledCost = ownershipCostAtHours(
      hours,
      input.ledWatts,
      input.ledLifetime,
      input.ledPrice,
      input.rate,
      input.numberOfBulbs
    );
    const regularCost = ownershipCostAtHours(
      hours,
      input.regularWatts,
      input.regularLifetime,
      input.regularPrice,
      input.rate,
      input.numberOfBulbs
    );
    points.push({
      hours: roundKwh(hours, 2),
      ledCost,
      regularCost,
      savings: roundMoney(regularCost - ledCost),
    });
  }
  return points;
}

export function calculateSavingsProjection(input: {
  ledPrice: number;
  regularPrice: number;
  ledWatts: number;
  regularWatts: number;
  ledLifetime: number;
  regularLifetime: number;
  rate: number;
  numberOfBulbs: number;
  hoursPerDay: number;
}): ProjectionPoint[] {
  const yearsList = [1, 2, 3, 5, 10];
  return yearsList.map((years) => {
    const hours = calculateTotalUsageHours(
      input.hoursPerDay,
      years,
      'years'
    );
    const ledTotal = ownershipCostAtHours(
      hours,
      input.ledWatts,
      input.ledLifetime,
      input.ledPrice,
      input.rate,
      input.numberOfBulbs
    );
    const regularTotal = ownershipCostAtHours(
      hours,
      input.regularWatts,
      input.regularLifetime,
      input.regularPrice,
      input.rate,
      input.numberOfBulbs
    );
    return {
      label: `Year ${years}`,
      years,
      savings: roundMoney(regularTotal - ledTotal),
      ledTotal,
      regularTotal,
    };
  });
}

export function calculateMultiBulbSavings(
  perBulbEnergySaved: number,
  numberOfBulbs: number
): number {
  return roundKwh(perBulbEnergySaved * Math.max(0, numberOfBulbs));
}

export function calculateLuminousEfficacy(
  lumens: number,
  watts: number
): number | null {
  if (!Number.isFinite(lumens) || !Number.isFinite(watts)) return null;
  if (lumens <= 0 || watts <= 0) return null;
  return roundMoney(lumens / watts);
}

export function calculateAvoidedEmissions(
  energySavedKwh: number,
  factorKgPerKwh: number
): number {
  if (!Number.isFinite(energySavedKwh) || !Number.isFinite(factorKgPerKwh)) {
    return 0;
  }
  if (energySavedKwh < 0 || factorKgPerKwh < 0) return 0;
  return roundMoney(energySavedKwh * factorKgPerKwh);
}

function parseNonNeg(raw: string): number {
  const t = raw.trim();
  if (t === '') return 0;
  const n = Number(t);
  return Number.isFinite(n) && n >= 0 ? n : 0;
}

function bulbSide(
  watts: number,
  price: number,
  lifetime: number,
  totalHours: number,
  rate: number,
  bulbs: number,
  lumensRaw: string
): BulbCostResult {
  const energyPerSocket = calculateEnergyConsumption(watts, totalHours);
  const energyKwh = roundKwh(energyPerSocket * bulbs);
  const electricityCost = roundMoney(energyKwh * rate);
  const perSocketPurchases = calculateBulbsRequired(totalHours, lifetime);
  const totalPurchased = perSocketPurchases * bulbs;
  const purchaseCost = calculateReplacementCost(totalPurchased, price);
  const replacementCount = calculateBulbReplacements(perSocketPurchases) * bulbs;
  const totalCost = calculateTotalOwnershipCost(electricityCost, purchaseCost);
  const lumens = parseNonNeg(lumensRaw);
  return {
    energyKwh,
    electricityCost,
    bulbsPurchased: totalPurchased,
    replacementCount,
    purchaseCost,
    totalCost,
    wattage: watts,
    lifetimeHours: lifetime,
    unitPrice: price,
    luminousEfficacy: calculateLuminousEfficacy(lumens, watts),
  };
}

export function calculateLedSavings(input: LedSavingsInput): LedSavingsResult {
  const ledWatts = parseNonNeg(input.ledWatts);
  const regularWatts = parseNonNeg(input.regularWatts);
  const ledPrice = parseNonNeg(input.ledPrice);
  const regularPrice = parseNonNeg(input.regularPrice);
  const ledLife = parseNonNeg(input.ledLifetimeHours);
  const regularLife = parseNonNeg(input.regularLifetimeHours);
  const hoursPerDay = parseNonNeg(input.hoursPerDay);
  const numberOfBulbs = Math.max(1, Math.floor(parseNonNeg(input.numberOfBulbs) || 1));
  const periodValue = parseNonNeg(input.periodValue);

  let rate = parseNonNeg(input.electricityRate);
  if (input.showTou) {
    const peakH = Math.min(24, parseNonNeg(input.peakHoursPerDay));
    const offH = Math.max(0, hoursPerDay - peakH);
    const peakR = parseNonNeg(input.peakRate);
    const offR = parseNonNeg(input.offPeakRate);
    if (hoursPerDay > 0 && (peakH > 0 || offH > 0)) {
      rate = (peakR * peakH + offR * offH) / hoursPerDay;
    }
  }

  const totalHours = calculateTotalUsageHours(
    hoursPerDay,
    periodValue,
    input.periodUnit
  );

  const led = bulbSide(
    ledWatts,
    ledPrice,
    ledLife,
    totalHours,
    rate,
    numberOfBulbs,
    input.ledLumens
  );
  const regular = bulbSide(
    regularWatts,
    regularPrice,
    regularLife,
    totalHours,
    rate,
    numberOfBulbs,
    input.regularLumens
  );

  const energySavedKwh = calculateEnergySavings(regular.energyKwh, led.energyKwh);
  const moneySaved = calculateMoneySavings(regular.totalCost, led.totalCost);
  const energySavingsPercent = calculateEnergySavingsPercentage(
    regular.energyKwh,
    led.energyKwh
  );
  const costSavingsPercent = calculateCostSavingsPercentage(
    regular.totalCost,
    led.totalCost
  );

  const dailySavedPer =
    calculateEnergyConsumption(regularWatts, hoursPerDay) -
    calculateEnergyConsumption(ledWatts, hoursPerDay);
  const annualEnergySavedKwh = roundKwh(
    calculateMultiBulbSavings(dailySavedPer, numberOfBulbs) * DAYS_PER_YEAR
  );
  const annualMoneySaved = roundMoney(annualEnergySavedKwh * rate);

  const simpleBreakEvenHours = calculateBreakEvenHours({
    ledInitialPrice: ledPrice,
    regularInitialPrice: regularPrice,
    ledWatts,
    regularWatts,
    rate,
    numberOfBulbs,
  });

  const ownershipBreakEvenHours = calculateOwnershipBreakEvenHours({
    ledPrice,
    regularPrice,
    ledWatts,
    regularWatts,
    ledLifetime: ledLife,
    regularLifetime: regularLife,
    rate,
    numberOfBulbs,
    maxHours: Math.max(totalHours, hoursPerDay * DAYS_PER_YEAR * 10),
  });

  let breakEvenNote =
    'Simple break-even ignores replacements; ownership break-even includes purchase jumps at each lifetime.';
  if (ownershipBreakEvenHours == null && simpleBreakEvenHours == null) {
    breakEvenNote =
      'No break-even under these assumptions (insufficient electricity advantage or LED stays more expensive).';
  } else if (ownershipBreakEvenHours === 0) {
    breakEvenNote =
      'LED ownership cost is already ≤ regular at installation (hour 0).';
  }

  const cumulative = calculateCumulativeCosts({
    ledPrice,
    regularPrice,
    ledWatts,
    regularWatts,
    ledLifetime: ledLife,
    regularLifetime: regularLife,
    rate,
    numberOfBulbs,
    maxHours: totalHours,
  });

  const projections = calculateSavingsProjection({
    ledPrice,
    regularPrice,
    ledWatts,
    regularWatts,
    ledLifetime: ledLife,
    regularLifetime: regularLife,
    rate,
    numberOfBulbs,
    hoursPerDay,
  });

  let avoidedEmissionsKg: number | null = null;
  let annualAvoidedEmissionsKg: number | null = null;
  if (input.showEmissions && input.emissionsFactor.trim() !== '') {
    const factor = parseNonNeg(input.emissionsFactor);
    avoidedEmissionsKg = calculateAvoidedEmissions(energySavedKwh, factor);
    annualAvoidedEmissionsKg = calculateAvoidedEmissions(
      annualEnergySavedKwh,
      factor
    );
  }

  const money = (n: number) => formatCurrencyValue(n, input.currency);
  const formulaSteps = [
    `Total usage hours = ${roundKwh(totalHours, 2)} (${input.periodValue} ${input.periodUnit} @ ${hoursPerDay} h/day)`,
    `LED energy = ${led.energyKwh} kWh · elec ${money(led.electricityCost)} · bulbs ${led.bulbsPurchased} (${led.replacementCount} replacements) · TCO ${money(led.totalCost)}`,
    `Regular (${REGULAR_TYPE_LABELS[input.regularType]}) energy = ${regular.energyKwh} kWh · TCO ${money(regular.totalCost)}`,
    `Energy saved = ${energySavedKwh} kWh` +
      (energySavingsPercent != null ? ` (${energySavingsPercent}%)` : ''),
    `Money saved = ${money(moneySaved)}` +
      (costSavingsPercent != null ? ` (${costSavingsPercent}% of regular TCO)` : ''),
    simpleBreakEvenHours != null
      ? `Simple break-even ≈ ${simpleBreakEvenHours} usage hours`
      : 'Simple break-even: n/a',
    ownershipBreakEvenHours != null
      ? `Ownership break-even (first crossover) ≈ ${ownershipBreakEvenHours} usage hours`
      : 'Ownership break-even: none within scan horizon',
  ];

  const warnings = [
    'Compare bulbs with similar lumen output for a fair brightness match — wattage alone is not brightness.',
    'Lifetimes and prices are estimates; actual results vary by product and duty cycle.',
  ];
  if (moneySaved < 0) {
    warnings.push(
      'LED total ownership cost is higher over this period — shown as negative savings (additional cost).'
    );
  }
  if (input.showTou) {
    warnings.push(
      'TOU uses a hours-weighted average rate from peak and off-peak inputs.'
    );
  }

  const explanation =
    moneySaved >= 0
      ? `Switching ${numberOfBulbs} socket(s) to LED saves about ${money(moneySaved)} and ${energySavedKwh} kWh over the selected period.`
      : `Over this period LED costs about ${money(-moneySaved)} more in total ownership (negative savings).`;

  return {
    currency: input.currency,
    breakdown: {
      totalHours,
      effectiveRate: rate,
      numberOfBulbs,
      led,
      regular,
      energySavedKwh,
      moneySaved,
      annualEnergySavedKwh,
      annualMoneySaved,
      energySavingsPercent,
      costSavingsPercent,
      simpleBreakEvenHours,
      ownershipBreakEvenHours,
      breakEvenNote,
      avoidedEmissionsKg,
      annualAvoidedEmissionsKg,
      cumulative,
      projections,
      chartEnergy: [
        { label: 'LED', value: led.energyKwh },
        { label: 'Regular', value: regular.energyKwh },
      ],
      chartCost: [
        { label: 'LED TCO', value: led.totalCost },
        { label: 'Regular TCO', value: regular.totalCost },
      ],
    },
    explanation,
    warnings,
    formulaSteps,
  };
}

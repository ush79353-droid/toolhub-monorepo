/**
 * Pure quit-smoking financial engine — no React / Mongo / HTTP.
 * Currency amounts are denomination-only (no FX).
 */

import { formatCurrencyValue } from '@/tools/shared/currency';
import type {
  ConsumptionUnit,
  ContributionSchedule,
  DurationUnit,
  GoalResult,
  QuitSmokingResult,
  SavingsGoal,
  TimeSeriesPoint,
} from './types';
import { DAYS_PER_AVG_MONTH, DAYS_PER_AVG_YEAR } from './types';

export function roundMoney(n: number): number {
  if (!Number.isFinite(n)) return 0;
  return Math.round(n * 100) / 100;
}

export function roundN(n: number, digits = 6): number {
  if (!Number.isFinite(n)) return 0;
  const f = 10 ** digits;
  return Math.round(n * f) / f;
}

export function normalizeCigarettesPerDay(
  amount: number,
  unit: ConsumptionUnit
): number {
  if (!Number.isFinite(amount) || amount < 0) return NaN;
  switch (unit) {
    case 'day':
      return amount;
    case 'week':
      return amount / 7;
    case 'month':
      return amount / DAYS_PER_AVG_MONTH;
    default:
      return NaN;
  }
}

export function durationToDays(
  value: number,
  unit: DurationUnit
): number {
  if (!Number.isFinite(value) || value < 0) return NaN;
  switch (unit) {
    case 'days':
      return value;
    case 'weeks':
      return value * 7;
    case 'months':
      return value * DAYS_PER_AVG_MONTH;
    case 'years':
      return value * DAYS_PER_AVG_YEAR;
    default:
      return NaN;
  }
}

export function calculatePacksPerDay(
  cigarettesPerDay: number,
  packSize: number
): number {
  if (
    !Number.isFinite(cigarettesPerDay) ||
    !Number.isFinite(packSize) ||
    packSize <= 0 ||
    cigarettesPerDay < 0
  ) {
    return NaN;
  }
  return cigarettesPerDay / packSize;
}

export function calculateDailyCost(
  cigarettesPerDay: number,
  packSize: number,
  packCost: number
): number {
  const packs = calculatePacksPerDay(cigarettesPerDay, packSize);
  if (!Number.isFinite(packs) || !Number.isFinite(packCost) || packCost < 0) {
    return NaN;
  }
  return packs * packCost;
}

export function calculateWeeklyCost(dailyCost: number): number {
  return dailyCost * 7;
}

export function calculateMonthlyCost(dailyCost: number): number {
  return dailyCost * DAYS_PER_AVG_MONTH;
}

export function calculateAnnualCost(dailyCost: number): number {
  return dailyCost * DAYS_PER_AVG_YEAR;
}

export function calculateMoneySaved(
  dailyCost: number,
  days: number
): number {
  if (!Number.isFinite(dailyCost) || !Number.isFinite(days) || days < 0) {
    return NaN;
  }
  return dailyCost * days;
}

export function calculateCigarettesAvoided(
  cigarettesPerDay: number,
  days: number
): number {
  if (
    !Number.isFinite(cigarettesPerDay) ||
    !Number.isFinite(days) ||
    cigarettesPerDay < 0 ||
    days < 0
  ) {
    return NaN;
  }
  return cigarettesPerDay * days;
}

export function periodsPerYear(schedule: ContributionSchedule): number {
  switch (schedule) {
    case 'daily':
      return DAYS_PER_AVG_YEAR;
    case 'weekly':
      return DAYS_PER_AVG_YEAR / 7;
    case 'monthly':
      return 12;
    default:
      return 12;
  }
}

/** Period rate from annual effective return R: r = (1+R)^(1/m) - 1 */
export function periodRateFromAnnual(
  annualEffectiveReturn: number,
  periodsPerYearCount: number
): number {
  if (
    !Number.isFinite(annualEffectiveReturn) ||
    !Number.isFinite(periodsPerYearCount) ||
    annualEffectiveReturn <= -1 ||
    periodsPerYearCount <= 0
  ) {
    return NaN;
  }
  return (1 + annualEffectiveReturn) ** (1 / periodsPerYearCount) - 1;
}

/**
 * End-of-period annuity FV. If r=0, FV = PMT * n.
 * Starting balance grows as SB * (1+r)^n separately.
 */
export function futureValueAnnuity(
  pmt: number,
  periodRate: number,
  periods: number,
  startingBalance = 0
): {
  contributions: number;
  endingBalance: number;
  growth: number;
} {
  if (
    !Number.isFinite(pmt) ||
    !Number.isFinite(periodRate) ||
    !Number.isFinite(periods) ||
    !Number.isFinite(startingBalance) ||
    periods < 0 ||
    pmt < 0 ||
    startingBalance < 0
  ) {
    return { contributions: NaN, endingBalance: NaN, growth: NaN };
  }
  const n = periods;
  const contributions = pmt * n;
  let annuityFv: number;
  if (Math.abs(periodRate) < 1e-15) {
    annuityFv = contributions;
  } else {
    annuityFv = pmt * (((1 + periodRate) ** n - 1) / periodRate);
  }
  const startGrown = startingBalance * (1 + periodRate) ** n;
  const endingBalance = annuityFv + startGrown;
  const growth = endingBalance - contributions - startingBalance;
  return { contributions, endingBalance, growth };
}

/** Cumulative smoking spend with optional annual price increase (continuous days). */
export function cumulativeSmokingSpend(
  baseDailyCost: number,
  days: number,
  annualPriceIncrease: number
): number {
  if (
    !Number.isFinite(baseDailyCost) ||
    !Number.isFinite(days) ||
    !Number.isFinite(annualPriceIncrease) ||
    days < 0 ||
    baseDailyCost < 0
  ) {
    return NaN;
  }
  if (days === 0) return 0;
  if (Math.abs(annualPriceIncrease) < 1e-15) {
    return baseDailyCost * days;
  }
  // Daily compounding of price: cost(d) = base * (1+R)^(d/365.2425)
  // Integral approx via yearly slices for stability
  let total = 0;
  const wholeYears = Math.floor(days / DAYS_PER_AVG_YEAR);
  const remDays = days - wholeYears * DAYS_PER_AVG_YEAR;
  for (let y = 0; y < wholeYears; y++) {
    const yearDaily = baseDailyCost * (1 + annualPriceIncrease) ** y;
    total += yearDaily * DAYS_PER_AVG_YEAR;
  }
  const remDaily =
    baseDailyCost * (1 + annualPriceIncrease) ** wholeYears;
  total += remDaily * remDays;
  return total;
}

export function inflationAdjust(
  nominal: number,
  annualInflation: number,
  years: number
): number {
  if (
    !Number.isFinite(nominal) ||
    !Number.isFinite(annualInflation) ||
    !Number.isFinite(years) ||
    annualInflation <= -1
  ) {
    return NaN;
  }
  return nominal / (1 + annualInflation) ** years;
}

function buildSeries(opts: {
  dailyCost: number;
  durationDays: number;
  annualReturn: number;
  schedule: ContributionSchedule;
  allocation: number;
  startingBalance: number;
  priceIncrease: number;
  axis: 'years' | 'months';
}): TimeSeriesPoint[] {
  const m = periodsPerYear(opts.schedule);
  const r = periodRateFromAnnual(opts.annualReturn, m);
  const maxPoints = opts.axis === 'years' ? 40 : 120;
  const stepDays =
    opts.axis === 'years' ? DAYS_PER_AVG_YEAR : DAYS_PER_AVG_MONTH;
  const points: TimeSeriesPoint[] = [];
  const nSteps = Math.max(
    1,
    Math.min(maxPoints, Math.ceil(opts.durationDays / stepDays))
  );

  for (let i = 1; i <= nSteps; i++) {
    const day = Math.min(opts.durationDays, i * stepDays);
    const smokingSpend = cumulativeSmokingSpend(
      opts.dailyCost,
      day,
      opts.priceIncrease
    );
    const moneySaved = smokingSpend; // avoided spend equals projected continue-smoking spend at same rate/path
    const allocatedDaily = opts.dailyCost * opts.allocation;
    // Approximate contributions using constant initial daily cost * allocation (price increase on cigs ≠ auto-raise contributions)
    const years = day / DAYS_PER_AVG_YEAR;
    const periods = years * m;
    const pmt =
      opts.schedule === 'daily'
        ? allocatedDaily
        : opts.schedule === 'weekly'
          ? allocatedDaily * 7
          : allocatedDaily * DAYS_PER_AVG_MONTH;
    const fv = futureValueAnnuity(
      pmt,
      r,
      periods,
      opts.startingBalance
    );
    points.push({
      label:
        opts.axis === 'years'
          ? `Y${i}`
          : `M${i}`,
      day,
      smokingSpend: roundMoney(smokingSpend),
      moneySaved: roundMoney(moneySaved),
      contributions: roundMoney(fv.contributions),
      investmentBalance: roundMoney(fv.endingBalance),
      investmentGrowth: roundMoney(fv.growth),
    });
  }
  return points;
}

function daysToReach(
  target: number,
  dailyAllocated: number,
  annualReturn: number,
  schedule: ContributionSchedule,
  startingBalance: number,
  withInvest: boolean
): number | null {
  if (target <= startingBalance) return 0;
  if (dailyAllocated <= 0 && startingBalance < target) return null;
  if (!withInvest || Math.abs(annualReturn) < 1e-15) {
    const need = target - startingBalance;
    if (dailyAllocated <= 0) return null;
    return need / dailyAllocated;
  }
  const m = periodsPerYear(schedule);
  const r = periodRateFromAnnual(annualReturn, m);
  const pmt =
    schedule === 'daily'
      ? dailyAllocated
      : schedule === 'weekly'
        ? dailyAllocated * 7
        : dailyAllocated * DAYS_PER_AVG_MONTH;
  // Binary search periods
  let lo = 0;
  let hi = m * 80;
  for (let i = 0; i < 80; i++) {
    const mid = (lo + hi) / 2;
    const fv = futureValueAnnuity(pmt, r, mid, startingBalance);
    if (fv.endingBalance >= target) hi = mid;
    else lo = mid;
  }
  return (hi / m) * DAYS_PER_AVG_YEAR;
}

export function calculateQuitSmoking(input: {
  currency: QuitSmokingResult['currency'];
  cigarettesPerDay: number;
  packSize: number;
  packCost: number;
  durationDays: number;
  annualReturn: number;
  schedule: ContributionSchedule;
  startingBalance: number;
  allocationPercent: number;
  priceIncrease: number;
  inflation: number;
  chartAxis: 'years' | 'months';
  goals: { id: string; label: string; amount: number }[];
  quitDaysElapsed: number | null;
}): QuitSmokingResult {
  const warnings = [
    'Financial projections only — not medical advice or guaranteed investment returns.',
    'Currency amounts are denomination-only (no FX conversion).',
    'Uses average Gregorian year length 365.2425 days.',
  ];
  const formulaSteps: string[] = [];

  const packsPerDay = calculatePacksPerDay(
    input.cigarettesPerDay,
    input.packSize
  );
  const dailyCost = calculateDailyCost(
    input.cigarettesPerDay,
    input.packSize,
    input.packCost
  );
  const weeklyCost = calculateWeeklyCost(dailyCost);
  const monthlyCost = calculateMonthlyCost(dailyCost);
  const annualCost = calculateAnnualCost(dailyCost);

  formulaSteps.push(
    `Packs/day = ${input.cigarettesPerDay} / ${input.packSize} = ${roundN(packsPerDay, 6)}`
  );
  formulaSteps.push(
    `Daily cost = packs/day × pack cost = ${roundN(dailyCost, 6)}`
  );
  formulaSteps.push(
    `Annual cost = daily × ${DAYS_PER_AVG_YEAR} = ${roundN(annualCost, 6)}`
  );

  const moneySaved = cumulativeSmokingSpend(
    dailyCost,
    input.durationDays,
    input.priceIncrease
  );
  const cigarettesAvoided = calculateCigarettesAvoided(
    input.cigarettesPerDay,
    input.durationDays
  );
  const packsAvoided = cigarettesAvoided / input.packSize;
  const allocation = input.allocationPercent / 100;
  const allocatedToSavings = moneySaved * allocation;
  const redirectedElsewhere = moneySaved - allocatedToSavings;

  const m = periodsPerYear(input.schedule);
  const r = periodRateFromAnnual(input.annualReturn, m);
  const years = input.durationDays / DAYS_PER_AVG_YEAR;
  const allocatedDaily = dailyCost * allocation;
  const pmt =
    input.schedule === 'daily'
      ? allocatedDaily
      : input.schedule === 'weekly'
        ? allocatedDaily * 7
        : allocatedDaily * DAYS_PER_AVG_MONTH;
  const fv = futureValueAnnuity(
    pmt,
    r,
    years * m,
    input.startingBalance
  );

  formulaSteps.push(
    `FV annuity with PMT=${roundN(pmt, 4)}, r=${roundN(r, 8)}, n=${roundN(years * m, 4)}`
  );

  const milestoneDays = [
    7,
    DAYS_PER_AVG_MONTH,
    DAYS_PER_AVG_MONTH * 3,
    DAYS_PER_AVG_MONTH * 6,
    DAYS_PER_AVG_YEAR,
    DAYS_PER_AVG_YEAR * 5,
    DAYS_PER_AVG_YEAR * 10,
    DAYS_PER_AVG_YEAR * 20,
    input.durationDays,
  ];
  const milestoneLabels = [
    '1 week',
    '1 month',
    '3 months',
    '6 months',
    '1 year',
    '5 years',
    '10 years',
    '20 years',
    'Selected duration',
  ];
  const milestones = milestoneDays.map((days, i) => ({
    label: milestoneLabels[i],
    days,
    moneySaved: roundMoney(
      cumulativeSmokingSpend(dailyCost, days, input.priceIncrease)
    ),
  }));

  const series = buildSeries({
    dailyCost,
    durationDays: input.durationDays,
    annualReturn: input.annualReturn,
    schedule: input.schedule,
    allocation,
    startingBalance: input.startingBalance,
    priceIncrease: input.priceIncrease,
    axis: input.chartAxis,
  });

  const goals: GoalResult[] = input.goals.map((g) => ({
    id: g.id,
    label: g.label,
    amount: g.amount,
    daysWithoutInvest: daysToReach(
      g.amount,
      allocatedDaily,
      0,
      input.schedule,
      input.startingBalance,
      false
    ),
    daysWithInvest: daysToReach(
      g.amount,
      allocatedDaily,
      input.annualReturn,
      input.schedule,
      input.startingBalance,
      true
    ),
  }));

  const quitDaysElapsed: number | null = input.quitDaysElapsed;
  let quitMoneySaved: number | null = null;
  let quitCigarettesAvoided: number | null = null;
  if (quitDaysElapsed != null && quitDaysElapsed >= 0) {
    quitMoneySaved = calculateMoneySaved(dailyCost, quitDaysElapsed);
    quitCigarettesAvoided = calculateCigarettesAvoided(
      input.cigarettesPerDay,
      quitDaysElapsed
    );
  }

  if (input.inflation > 0) {
    const real = inflationAdjust(
      fv.endingBalance,
      input.inflation,
      years
    );
    formulaSteps.push(
      `Inflation-adjusted ending balance ≈ ${roundMoney(real)} (purchasing power)`
    );
    warnings.push(
      'Inflation adjustment applies only to displayed purchasing-power note for the ending balance—not double-counted into contributions.'
    );
  }

  const last = series[series.length - 1];
  const chartSmoking = series.slice(-12).map((p) => ({
    label: p.label,
    value: p.smokingSpend,
  }));
  const chartSaved = series.slice(-12).map((p) => ({
    label: p.label,
    value: p.moneySaved,
  }));
  const chartInvest = [
    { label: 'Contributions', value: roundMoney(fv.contributions) },
    { label: 'Growth', value: roundMoney(Math.max(0, fv.growth)) },
    { label: 'Start', value: roundMoney(input.startingBalance) },
  ];
  const chartCompare = [
    {
      label: 'Continue smoking spend',
      value: roundMoney(moneySaved),
    },
    {
      label: 'Money not spent',
      value: roundMoney(moneySaved),
    },
    {
      label: 'Invested balance',
      value: roundMoney(fv.endingBalance),
    },
  ];

  void last;

  return {
    currency: input.currency,
    breakdown: {
      cigarettesPerDay: roundN(input.cigarettesPerDay, 6),
      packSize: input.packSize,
      packCost: roundMoney(input.packCost),
      packsPerDay: roundN(packsPerDay, 6),
      dailyCost: roundMoney(dailyCost),
      weeklyCost: roundMoney(weeklyCost),
      monthlyCost: roundMoney(monthlyCost),
      annualCost: roundMoney(annualCost),
      annualCigarettes: roundN(
        input.cigarettesPerDay * DAYS_PER_AVG_YEAR,
        4
      ),
      annualPacks: roundN(
        (input.cigarettesPerDay * DAYS_PER_AVG_YEAR) / input.packSize,
        4
      ),
      durationDays: roundN(input.durationDays, 4),
      cigarettesAvoided: roundN(cigarettesAvoided, 4),
      packsAvoided: roundN(packsAvoided, 4),
      moneySaved: roundMoney(moneySaved),
      allocatedToSavings: roundMoney(allocatedToSavings),
      redirectedElsewhere: roundMoney(redirectedElsewhere),
      totalContributions: roundMoney(fv.contributions),
      investmentGrowth: roundMoney(fv.growth),
      endingBalance: roundMoney(fv.endingBalance),
      startingBalance: roundMoney(input.startingBalance),
      milestones,
      series,
      goals,
      quitDaysElapsed,
      quitMoneySaved:
        quitMoneySaved != null ? roundMoney(quitMoneySaved) : null,
      quitCigarettesAvoided:
        quitCigarettesAvoided != null
          ? roundN(quitCigarettesAvoided, 2)
          : null,
      chartSmoking,
      chartSaved,
      chartInvest,
      chartCompare,
    },
    explanation: `At ${roundN(input.cigarettesPerDay, 1)} cigarettes/day and ${formatCurrencyValue(input.packCost, input.currency)}/pack, daily cost is about ${formatCurrencyValue(roundMoney(dailyCost), input.currency)}. Over the selected period, avoided spend ≈ ${formatCurrencyValue(roundMoney(moneySaved), input.currency)}; invested projection ≈ ${formatCurrencyValue(roundMoney(fv.endingBalance), input.currency)}.`,
    formulaSteps,
    warnings,
  };
}

export function formatResultSummary(
  result: QuitSmokingResult,
  pageUrl: string
): string {
  const b = result.breakdown;
  const money = (v: number) => formatCurrencyValue(v, result.currency);
  return [
    'Quit Smoking and Save Calculator | Omega Calculators',
    '',
    result.explanation,
    `Cigarettes/day: ${b.cigarettesPerDay}`,
    `Pack size: ${b.packSize} · Pack cost: ${money(b.packCost)}`,
    `Daily / weekly / annual: ${money(b.dailyCost)} / ${money(b.weeklyCost)} / ${money(b.annualCost)}`,
    `Duration days: ${b.durationDays}`,
    `Cigarettes avoided: ${b.cigarettesAvoided} · Packs: ${b.packsAvoided}`,
    `Money not spent: ${money(b.moneySaved)}`,
    `Contributions: ${money(b.totalContributions)} · Growth: ${money(b.investmentGrowth)} · Ending: ${money(b.endingBalance)}`,
    '',
    'Hypothetical projections — not investment or medical advice.',
    '',
    pageUrl,
  ].join('\n');
}

export function parseGoals(
  goals: SavingsGoal[]
): { id: string; label: string; amount: number }[] {
  return goals
    .map((g) => ({
      id: g.id,
      label: g.label,
      amount: Number(g.amount),
    }))
    .filter((g) => Number.isFinite(g.amount) && g.amount > 0);
}

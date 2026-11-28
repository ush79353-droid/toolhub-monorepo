/**
 * Generator Wattage — pure sizing math.
 * Running: Σ(P_run × Q) for enabled appliances.
 * Extra surge: max(0, P_start − P_run) × Q.
 * Staggered peak: P_running + max(extra_i).
 * Group peak: P_running + Σ(extra in group); use max over groups.
 */

import type {
  ApplianceLoadLine,
  GeneratorApplianceInput,
  GeneratorCompatibilityResult,
  GeneratorEnergyEstimate,
  GeneratorSizingResult,
  GeneratorWattageInput,
  PowerUnit,
  StartingBehavior,
  StartupMode,
} from './types';

export function convertWattsToKilowatts(watts: number): number {
  return watts / 1000;
}

export function convertKilowattsToWatts(kW: number): number {
  return kW * 1000;
}

export function toWatts(value: number, unit: PowerUnit): number {
  return unit === 'kW' ? convertKilowattsToWatts(value) : value;
}

export function fromWatts(watts: number, unit: PowerUnit): number {
  return unit === 'kW' ? convertWattsToKilowatts(watts) : watts;
}

export function convertKWToKVA(kW: number, powerFactor: number): number {
  if (!(powerFactor > 0)) return NaN;
  return kW / powerFactor;
}

export function calculateApplianceRunningWatts(
  runningWattsEach: number,
  quantity: number,
): number {
  return runningWattsEach * quantity;
}

export function resolveStartingWattsEach(
  runningWattsEach: number,
  startingWattsEach: number,
  behavior: StartingBehavior,
  customMultiplier: number,
): number {
  if (behavior === 'none') return runningWattsEach;
  if (behavior === 'custom') {
    return runningWattsEach * Math.max(1, customMultiplier);
  }
  return startingWattsEach;
}

export function calculateAdditionalStartupSurge(
  runningWattsEach: number,
  startingWattsEach: number,
  quantity: number,
): number {
  const extraEach = Math.max(0, startingWattsEach - runningWattsEach);
  return extraEach * quantity;
}

export function calculateTotalRunningWatts(
  lines: { contributionRunningWatts: number; enabled: boolean }[],
): number {
  return lines
    .filter((l) => l.enabled)
    .reduce((s, l) => s + l.contributionRunningWatts, 0);
}

export function calculatePeakStartingWattsStaggered(
  totalRunning: number,
  additionalSurges: number[],
): number {
  const maxExtra = additionalSurges.length
    ? Math.max(0, ...additionalSurges)
    : 0;
  return totalRunning + maxExtra;
}

export function calculateStartupGroupDemand(
  totalRunning: number,
  lines: { enabled: boolean; startupGroup: string; contributionAdditionalSurgeWatts: number }[],
): { peak: number; groupLabel: string; groupExtra: number } {
  const groups = new Map<string, number>();
  for (const line of lines) {
    if (!line.enabled) continue;
    const key = (line.startupGroup || 'A').trim() || 'A';
    groups.set(key, (groups.get(key) ?? 0) + line.contributionAdditionalSurgeWatts);
  }
  let bestLabel = 'A';
  let bestExtra = 0;
  for (const [label, extra] of groups) {
    if (extra > bestExtra) {
      bestExtra = extra;
      bestLabel = label;
    }
  }
  return {
    peak: totalRunning + bestExtra,
    groupLabel: bestLabel,
    groupExtra: bestExtra,
  };
}

export function calculateRecommendedRunningCapacity(
  runningWatts: number,
  marginPercent: number,
): number {
  return runningWatts * (1 + marginPercent / 100);
}

export function calculateRecommendedSurgeCapacity(
  peakWatts: number,
  marginPercent: number,
): number {
  return peakWatts * (1 + marginPercent / 100);
}

export function checkGeneratorCompatibility(opts: {
  requiredRunning: number;
  requiredSurge: number;
  generatorRunning: number;
  generatorSurge: number;
}): GeneratorCompatibilityResult {
  const runningHeadroomWatts =
    opts.generatorRunning - opts.requiredRunning;
  const surgeHeadroomWatts = opts.generatorSurge - opts.requiredSurge;
  const runningCapacityPass = runningHeadroomWatts >= 0;
  const surgeCapacityPass = surgeHeadroomWatts >= 0;
  const compatible = runningCapacityPass && surgeCapacityPass;
  return {
    runningCapacityPass,
    surgeCapacityPass,
    runningHeadroomWatts,
    surgeHeadroomWatts,
    compatible,
    message: compatible
      ? 'Estimated suitability: Compatible (illustrative wattage check only — not a safety certification).'
      : 'Estimated suitability: Not compatible — generator rating appears insufficient for the modeled load.',
  };
}

export function calculateEstimatedEnergyUsage(opts: {
  averageWatts: number;
  hoursPerDay: number;
  daysPerMonth: number;
  dutyCycleFraction: number;
}): GeneratorEnergyEstimate {
  const effective =
    opts.averageWatts *
    Math.max(0, Math.min(1, opts.dutyCycleFraction));
  const dailyKWh = (effective * opts.hoursPerDay) / 1000;
  return {
    averageWatts: effective,
    dailyKWh,
    monthlyKWh: dailyKWh * opts.daysPerMonth,
  };
}

export function fmt(n: number, digits = 2): string {
  if (!Number.isFinite(n)) return '—';
  const rounded = Number(n.toFixed(digits));
  if (Object.is(rounded, -0) || rounded === 0) return '0';
  return String(rounded);
}

function parseNonNeg(raw: string, allowZero: boolean): number | null {
  const t = raw.trim().replace(/,/g, '');
  if (!t) return null;
  const n = Number(t);
  if (!Number.isFinite(n)) return NaN;
  if (n < 0) return NaN;
  if (!allowZero && n === 0) return NaN;
  if (n > 1e12) return NaN;
  return n;
}

function parsePositiveInt(raw: string): number | null {
  const t = raw.trim().replace(/,/g, '');
  if (!t) return null;
  const n = Number(t);
  if (!Number.isFinite(n) || !Number.isInteger(n) || n < 1 || n > 1e6)
    return NaN;
  return n;
}

function buildLine(
  app: GeneratorApplianceInput,
): ApplianceLoadLine | null {
  const runRaw = parseNonNeg(app.runningPower, true);
  const startRaw = parseNonNeg(app.startingPower, true);
  const qty = parsePositiveInt(app.quantity);
  const mult = parseNonNeg(app.customMultiplier, false) ?? 2;
  if (
    runRaw == null ||
    startRaw == null ||
    qty == null ||
    [runRaw, startRaw, qty, mult].some((x) => Number.isNaN(x))
  ) {
    return null;
  }
  const runningEach = toWatts(runRaw, app.runningUnit);
  const startingInput = toWatts(startRaw, app.startingUnit);
  const startingEach = resolveStartingWattsEach(
    runningEach,
    startingInput,
    app.startingBehavior,
    mult,
  );
  const contributionRunningWatts = calculateApplianceRunningWatts(
    runningEach,
    qty,
  );
  const contributionAdditionalSurgeWatts = calculateAdditionalStartupSurge(
    runningEach,
    startingEach,
    qty,
  );
  return {
    id: app.id,
    name: app.name.trim() || 'Appliance',
    quantity: qty,
    runningWatts: runningEach,
    startingWatts: startingEach,
    additionalSurgeWatts: Math.max(0, startingEach - runningEach),
    enabled: app.enabled,
    startupGroup: (app.startupGroup || 'A').trim() || 'A',
    contributionRunningWatts,
    contributionAdditionalSurgeWatts,
  };
}

export function calculateGeneratorSizing(
  input: GeneratorWattageInput,
): GeneratorSizingResult | null {
  const warnings: string[] = [
    'Illustrative sizing only — use appliance labels and generator manufacturer ratings for final selection.',
    'Starting watts are treated as total startup demand (not additional watts above running).',
    'Staggered-start peak assumes one appliance (or one group) starts while the selected running load is already on.',
    'Never operate portable generators indoors or near openings (carbon monoxide hazard). Building backfeed requires a proper transfer switch and qualified installation.',
  ];

  if (input.appliances.length === 0) return null;

  const lines: ApplianceLoadLine[] = [];
  for (const app of input.appliances) {
    const line = buildLine(app);
    if (!line) return null;
    if (line.startingWatts < line.runningWatts - 1e-9) {
      // still allow; extra surge clamps to 0 — caller validation should warn
    }
    lines.push(line);
  }

  const enabled = lines.filter((l) => l.enabled);
  if (enabled.length === 0) return null;

  const totalRunningWatts = calculateTotalRunningWatts(lines);

  const runningMargin = parseNonNeg(input.runningMarginPercent, true);
  const surgeMargin = parseNonNeg(input.surgeMarginPercent, true);
  const pf = parseNonNeg(input.powerFactor, false);
  if (
    runningMargin == null ||
    surgeMargin == null ||
    Number.isNaN(runningMargin!) ||
    Number.isNaN(surgeMargin!) ||
    runningMargin! > 100 ||
    surgeMargin! > 100
  ) {
    return null;
  }
  if (pf == null || Number.isNaN(pf) || pf > 1) return null;

  const mode: StartupMode = input.startupMode;
  let estimatedPeakStartingWatts: number;
  let maximumAdditionalSurgeWatts: number;
  let peakScenarioLabel: string;

  if (mode === 'group') {
    const g = calculateStartupGroupDemand(totalRunningWatts, lines);
    estimatedPeakStartingWatts = g.peak;
    maximumAdditionalSurgeWatts = g.groupExtra;
    peakScenarioLabel = `Startup group “${g.groupLabel}” starts together while running load is on`;
  } else {
    const extras = enabled.map((l) => l.contributionAdditionalSurgeWatts);
    estimatedPeakStartingWatts = calculatePeakStartingWattsStaggered(
      totalRunningWatts,
      extras,
    );
    maximumAdditionalSurgeWatts = extras.length ? Math.max(0, ...extras) : 0;
    peakScenarioLabel =
      'Staggered start: largest single additional surge while running load is on';
  }

  const recommendedRunningWatts = calculateRecommendedRunningCapacity(
    totalRunningWatts,
    runningMargin,
  );
  const recommendedSurgeWatts = calculateRecommendedSurgeCapacity(
    estimatedPeakStartingWatts,
    surgeMargin,
  );
  const recommendedRunningKW = convertWattsToKilowatts(
    recommendedRunningWatts,
  );
  const recommendedSurgeKW = convertWattsToKilowatts(recommendedSurgeWatts);
  const recommendedKVA = convertKWToKVA(recommendedRunningKW, pf);

  let compatibility: GeneratorCompatibilityResult | null = null;
  if (input.showCompatibility) {
    const gr = parseNonNeg(input.generatorRunning, false);
    const gs = parseNonNeg(input.generatorSurge, false);
    if (
      gr != null &&
      gs != null &&
      !Number.isNaN(gr) &&
      !Number.isNaN(gs)
    ) {
      compatibility = checkGeneratorCompatibility({
        requiredRunning: recommendedRunningWatts,
        requiredSurge: recommendedSurgeWatts,
        generatorRunning: toWatts(gr, input.generatorRunningUnit),
        generatorSurge: toWatts(gs, input.generatorSurgeUnit),
      });
    }
  }

  let energy: GeneratorEnergyEstimate | null = null;
  if (input.showEnergy) {
    const h = parseNonNeg(input.hoursPerDay, true);
    const d = parseNonNeg(input.daysPerMonth, false);
    const duty = parseNonNeg(input.dutyCyclePercent, true);
    if (
      h != null &&
      d != null &&
      duty != null &&
      !Number.isNaN(h) &&
      !Number.isNaN(d) &&
      !Number.isNaN(duty) &&
      h <= 24 &&
      duty <= 100
    ) {
      energy = calculateEstimatedEnergyUsage({
        averageWatts: totalRunningWatts,
        hoursPerDay: h,
        daysPerMonth: d,
        dutyCycleFraction: duty / 100,
      });
    }
  }

  const chartPoints = [
    { label: 'Running', value: totalRunningWatts },
    { label: 'Extra surge', value: maximumAdditionalSurgeWatts },
    { label: 'Peak', value: estimatedPeakStartingWatts },
    { label: 'Rec. run', value: recommendedRunningWatts },
    { label: 'Rec. surge', value: recommendedSurgeWatts },
  ];

  const formulaSteps = [
    `Enabled appliances: ${enabled.length} · simultaneous running load Σ(P×Q) = ${fmt(totalRunningWatts, 1)} W`,
    `Additional surge per line = max(0, P_start − P_run) × Q`,
    `${peakScenarioLabel} → peak ≈ ${fmt(estimatedPeakStartingWatts, 1)} W (extra ${fmt(maximumAdditionalSurgeWatts, 1)} W)`,
    `Recommended continuous = ${fmt(totalRunningWatts, 1)} × (1 + ${fmt(runningMargin, 1)}%) = ${fmt(recommendedRunningWatts, 1)} W`,
    `Recommended surge = ${fmt(estimatedPeakStartingWatts, 1)} × (1 + ${fmt(surgeMargin, 1)}%) = ${fmt(recommendedSurgeWatts, 1)} W`,
    `≈ ${fmt(recommendedRunningKW, 3)} kW continuous · ${fmt(recommendedSurgeKW, 3)} kW surge · ≈ ${fmt(recommendedKVA, 3)} kVA @ PF ${fmt(pf, 2)}`,
  ];

  return {
    lines,
    totalRunningWatts,
    maximumAdditionalSurgeWatts,
    estimatedPeakStartingWatts,
    recommendedRunningWatts,
    recommendedSurgeWatts,
    recommendedRunningKW,
    recommendedSurgeKW,
    recommendedKVA: Number.isFinite(recommendedKVA) ? recommendedKVA : null,
    powerFactor: pf,
    runningMarginPercent: runningMargin,
    surgeMarginPercent: surgeMargin,
    startupMode: mode,
    peakScenarioLabel,
    compatibility,
    energy,
    chartPoints,
    explanation: `Recommend at least ${fmt(recommendedRunningWatts, 0)} W continuous and ${fmt(recommendedSurgeWatts, 0)} W surge capacity (${peakScenarioLabel.toLowerCase()}).`,
    warnings,
    formulaSteps,
  };
}

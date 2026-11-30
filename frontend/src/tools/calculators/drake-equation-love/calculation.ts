/**
 * Pure Drake-for-love engine — multiplicative illustrative model.
 */

import { MODEL_NOTE, type DrakeLoveResult, type FunnelStage } from './types';

export function roundN(n: number, digits = 6): number {
  if (!Number.isFinite(n)) return NaN;
  const f = 10 ** digits;
  return Math.round(n * f) / f;
}

export function pctToFraction(pct: number): number {
  return pct / 100;
}

export function calculatePotentialPartners(input: {
  population: number;
  ageFraction: number;
  genderFraction: number;
  availabilityFraction: number;
  mutualInterestFraction: number;
  lifestyleFraction: number;
  valuesFraction: number;
  additionalFraction: number;
}): number {
  return (
    input.population *
    input.ageFraction *
    input.genderFraction *
    input.availabilityFraction *
    input.mutualInterestFraction *
    input.lifestyleFraction *
    input.valuesFraction *
    input.additionalFraction
  );
}

export function buildFunnel(args: {
  population: number;
  age: number;
  gender: number;
  availability: number;
  mutual: number;
  lifestyle: number;
  values: number;
  additional: number;
}): FunnelStage[] {
  const steps: { id: string; label: string; f: number }[] = [
    { id: 'start', label: 'Starting population', f: 1 },
    { id: 'age', label: 'Age eligible', f: args.age },
    { id: 'gender', label: 'Gender preference match', f: args.gender },
    { id: 'available', label: 'Available for dating', f: args.availability },
    { id: 'mutual', label: 'Mutual interest', f: args.mutual },
    { id: 'lifestyle', label: 'Lifestyle compatible', f: args.lifestyle },
    { id: 'values', label: 'Shared values', f: args.values },
    { id: 'other', label: 'Other preferences', f: args.additional },
  ];

  let remaining = args.population;
  const stages: FunnelStage[] = [];
  for (const step of steps) {
    if (step.id !== 'start') {
      remaining *= step.f;
    }
    stages.push({
      id: step.id,
      label: step.label,
      remaining,
      fractionUsed: step.f,
    });
  }
  return stages;
}

/**
 * P(at least one) = 1 − (1 − q)^n under i.i.d. encounter assumption.
 */
export function encounterProbability(
  encounters: number,
  q: number
): number {
  if (!Number.isFinite(encounters) || !Number.isFinite(q)) return NaN;
  if (encounters < 0 || q < 0 || q > 1) return NaN;
  if (encounters === 0) return 0;
  if (q === 0) return 0;
  if (q === 1) return 1;
  return 1 - Math.pow(1 - q, encounters);
}

export function scenarioDiff(
  partnersA: number,
  partnersB: number
): { absoluteDiff: number; percentDiff: number | null } {
  const absoluteDiff = partnersB - partnersA;
  const percentDiff =
    partnersA === 0
      ? partnersB === 0
        ? 0
        : null
      : (absoluteDiff / partnersA) * 100;
  return { absoluteDiff, percentDiff };
}

export function calculateDrakeLove(args: {
  population: number;
  ageFraction: number;
  genderFraction: number;
  availabilityFraction: number;
  mutualInterestFraction: number;
  lifestyleFraction: number;
  valuesFraction: number;
  additionalFraction: number;
  encounter:
    | { encounters: number; q: number }
    | null;
  scenarioB:
    | {
        population: number;
        ageFraction: number;
        genderFraction: number;
        availabilityFraction: number;
        mutualInterestFraction: number;
        lifestyleFraction: number;
        valuesFraction: number;
        additionalFraction: number;
      }
    | null;
}): DrakeLoveResult {
  const factors = {
    age: args.ageFraction,
    gender: args.genderFraction,
    availability: args.availabilityFraction,
    mutual: args.mutualInterestFraction,
    lifestyle: args.lifestyleFraction,
    values: args.valuesFraction,
    additional: args.additionalFraction,
  };

  const estimatedPartners = calculatePotentialPartners({
    population: args.population,
    ageFraction: factors.age,
    genderFraction: factors.gender,
    availabilityFraction: factors.availability,
    mutualInterestFraction: factors.mutual,
    lifestyleFraction: factors.lifestyle,
    valuesFraction: factors.values,
    additionalFraction: factors.additional,
  });

  const stages = buildFunnel({
    population: args.population,
    ...factors,
  });

  const compatiblePctOfPopulation =
    args.population > 0
      ? (estimatedPartners / args.population) * 100
      : 0;

  const warnings: string[] = [
    'Fractions are user assumptions, not verified local demographics.',
    'Multiplying marginal percentages ignores correlations among age, gender, and availability.',
  ];

  let encounter = null;
  if (args.encounter) {
    const probability = encounterProbability(
      args.encounter.encounters,
      args.encounter.q
    );
    encounter = {
      encounters: args.encounter.encounters,
      q: args.encounter.q,
      probability,
    };
    warnings.push(
      'Encounter probability assumes independent, identical meetings — not real social networks.'
    );
  }

  let scenario = null;
  if (args.scenarioB) {
    const partnersB = calculatePotentialPartners(args.scenarioB);
    const { absoluteDiff, percentDiff } = scenarioDiff(
      estimatedPartners,
      partnersB
    );
    scenario = {
      partnersA: estimatedPartners,
      partnersB,
      absoluteDiff,
      percentDiff,
    };
  }

  return {
    population: args.population,
    estimatedPartners: roundN(estimatedPartners, 8),
    compatiblePctOfPopulation: roundN(compatiblePctOfPopulation, 8),
    ineligiblePopulation: roundN(
      args.population - estimatedPartners,
      8
    ),
    stages: stages.map((s) => ({
      ...s,
      remaining: roundN(s.remaining, 8),
    })),
    factors,
    encounter: encounter
      ? {
          ...encounter,
          probability: roundN(encounter.probability, 8),
        }
      : null,
    scenario: scenario
      ? {
          partnersA: roundN(scenario.partnersA, 8),
          partnersB: roundN(scenario.partnersB, 8),
          absoluteDiff: roundN(scenario.absoluteDiff, 8),
          percentDiff:
            scenario.percentDiff == null
              ? null
              : roundN(scenario.percentDiff, 8),
        }
      : null,
    modelNote: MODEL_NOTE,
    warnings,
  };
}

export function formatCount(n: number, digits = 2): string {
  if (!Number.isFinite(n)) return '—';
  if (Math.abs(n) >= 1_000_000) {
    return roundN(n, 0).toLocaleString(undefined, {
      maximumFractionDigits: 0,
    });
  }
  if (Number.isInteger(roundN(n, 6))) {
    return roundN(n, 0).toLocaleString();
  }
  return roundN(n, digits).toLocaleString(undefined, {
    maximumFractionDigits: digits,
  });
}

export function formatPct(n: number, digits = 2): string {
  if (!Number.isFinite(n)) return '—';
  return `${roundN(n, digits)}%`;
}

export function formatResultSummary(
  result: DrakeLoveResult,
  pageUrl: string
): string {
  const lines = [
    'Drake Equation for Love Calculator',
    'Omega Calculators',
    '',
    `Estimated potential partners: ${formatCount(result.estimatedPartners)}`,
    `Share of population: ${formatPct(result.compatiblePctOfPopulation, 4)}`,
    '',
    'Funnel (illustrative):',
  ];
  for (const s of result.stages) {
    lines.push(`  ${s.label}: ${formatCount(s.remaining)}`);
  }
  if (result.encounter) {
    lines.push(
      '',
      `Illustrative P(≥1 compatible encounter): ${formatPct(result.encounter.probability * 100, 2)}`,
      `(n=${result.encounter.encounters}, q=${formatPct(result.encounter.q * 100, 4)})`
    );
  }
  if (result.scenario) {
    lines.push(
      '',
      `Scenario A: ${formatCount(result.scenario.partnersA)}`,
      `Scenario B: ${formatCount(result.scenario.partnersB)}`,
      `Difference: ${formatCount(result.scenario.absoluteDiff)}`
    );
  }
  lines.push('', result.modelNote, '', pageUrl);
  return lines.join('\n');
}

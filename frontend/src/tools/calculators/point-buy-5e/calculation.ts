import {
  ABILITIES,
  calculateAbilityModifier,
  formatModifier,
  getAbilityScoreCost,
  type AbilityBonusMap,
  type AbilityId,
  type AbilityScores,
} from './abilities';
import { getRaceConfig, type RaceId } from './races';
import { DISCLAIMER, MODEL_NOTE, type AbilityRowResult, type PointBuyResult } from './types';

export {
  calculateAbilityModifier,
  formatModifier,
  getAbilityScoreCost,
} from './abilities';

export function calculateTotalPointsSpent(scores: AbilityScores): number {
  let total = 0;
  for (const a of ABILITIES) {
    const cost = getAbilityScoreCost(scores[a.id]);
    if (cost == null) throw new Error(`No point-buy cost for ${a.label}`);
    total += cost;
  }
  return total;
}

export function calculateRemainingPoints(
  budget: number,
  pointsSpent: number
): number {
  return budget - pointsSpent;
}

export function calculateFinalAbilityScores(
  base: AbilityScores,
  bonuses: AbilityBonusMap
): AbilityScores {
  const out = {} as AbilityScores;
  for (const a of ABILITIES) {
    out[a.id] = base[a.id] + bonuses[a.id];
  }
  return out;
}

export function generatePointBuyResult(params: {
  budget: number;
  minScore: number;
  maxScore: number;
  scores: AbilityScores;
  bonuses: AbilityBonusMap;
  raceId: RaceId;
}): PointBuyResult {
  const { budget, minScore, maxScore, scores, bonuses, raceId } = params;
  const race = getRaceConfig(raceId);
  const pointsSpent = calculateTotalPointsSpent(scores);
  const remaining = calculateRemainingPoints(budget, pointsSpent);
  const finals = calculateFinalAbilityScores(scores, bonuses);

  const rows: AbilityRowResult[] = ABILITIES.map((a) => {
    const base = scores[a.id];
    const cost = getAbilityScoreCost(base);
    if (cost == null) throw new Error(`Invalid score for ${a.label}`);
    const bonus = bonuses[a.id];
    const total = finals[a.id];
    const modifier = calculateAbilityModifier(total);
    return {
      id: a.id,
      label: a.label,
      base,
      cost,
      bonus,
      total,
      modifier,
      modifierLabel: formatModifier(modifier),
    };
  });

  return {
    budget,
    minScore,
    maxScore,
    pointsSpent,
    remaining,
    overBudget: remaining < 0,
    raceId,
    raceLabel: race?.label ?? raceId,
    raceNote: race?.note ?? '',
    rows,
    modelNote: MODEL_NOTE,
    disclaimer: DISCLAIMER,
  };
}

export function formatResultSummary(
  result: PointBuyResult,
  pageUrl: string
): string {
  const lines = result.rows.map(
    (r) =>
      `${r.label}: base ${r.base} (${r.cost} pts) + ${formatModifier(r.bonus)} → ${r.total} (${r.modifierLabel})`
  );
  return [
    'Point Buy Calculator 5e',
    `Race: ${result.raceLabel}`,
    `Budget: ${result.budget} · Spent: ${result.pointsSpent} · Remaining: ${result.remaining}${result.overBudget ? ' (OVER BUDGET)' : ''}`,
    ...lines,
    MODEL_NOTE,
    DISCLAIMER,
    pageUrl,
  ].join('\n');
}

export type { AbilityId };

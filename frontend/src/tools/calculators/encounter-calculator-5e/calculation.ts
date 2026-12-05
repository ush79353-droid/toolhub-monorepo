import {
  CR_XP,
  DIFFICULTY_LABELS,
  DISCLAIMER,
  MODEL_NOTE,
  MULTIPLIER_STEPS,
  XP_THRESHOLDS,
  type ChallengeRating,
  type CharacterLevel,
  type DifficultyBand,
  type EncounterResult,
  type PartyThresholds,
} from './types';

export function getThresholdsForLevel(level: CharacterLevel): PartyThresholds {
  return { ...XP_THRESHOLDS[level] };
}

export function sumPartyThresholds(
  levels: readonly CharacterLevel[]
): PartyThresholds {
  const out: PartyThresholds = { easy: 0, medium: 0, hard: 0, deadly: 0 };
  for (const level of levels) {
    const t = XP_THRESHOLDS[level];
    out.easy += t.easy;
    out.medium += t.medium;
    out.hard += t.hard;
    out.deadly += t.deadly;
  }
  return out;
}

export function xpForCr(cr: ChallengeRating): number {
  return CR_XP[cr];
}

export function totalMonsterXp(
  groups: readonly { cr: ChallengeRating; quantity: number }[]
): { baseXp: number; monsterCount: number } {
  let baseXp = 0;
  let monsterCount = 0;
  for (const g of groups) {
    if (!Number.isInteger(g.quantity) || g.quantity < 1) {
      throw new Error('Invalid monster quantity');
    }
    baseXp += xpForCr(g.cr) * g.quantity;
    monsterCount += g.quantity;
  }
  return { baseXp, monsterCount };
}

/** Base multiplier from monster count (party 3–5). */
export function baseMultiplierForCount(monsterCount: number): number {
  if (monsterCount <= 0) throw new Error('No monsters');
  if (monsterCount === 1) return 1;
  if (monsterCount === 2) return 1.5;
  if (monsterCount <= 6) return 2;
  if (monsterCount <= 10) return 2.5;
  if (monsterCount <= 14) return 3;
  return 4;
}

function stepIndex(multiplier: number): number {
  const i = MULTIPLIER_STEPS.indexOf(
    multiplier as (typeof MULTIPLIER_STEPS)[number]
  );
  if (i < 0) throw new Error('Unknown multiplier');
  return i;
}

/**
 * Party-size adjustment: <3 → one step up; ≥6 → one step down; clamp ×1…×4.
 */
export function adjustedMultiplier(
  monsterCount: number,
  partySize: number
): number {
  let idx = stepIndex(baseMultiplierForCount(monsterCount));
  if (partySize < 3) idx = Math.min(MULTIPLIER_STEPS.length - 1, idx + 1);
  else if (partySize >= 6) idx = Math.max(0, idx - 1);
  return MULTIPLIER_STEPS[idx]!;
}

export function classifyDifficulty(
  adjustedXp: number,
  thresholds: PartyThresholds
): DifficultyBand {
  if (adjustedXp < thresholds.easy) return 'trivial';
  if (adjustedXp < thresholds.medium) return 'easy';
  if (adjustedXp < thresholds.hard) return 'medium';
  if (adjustedXp < thresholds.deadly) return 'hard';
  return 'deadly';
}

export function explainDifficulty(
  band: DifficultyBand,
  adjustedXp: number,
  thresholds: PartyThresholds
): string {
  const xp = formatXp(adjustedXp);
  switch (band) {
    case 'trivial':
      return `Your encounter is Below Easy because the adjusted monster XP (${xp}) is below the party’s Easy threshold (${formatXp(thresholds.easy)}).`;
    case 'easy':
      return `Your encounter is Easy because the adjusted monster XP (${xp}) is at least the Easy threshold (${formatXp(thresholds.easy)}) but below Medium (${formatXp(thresholds.medium)}).`;
    case 'medium':
      return `Your encounter is Medium because the adjusted monster XP (${xp}) is at least the Medium threshold (${formatXp(thresholds.medium)}) but below Hard (${formatXp(thresholds.hard)}).`;
    case 'hard':
      return `Your encounter is Hard because the adjusted monster XP (${xp}) is at least the Hard threshold (${formatXp(thresholds.hard)}) but below Deadly (${formatXp(thresholds.deadly)}).`;
    case 'deadly':
      return `Your encounter is Deadly because the adjusted monster XP (${xp}) meets or exceeds the party’s Deadly threshold (${formatXp(thresholds.deadly)}).`;
  }
}

export function formatXp(n: number): string {
  return n.toLocaleString('en-US');
}

export function calculateEncounter(args: {
  levels: readonly CharacterLevel[];
  monsters: readonly { cr: ChallengeRating; quantity: number }[];
}): EncounterResult {
  const { levels, monsters } = args;
  if (levels.length < 1) throw new Error('Need party');
  if (monsters.length < 1) throw new Error('Need monsters');

  const thresholds = sumPartyThresholds(levels);
  const { baseXp, monsterCount } = totalMonsterXp(monsters);
  const multiplier = adjustedMultiplier(monsterCount, levels.length);
  const adjustedXp = baseXp * multiplier;
  const difficulty = classifyDifficulty(adjustedXp, thresholds);
  const difficultyLabel = DIFFICULTY_LABELS[difficulty];

  return {
    partySize: levels.length,
    monsterCount,
    baseMonsterXp: baseXp,
    multiplier,
    adjustedXp,
    thresholds,
    difficulty,
    difficultyLabel,
    explanation: explainDifficulty(difficulty, adjustedXp, thresholds),
    levels: [...levels],
    summaryLines: [
      `Party: ${levels.length} PC(s) — levels ${levels.join(', ')}`,
      `Monsters: ${monsterCount} (base XP ${formatXp(baseXp)})`,
      `Multiplier: ×${multiplier}`,
      `Adjusted XP: ${formatXp(adjustedXp)}`,
      `Difficulty: ${difficultyLabel}`,
      `Thresholds E/M/H/D: ${formatXp(thresholds.easy)} / ${formatXp(thresholds.medium)} / ${formatXp(thresholds.hard)} / ${formatXp(thresholds.deadly)}`,
    ],
  };
}

export function formatResultSummary(
  result: EncounterResult,
  pageUrl: string
): string {
  return [
    'Encounter Calculator 5e',
    ...result.summaryLines,
    result.explanation,
    MODEL_NOTE,
    DISCLAIMER,
    pageUrl,
  ].join('\n');
}

/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Three CR 1 monsters vs four level-3 PCs',
  inputs: {
    levels: [3, 3, 3, 3],
    monsters: [{ cr: '1', quantity: 3 }],
  },
  outputs: {
    partySize: 4,
    monsterCount: 3,
    baseMonsterXp: 600,
    multiplier: 2,
    adjustedXp: 1200,
    thresholds: { easy: 300, medium: 600, hard: 900, deadly: 1600 },
    difficulty: 'hard',
    difficultyLabel: 'Hard',
    explanation:
      'Your encounter is Hard because the adjusted monster XP (1,200) is at least the Hard threshold (900) but below Deadly (1,600).',
  },
  prose:
    'Four level-3 PCs facing three CR 1 monsters (base XP 600, ×2 multiplier → adjusted XP 1,200) rate as a Hard encounter.',
} as const;

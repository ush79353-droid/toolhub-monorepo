/**
 * Verified worked example for SEO articles and guides.
 * Outputs are locked to calculation.ts in calculation.test.ts.
 * Do not change these numbers without re-running that test.
 */
export const WORKED_EXAMPLE = {
  title: 'Level 1 barbarian average HP',
  inputs: {
    multiclass: false,
    classId: 'barbarian' as const,
    level: 1,
    multiclassRows: [] as const,
    conMod: 2,
    hillDwarf: false,
    tough: false,
    additionalHp: 0,
    method: 'average' as const,
    manualRolls: [] as const,
  },
  outputs: {
    maxHp: 14,
    level: 1,
    conMod: 2,
    method: 'average' as const,
    firstLevelHp: 14,
    subsequentHp: 0,
    constitutionTotal: 2,
    hillDwarfTotal: 0,
    toughTotal: 0,
    additionalTotal: 0,
    hitDiceSummary: '1d12 Barbarian',
  },
  prose:
    'A level 1 barbarian with CON +2 using the average method has maximum HP of 14 (1d12 Barbarian).',
} as const;

import {
  CLASSES,
  DISCLAIMER,
  MODEL_NOTE,
  classById,
  type CharacterClassId,
  type HitDicePoolEntry,
  type HitDieSides,
  type Hp5eResult,
  type HpBreakdown,
  type HpMethod,
  type MulticlassRow,
} from './types';

export function getClassHitDie(classId: CharacterClassId): HitDieSides {
  return classById(classId).hitDie;
}

export function getMaximumFirstLevelHP(hitDie: HitDieSides): number {
  return hitDie;
}

/** 5e fixed average: ⌈HD/2⌉ + 1 → d6=4, d8=5, d10=6, d12=7. */
export function getAverageHitDie(hitDie: HitDieSides): number {
  return Math.ceil(hitDie / 2) + 1;
}

export function calculateConstitutionContribution(
  conMod: number,
  level: number
): number {
  return conMod * level;
}

export function calculateHillDwarfBonus(
  enabled: boolean,
  level: number
): number {
  return enabled ? level : 0;
}

export function calculateToughFeatBonus(
  enabled: boolean,
  level: number
): number {
  return enabled ? 2 * level : 0;
}

export function calculateAdditionalHPBonus(bonus: number): number {
  return bonus;
}

export interface ClassLevelSlice {
  classId: CharacterClassId;
  levels: number;
}

export function validateClassLevelAllocation(
  rows: ClassLevelSlice[],
  totalLevel: number
): string | null {
  const sum = rows.reduce((a, r) => a + r.levels, 0);
  if (sum !== totalLevel) {
    return `Class levels must total ${totalLevel} (currently ${sum}).`;
  }
  if (rows.length === 0 || rows[0]!.levels < 1) {
    return 'The first listed class must have at least 1 level (starting class).';
  }
  return null;
}

/**
 * Expand multiclass rows into an ordered level list.
 * First class contributes its levels first (starting class), then remaining rows.
 */
export function expandLevelSequence(
  rows: ClassLevelSlice[]
): CharacterClassId[] {
  const seq: CharacterClassId[] = [];
  for (const row of rows) {
    for (let i = 0; i < row.levels; i += 1) {
      seq.push(row.classId);
    }
  }
  return seq;
}

export function calculateHitDicePool(
  rows: ClassLevelSlice[]
): HitDicePoolEntry[] {
  const map = new Map<CharacterClassId, number>();
  for (const row of rows) {
    if (row.levels <= 0) continue;
    map.set(row.classId, (map.get(row.classId) ?? 0) + row.levels);
  }
  return [...map.entries()].map(([id, count]) => {
    const def = classById(id);
    return { className: def.name, hitDie: def.hitDie, count };
  });
}

export function formatHitDicePool(pool: HitDicePoolEntry[]): string {
  if (pool.length === 0) return '—';
  return pool.map((p) => `${p.count}d${p.hitDie} ${p.className}`).join(' · ');
}

function sumSubsequent(
  sequence: CharacterClassId[],
  conMod: number,
  method: HpMethod,
  manualRolls: number[]
): { subsequentHp: number; error?: string } {
  let subsequentHp = 0;
  const later = sequence.slice(1);
  if (method === 'manual') {
    if (manualRolls.length !== later.length) {
      return {
        subsequentHp: 0,
        error: `Enter ${later.length} Hit Die roll(s) for levels 2–${sequence.length}.`,
      };
    }
    for (let i = 0; i < later.length; i += 1) {
      const die = getClassHitDie(later[i]!);
      const roll = manualRolls[i]!;
      if (!Number.isInteger(roll) || roll < 1 || roll > die) {
        return {
          subsequentHp: 0,
          error: `Roll #${i + 1} must be an integer from 1 to ${die}.`,
        };
      }
      subsequentHp += roll + conMod;
    }
  } else {
    for (const classId of later) {
      subsequentHp += getAverageHitDie(getClassHitDie(classId)) + conMod;
    }
  }
  return { subsequentHp };
}

export function calculateMaxHp(params: {
  sequence: CharacterClassId[];
  conMod: number;
  hillDwarf: boolean;
  tough: boolean;
  additionalHp: number;
  method: HpMethod;
  manualRolls: number[];
}): { maxHp: number; breakdown: HpBreakdown; error?: string } {
  const {
    sequence,
    conMod,
    hillDwarf,
    tough,
    additionalHp,
    method,
    manualRolls,
  } = params;
  const level = sequence.length;
  if (level < 1) {
    return {
      maxHp: 0,
      breakdown: {
        firstLevelHp: 0,
        subsequentHp: 0,
        constitutionTotal: 0,
        hillDwarfTotal: 0,
        toughTotal: 0,
        additionalTotal: 0,
      },
      error: 'Character level must be at least 1.',
    };
  }

  const firstDie = getClassHitDie(sequence[0]!);
  const firstLevelHp = getMaximumFirstLevelHP(firstDie) + conMod;
  const sub = sumSubsequent(sequence, conMod, method, manualRolls);
  if (sub.error) {
    return {
      maxHp: 0,
      breakdown: {
        firstLevelHp,
        subsequentHp: 0,
        constitutionTotal: calculateConstitutionContribution(conMod, level),
        hillDwarfTotal: 0,
        toughTotal: 0,
        additionalTotal: additionalHp,
      },
      error: sub.error,
    };
  }

  const hillDwarfTotal = calculateHillDwarfBonus(hillDwarf, level);
  const toughTotal = calculateToughFeatBonus(tough, level);
  const additionalTotal = calculateAdditionalHPBonus(additionalHp);
  const maxHp =
    firstLevelHp +
    sub.subsequentHp +
    hillDwarfTotal +
    toughTotal +
    additionalTotal;

  return {
    maxHp,
    breakdown: {
      firstLevelHp,
      subsequentHp: sub.subsequentHp,
      constitutionTotal: calculateConstitutionContribution(conMod, level),
      hillDwarfTotal,
      toughTotal,
      additionalTotal,
    },
  };
}

export function parseMulticlassRows(
  rows: MulticlassRow[]
): ClassLevelSlice[] {
  return rows
    .map((r) => ({
      classId: r.classId,
      levels: Math.max(0, Math.floor(Number(r.levels) || 0)),
    }))
    .filter((r) => r.levels > 0);
}

export function generateHpResult(params: {
  multiclass: boolean;
  classId: CharacterClassId;
  level: number;
  multiclassRows: MulticlassRow[];
  conMod: number;
  hillDwarf: boolean;
  tough: boolean;
  additionalHp: number;
  method: HpMethod;
  manualRolls: number[];
}): Hp5eResult {
  const {
    multiclass,
    classId,
    level,
    multiclassRows,
    conMod,
    hillDwarf,
    tough,
    additionalHp,
    method,
    manualRolls,
  } = params;

  let slices: ClassLevelSlice[];
  if (multiclass) {
    slices = parseMulticlassRows(multiclassRows);
    const allocError = validateClassLevelAllocation(slices, level);
    if (allocError) throw new Error(allocError);
  } else {
    slices = [{ classId, levels: level }];
  }

  const sequence = expandLevelSequence(slices);
  if (sequence.length !== level) {
    throw new Error('Level sequence mismatch.');
  }

  const computed = calculateMaxHp({
    sequence,
    conMod,
    hillDwarf,
    tough,
    additionalHp,
    method,
    manualRolls,
  });
  if (computed.error) throw new Error(computed.error);

  const pool = calculateHitDicePool(slices);

  return {
    maxHp: computed.maxHp,
    level,
    conMod,
    method,
    breakdown: computed.breakdown,
    hitDicePool: pool,
    hitDiceSummary: formatHitDicePool(pool),
    formulaNote:
      '1st level: Hit Die max + CON. Later levels: average (or roll) + CON. Then +1/level (Hill Dwarf) and +2/level (Tough), plus any permanent adjustment.',
    modelNote: MODEL_NOTE,
    disclaimer: DISCLAIMER,
  };
}

export function formatResultSummary(
  result: Hp5eResult,
  pageUrl: string
): string {
  return [
    'HP Calculator 5e – Dungeons & Dragons',
    `Maximum HP: ${result.maxHp}`,
    `Level: ${result.level}`,
    `CON modifier: ${result.conMod >= 0 ? '+' : ''}${result.conMod}`,
    `Method: ${result.method}`,
    `Hit Dice: ${result.hitDiceSummary}`,
    `Breakdown: first ${result.breakdown.firstLevelHp}, later ${result.breakdown.subsequentHp}, Hill Dwarf ${result.breakdown.hillDwarfTotal}, Tough ${result.breakdown.toughTotal}, other ${result.breakdown.additionalTotal}`,
    MODEL_NOTE,
    DISCLAIMER,
    pageUrl,
  ].join('\n');
}

export { CLASSES };

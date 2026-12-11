/**
 * Dice Roller fixtures.
 * Run: npx tsx src/tools/calculators/dice-roller/calculation.test.ts
 */

import assert from 'node:assert/strict';
import {
  buildRollResult,
  calculateDiceAverage,
  calculateDiceStatistics,
  calculateDiceTotal,
  calculateFaceFrequency,
  createHistoryEntry,
  generateSecureRandomInt,
  prependHistory,
  rollMultipleDice,
  rollSingleDie,
  type RandomU32Source,
} from './calculation';
import { MAX_HISTORY } from './types';
import {
  evaluateCustomRoll,
  evaluateStandardRoll,
  parsePositiveInt,
  validateCustomInput,
  validateStandardInput,
} from './validation';
import { WORKED_EXAMPLE } from './worked-example';

/** Deterministic cycling Uint32 source for tests. */
function seqSource(values: number[]): RandomU32Source {
  let i = 0;
  return () => {
    const v = values[i % values.length]!;
    i += 1;
    return v >>> 0;
  };
}

// Unbiased mapping: for range 6, values 0..5 map to 1..6
{
  const src = seqSource([0, 1, 2, 3, 4, 5]);
  assert.equal(generateSecureRandomInt(1, 6, src), 1);
  assert.equal(generateSecureRandomInt(1, 6, src), 2);
  assert.equal(generateSecureRandomInt(1, 6, src), 3);
  assert.equal(generateSecureRandomInt(1, 6, src), 4);
  assert.equal(generateSecureRandomInt(1, 6, src), 5);
  assert.equal(generateSecureRandomInt(1, 6, src), 6);
}

// Rejection: value >= limit is discarded
{
  const range = 6;
  const limit = Math.floor(0x100000000 / range) * range;
  const src = seqSource([limit, 0]); // reject then accept → 1
  assert.equal(generateSecureRandomInt(1, 6, src), 1);
}

{
  const faces = rollMultipleDice(5, 6, seqSource([0, 1, 2, 3, 4]));
  assert.deepEqual(faces, [1, 2, 3, 4, 5]);
  assert.equal(calculateDiceTotal(faces), 15);
  assert.equal(calculateDiceAverage(faces), 3);
}

{
  const one = rollSingleDie(20, seqSource([19]));
  assert.equal(one, 20);
}

{
  const result = buildRollResult(8, [3, 5]);
  assert.equal(result.total, 8);
  assert.equal(result.average, 4);
  assert.equal(result.minPossible, 2);
  assert.equal(result.maxPossible, 16);
}

{
  const a = createHistoryEntry(buildRollResult(6, [1, 2], 1000), 'standard', 1);
  const b = createHistoryEntry(buildRollResult(6, [6], 2000), 'standard', 2);
  const hist = prependHistory([a], b);
  assert.equal(hist[0]!.rollNumber, 2);
  assert.equal(hist.length, 2);
  const capped = prependHistory(
    Array.from({ length: MAX_HISTORY }, (_, i) =>
      createHistoryEntry(buildRollResult(6, [1], i), 'standard', i + 1),
    ),
    createHistoryEntry(buildRollResult(6, [2], 9999), 'standard', 99),
  );
  assert.equal(capped.length, MAX_HISTORY);
  assert.equal(capped[0]!.total, 2);
}

{
  const freq = calculateFaceFrequency([1, 1, 2, 6], 6);
  assert.equal(freq.find((f) => f.face === 1)!.count, 2);
  assert.equal(freq.find((f) => f.face === 3)!.count, 0);
}

{
  const hist = [
    createHistoryEntry(buildRollResult(6, [6, 6], 1), 'standard', 1),
    createHistoryEntry(buildRollResult(6, [1], 2), 'standard', 2),
  ];
  const stats = calculateDiceStatistics(hist, 6);
  assert.equal(stats.totalRolls, 2);
  assert.equal(stats.totalFaces, 3);
  assert.equal(stats.mostFrequent, 6);
  assert.ok(stats.averageFace > 0);
}

assert.equal(parsePositiveInt('10'), 10);
assert.equal(parsePositiveInt('10.5'), null);
assert.equal(parsePositiveInt('-1'), null);
assert.ok(validateStandardInput({ count: '0' }).count);
assert.ok(validateStandardInput({ count: '101' }).count);
assert.ok(validateCustomInput({ sides: '1', count: '2' }).sides);
assert.ok(validateCustomInput({ sides: '8', count: '0' }).count);

{
  // Live crypto path still returns in-range (smoke)
  const live = evaluateStandardRoll({ count: '3' });
  assert.equal(Object.keys(live.errors).length, 0);
  assert.ok(live.result);
  assert.equal(live.result!.faces.length, 3);
  assert.ok(live.result!.faces.every((f) => f >= 1 && f <= 6));
  assert.equal(live.result!.total, calculateDiceTotal(live.result!.faces));
}

{
  const live = evaluateCustomRoll({ sides: '20', count: '2' });
  assert.ok(live.result);
  assert.ok(live.result!.faces.every((f) => f >= 1 && f <= 20));
  assert.equal(live.result!.maxPossible, 40);
}

{
  const bad = evaluateStandardRoll({ count: '' });
  assert.equal(bad.result, null);
  assert.ok(bad.errors.count);
}

{
  const actual = buildRollResult(
    WORKED_EXAMPLE.inputs.sides,
    [...WORKED_EXAMPLE.inputs.faces],
    WORKED_EXAMPLE.inputs.rolledAt
  );
  assert.equal(actual.sides, WORKED_EXAMPLE.outputs.sides);
  assert.equal(actual.count, WORKED_EXAMPLE.outputs.count);
  assert.deepEqual(actual.faces, [...WORKED_EXAMPLE.outputs.faces]);
  assert.equal(actual.total, WORKED_EXAMPLE.outputs.total);
  assert.ok(Math.abs(actual.average - WORKED_EXAMPLE.outputs.average) < 1e-6);
  assert.equal(actual.minPossible, WORKED_EXAMPLE.outputs.minPossible);
  assert.equal(actual.maxPossible, WORKED_EXAMPLE.outputs.maxPossible);
  assert.equal(actual.rolledAt, WORKED_EXAMPLE.outputs.rolledAt);
}

console.log('dice-roller calculation.test.ts: ok');

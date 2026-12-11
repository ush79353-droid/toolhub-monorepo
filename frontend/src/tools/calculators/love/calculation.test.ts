/**
 * Love Calculator fixtures.
 * Run: npx tsx src/tools/calculators/love/calculation.test.ts
 */

import assert from 'node:assert/strict';
import {
  buildLoveResult,
  calculateLoveScore,
  getLoveResultMessage,
  normalizeName,
} from './calculation';
import { evaluateLove, resetLoveCalculator } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

assert.equal(normalizeName('  Ada   Lovelace  '), 'ada lovelace');
assert.equal(normalizeName(''), '');

{
  const a = calculateLoveScore('Alice', 'Bob');
  const b = calculateLoveScore('Bob', 'Alice');
  assert.equal(a, b);
  assert.ok(a >= 0 && a <= 100);
}

{
  const once = calculateLoveScore('Taylor', 'Jordan');
  const twice = calculateLoveScore('Taylor', 'Jordan');
  assert.equal(once, twice);
}

{
  const r = buildLoveResult('Alex', 'Jordan');
  assert.ok(r);
  assert.equal(r!.score, calculateLoveScore('Alex', 'Jordan'));
  assert.equal(r!.name1, 'Alex');
  assert.equal(r!.name2, 'Jordan');
}

assert.equal(getLoveResultMessage(95).band, 'perfect');
assert.equal(getLoveResultMessage(80).band, 'strong');
assert.equal(getLoveResultMessage(60).band, 'promising');
assert.equal(getLoveResultMessage(30).band, 'unique');
assert.equal(getLoveResultMessage(10).band, 'unexpected');

{
  const empty = evaluateLove({ name1: '', name2: 'Bob' });
  assert.equal(empty.result, null);
  assert.ok(empty.errors.name1);
}

{
  const empty2 = evaluateLove({ name1: '   ', name2: '   ' });
  assert.ok(empty2.errors.name1);
  assert.ok(empty2.errors.name2);
}

{
  const ok = evaluateLove({ name1: 'Sam', name2: 'Riley' });
  assert.ok(ok.result);
  assert.equal(ok.result!.score, calculateLoveScore('Sam', 'Riley'));
}

{
  const same = calculateLoveScore('Ada', 'Ada');
  assert.ok(same >= 0 && same <= 100);
}

assert.deepEqual(resetLoveCalculator(), { name1: '', name2: '' });

// International characters supported via char codes
{
  const s = calculateLoveScore('José', 'Sofía');
  assert.equal(s, calculateLoveScore('Sofía', 'José'));
  assert.ok(s >= 0 && s <= 100);
}

{
  const example = calculateLoveScore(
    WORKED_EXAMPLE.inputs.name1,
    WORKED_EXAMPLE.inputs.name2,
  );
  assert.equal(example, WORKED_EXAMPLE.outputs.score);
}

console.log('love calculation.test.ts: ok');

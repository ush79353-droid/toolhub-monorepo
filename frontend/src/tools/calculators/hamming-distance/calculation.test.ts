/**
 * Hamming Distance Calculator fixtures.
 * Run: npx tsx src/tools/calculators/hamming-distance/calculation.test.ts
 */

import assert from 'node:assert/strict';
import {
  calculateBinaryHammingDistance,
  calculateDecimalHammingDistance,
  calculateHammingDistance,
  convertDecimalToBinary,
  formatResultSummary,
  normalizeBinaryStrings,
  validateBinaryInput,
  validateDecimalInput,
} from './calculation';
import { createBlankInput, createDefaultInput } from './types';
import {
  applyHammingEdit,
  clearHammingCalculator,
  evaluateHammingDistance,
  resetHammingCalculator,
} from './validation';
import { WORKED_EXAMPLE } from './worked-example';

// TEST 1 — empty
{
  const empty = evaluateHammingDistance(createBlankInput('binary'));
  assert.equal(empty.result, null);
  assert.equal(empty.incomplete, true);
}

// TEST 2 — binary 1011101 vs 1001001 → 2
{
  const calc = calculateBinaryHammingDistance('1011101', '1001001');
  assert.ok(calc);
  assert.equal(calc!.distance, 2);
  assert.deepEqual(calc!.positions, [3, 5]);
  const evaled = evaluateHammingDistance({
    inputSystem: 'binary',
    message1: '1011101',
    message2: '1001001',
  });
  assert.ok(evaled.result);
  assert.equal(evaled.result!.distance, 2);
}

// TEST 3 — identical
{
  const calc = calculateBinaryHammingDistance('101010', '101010');
  assert.ok(calc);
  assert.equal(calc!.distance, 0);
}

// TEST 4 — completely different
{
  const calc = calculateBinaryHammingDistance('0000', '1111');
  assert.ok(calc);
  assert.equal(calc!.distance, 4);
}

// TEST 5 — different lengths
{
  assert.equal(calculateBinaryHammingDistance('10110', '100'), null);
  const evaled = evaluateHammingDistance({
    inputSystem: 'binary',
    message1: '10110',
    message2: '100',
  });
  assert.equal(evaled.result, null);
  assert.ok(evaled.errors.form);
}

// TEST 6 — invalid binary
{
  const v = validateBinaryInput('10201');
  assert.equal(v.ok, false);
  const evaled = evaluateHammingDistance({
    inputSystem: 'binary',
    message1: '10201',
    message2: '10101',
  });
  assert.equal(evaled.result, null);
  assert.ok(evaled.errors.message1);
}

// TEST 7 — decimal 25 vs 30 → 3
{
  const calc = calculateDecimalHammingDistance(25n, 30n);
  assert.ok(calc);
  assert.equal(calc!.distance, 3);
  assert.equal(calc!.binaryA, '11001');
  assert.equal(calc!.binaryB, '11110');
  assert.equal(calc!.comparedBits, 5);
  const evaled = evaluateHammingDistance({
    inputSystem: 'decimal',
    message1: '25',
    message2: '30',
  });
  assert.ok(evaled.result);
  assert.equal(evaled.result!.distance, 3);
}

// TEST 8 — identical decimals
{
  const calc = calculateDecimalHammingDistance(25n, 25n);
  assert.ok(calc);
  assert.equal(calc!.distance, 0);
}

// TEST 9 — dynamic / FAQ 101 vs 111 → 1
{
  const r = calculateHammingDistance({
    inputSystem: 'binary',
    message1: '101',
    message2: '111',
  });
  assert.ok(r);
  assert.equal(r!.distance, 1);
}

// TEST 10 — input system switch clears messages
{
  const next = applyHammingEdit(
    { inputSystem: 'binary', message1: '101', message2: '111' },
    { inputSystem: 'decimal' },
  );
  assert.equal(next.inputSystem, 'decimal');
  assert.equal(next.message1, '');
  assert.equal(next.message2, '');
}

// TEST 11 — reset / clear
{
  assert.deepEqual(resetHammingCalculator(), createDefaultInput());
  assert.deepEqual(clearHammingCalculator('binary'), createBlankInput('binary'));
}

// TEST 12 — share
{
  const r = calculateHammingDistance({
    inputSystem: 'binary',
    message1: '1011101',
    message2: '1001001',
  });
  assert.ok(r);
  const summary = formatResultSummary(
    r!,
    'https://example.com/tools/hamming-distance-calculator',
  );
  assert.ok(summary.includes('2'));
  assert.ok(summary.includes('https://example.com'));
}

// Edge cases
{
  assert.equal(convertDecimalToBinary(0n), '0');
  assert.equal(convertDecimalToBinary(1n), '1');
  const padded = normalizeBinaryStrings('1', '10');
  assert.equal(padded.a, '01');
  assert.equal(padded.b, '10');
  assert.equal(padded.width, 2);

  const maxBits = '1'.repeat(16);
  assert.equal(validateBinaryInput(maxBits).ok, true);
  assert.equal(validateBinaryInput(maxBits + '0').ok, false);

  assert.equal(validateDecimalInput('-1').ok, false);
  assert.equal(validateDecimalInput('1.5').ok, false);
  assert.equal(validateDecimalInput('0').ok, true);

  // leading zeros allowed in binary mode (equal length)
  const lead = calculateBinaryHammingDistance('01', '00');
  assert.ok(lead);
  assert.equal(lead!.distance, 1);

  // Example 2 from guide: 11101101 vs 10101001
  const ex2 = calculateBinaryHammingDistance('11101101', '10101001');
  assert.ok(ex2);
  // positions: 2, 5, 6 differ? 1=1,1≠0,1=1,0=0,1≠1 wait
  // 1 1 1 0 1 1 0 1
  // 1 0 1 0 1 0 0 1
  // differ at 2, 6 → distance 2? Let me recount
  // pos1:1=1, 2:1≠0, 3:1=1, 4:0=0, 5:1=1, 6:1≠0, 7:0=0, 8:1=1 → distance 2
  assert.equal(ex2!.distance, 2);
}

{
  const example = calculateBinaryHammingDistance(
    WORKED_EXAMPLE.inputs.message1,
    WORKED_EXAMPLE.inputs.message2,
  );
  assert.ok(example);
  assert.equal(example.distance, WORKED_EXAMPLE.outputs.distance);
  assert.deepEqual(
    example.positions,
    [...WORKED_EXAMPLE.outputs.positions],
  );
}

console.log('hamming-distance calculation.test.ts: all tests passed');

import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  buildAverageResult,
  calculateAverage,
  calculateSum,
  parseNumberInput,
} from './calculation';
import { evaluateAverage } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

describe('parseNumberInput', () => {
  it('parses commas, spaces, and newlines', () => {
    const p = parseNumberInput('10, 20\n30 40');
    assert.ok(!('error' in p));
    if ('error' in p) return;
    assert.deepEqual(p.values, [10, 20, 30, 40]);
  });

  it('rejects invalid tokens', () => {
    const p = parseNumberInput('10, abc, 20');
    assert.ok('error' in p);
  });

  it('skips empty separators without inventing zeros', () => {
    const p = parseNumberInput('10,,20');
    assert.ok(!('error' in p));
    if ('error' in p) return;
    assert.deepEqual(p.values, [10, 20]);
  });
});

describe('average — prompt tests', () => {
  it('Test 1 — 10,20,30 → 20', () => {
    const r = buildAverageResult('10, 20, 30');
    assert.ok(!('error' in r));
    if ('error' in r) return;
    assert.equal(r.sum, 60);
    assert.equal(r.count, 3);
    assert.equal(r.average, 20);
  });

  it('Test 2 — five numbers → 21', () => {
    const r = buildAverageResult('12, 18, 20, 25, 30');
    assert.ok(!('error' in r));
    if ('error' in r) return;
    assert.equal(r.sum, 105);
    assert.equal(r.count, 5);
    assert.equal(r.average, 21);
  });

  it('Test 3 — decimals → 2.5', () => {
    const r = buildAverageResult('1.5, 2.5, 3.5');
    assert.ok(!('error' in r));
    if ('error' in r) return;
    assert.equal(r.sum, 7.5);
    assert.equal(r.average, 2.5);
  });

  it('Test 4 — negatives → 0', () => {
    const r = buildAverageResult('-5, 0, 5');
    assert.ok(!('error' in r));
    if ('error' in r) return;
    assert.equal(r.sum, 0);
    assert.equal(r.average, 0);
  });

  it('Test 5 — repeated → 15', () => {
    const r = buildAverageResult('10, 10, 20, 20');
    assert.ok(!('error' in r));
    if ('error' in r) return;
    assert.equal(r.average, 15);
  });

  it('Test 6 — single number', () => {
    const r = buildAverageResult('25');
    assert.ok(!('error' in r));
    if ('error' in r) return;
    assert.equal(r.average, 25);
    assert.equal(r.count, 1);
  });

  it('Test 7 — zeros', () => {
    const r = buildAverageResult('0, 0, 0');
    assert.ok(!('error' in r));
    if ('error' in r) return;
    assert.equal(r.average, 0);
  });

  it('Test 8 — mixed separators → 25', () => {
    const r = buildAverageResult('10, 20\n30 40');
    assert.ok(!('error' in r));
    if ('error' in r) return;
    assert.equal(r.sum, 100);
    assert.equal(r.average, 25);
  });
});

describe('validation', () => {
  it('incomplete when empty', () => {
    const e = evaluateAverage({ numbers: '' });
    assert.equal(e.incomplete, true);
    assert.equal(e.result, null);
  });

  it('sum helper', () => {
    assert.equal(calculateSum([1, 2, 3]), 6);
    assert.equal(calculateAverage(60, 3), 20);
  });
});

{
  const example = buildAverageResult(WORKED_EXAMPLE.inputs.numbers);
  assert.ok(!('error' in example));
  if ('error' in example) throw new Error(example.error);
  assert.equal(example.sum, WORKED_EXAMPLE.outputs.sum);
  assert.equal(example.count, WORKED_EXAMPLE.outputs.count);
  assert.equal(example.average, WORKED_EXAMPLE.outputs.average);
  assert.equal(example.formattedAverage, WORKED_EXAMPLE.outputs.formattedAverage);
  assert.equal(example.formattedSum, WORKED_EXAMPLE.outputs.formattedSum);
}

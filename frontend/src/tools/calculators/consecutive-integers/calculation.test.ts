import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  buildCountRangeResult,
  buildFromSumResult,
  buildGenerateResult,
  generateSequence,
  isEven,
  isOdd,
  parseInteger,
  sequenceSum,
  startFromSumInteger,
  startFromSumStepTwo,
} from './calculation';
import { evaluateCi } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

describe('helpers', () => {
  it('parse / parity', () => {
    assert.equal(parseInteger('5'), 5);
    assert.equal(parseInteger('5.1'), null);
    assert.equal(isEven(2), true);
    assert.equal(isOdd(1), true);
  });
});

describe('prompt table', () => {
  it('1: five from 5', () => {
    const r = buildGenerateResult('consecutive', 'integer', 5, 5);
    assert.deepEqual([...r.sequence], [5, 6, 7, 8, 9]);
  });

  it('2: four from 10', () => {
    const r = buildGenerateResult('consecutive', 'integer', 10, 4);
    assert.deepEqual([...r.sequence], [10, 11, 12, 13]);
  });

  it('3: five even from 2', () => {
    const r = buildGenerateResult('even', 'even', 2, 5);
    assert.deepEqual([...r.sequence], [2, 4, 6, 8, 10]);
  });

  it('4: five odd from 1', () => {
    const r = buildGenerateResult('odd', 'odd', 1, 5);
    assert.deepEqual([...r.sequence], [1, 3, 5, 7, 9]);
  });

  it('5: sum 35 → five integers', () => {
    assert.equal(startFromSumInteger(35, 5), 5);
    const r = buildFromSumResult('fromSum', 'integer', 35, 5);
    assert.ok(!('noSolution' in r));
    if (!('noSolution' in r)) {
      assert.deepEqual([...r.sequence], [5, 6, 7, 8, 9]);
    }
  });

  it('6: sum 20 → four even', () => {
    assert.equal(startFromSumStepTwo(20, 4), 2);
    const r = buildFromSumResult('fromSum', 'even', 20, 4);
    assert.ok(!('noSolution' in r));
    if (!('noSolution' in r)) {
      assert.deepEqual([...r.sequence], [2, 4, 6, 8]);
    }
  });

  it('7: sum 16 → four odd', () => {
    const r = buildFromSumResult('fromSum', 'odd', 16, 4);
    assert.ok(!('noSolution' in r));
    if (!('noSolution' in r)) {
      assert.deepEqual([...r.sequence], [1, 3, 5, 7]);
    }
  });

  it('8: count 4 through 12', () => {
    const r = buildCountRangeResult('countRange', 4, 12);
    assert.equal(r.count, 9);
  });

  it('9: five from -4', () => {
    const r = buildGenerateResult('consecutive', 'integer', -4, 5);
    assert.deepEqual([...r.sequence], [-4, -3, -2, -1, 0]);
  });

  it('10: five from 1 sum 15', () => {
    const seq = generateSequence(1, 5, 1);
    assert.equal(sequenceSum(seq), 15);
  });
});

describe('validation', () => {
  it('rejects odd start in even mode', () => {
    const e = evaluateCi({
      mode: 'even',
      fromSumKind: 'integer',
      start: '3',
      count: '4',
      sum: '',
      end: '',
    });
    assert.ok(e.errors.start);
  });

  it('no solution from sum', () => {
    const e = evaluateCi({
      mode: 'fromSum',
      fromSumKind: 'integer',
      start: '',
      count: '3',
      sum: '1',
      end: '',
    });
    assert.equal(e.result?.noSolution, true);
  });
});

{
  const r = buildGenerateResult(
    WORKED_EXAMPLE.inputs.mode,
    WORKED_EXAMPLE.inputs.kind,
    WORKED_EXAMPLE.inputs.start,
    WORKED_EXAMPLE.inputs.count,
  );
  assert.equal(r.mode, WORKED_EXAMPLE.outputs.mode);
  assert.equal(r.kind, WORKED_EXAMPLE.outputs.kind);
  assert.equal(r.start, WORKED_EXAMPLE.outputs.start);
  assert.equal(r.end, WORKED_EXAMPLE.outputs.end);
  assert.equal(r.count, WORKED_EXAMPLE.outputs.count);
  assert.equal(r.commonDifference, WORKED_EXAMPLE.outputs.commonDifference);
  assert.deepEqual([...r.sequence], [...WORKED_EXAMPLE.outputs.sequence]);
  assert.equal(r.sum, WORKED_EXAMPLE.outputs.sum);
  assert.equal(r.average, WORKED_EXAMPLE.outputs.average);
  assert.equal(r.formattedSequence, WORKED_EXAMPLE.outputs.formattedSequence);
  assert.equal(r.primaryResult, WORKED_EXAMPLE.outputs.primaryResult);
  assert.equal(r.explanation, WORKED_EXAMPLE.outputs.explanation);
}

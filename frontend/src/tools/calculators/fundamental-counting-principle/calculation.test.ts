import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  buildFcpResult,
  calculateCountingPrinciple,
  formatBigIntGrouped,
  parsePositiveInt,
} from './calculation';
import {
  createBlankInput,
  createDefaultInput,
  makeStage,
} from './types';
import {
  addStage,
  evaluateFcp,
  removeStage,
} from './validation';
import { WORKED_EXAMPLE } from './worked-example';

describe('parsePositiveInt', () => {
  it('accepts positives', () => {
    const p = parsePositiveInt('4');
    assert.equal(p.ok, true);
    if (p.ok) assert.equal(p.value, 4);
  });
  it('rejects empty/zero/negative/decimal', () => {
    assert.equal(parsePositiveInt('').ok, false);
    assert.equal(parsePositiveInt('0').ok, false);
    assert.equal(parsePositiveInt('-3').ok, false);
    assert.equal(parsePositiveInt('2.5').ok, false);
    assert.equal(parsePositiveInt('abc').ok, false);
  });
});

describe('calculateCountingPrinciple', () => {
  const cases: [number[], string][] = [
    [[4, 3, 2], '24'],
    [[3, 4, 2], '24'],
    [[5, 5], '25'],
    [[2, 3, 4, 5], '120'],
    [[10, 10, 10], '1000'],
    [[1, 5, 3], '15'],
    [[1], '1'],
    [[2, 2, 2, 2, 2], '32'],
    [[6, 4, 3], '72'],
    [[7, 8, 9], '504'],
  ];

  for (const [vals, expected] of cases) {
    it(`${vals.join('×')} = ${expected}`, () => {
      assert.equal(calculateCountingPrinciple(vals).toString(), expected);
      assert.equal(buildFcpResult(vals).product, expected);
    });
  }

  it('formats with grouping', () => {
    assert.equal(formatBigIntGrouped(1000n), '1,000');
  });
});

describe('evaluate / stages', () => {
  it('default 4×3×2×1 = 24', () => {
    const e = evaluateFcp(createDefaultInput());
    assert.equal(e.incomplete, false);
    assert.equal(e.result!.product, '24');
  });

  it('incomplete when empty stage', () => {
    const e = evaluateFcp(createBlankInput());
    assert.equal(e.incomplete, true);
  });

  it('rejects zero', () => {
    const e = evaluateFcp({
      stages: [makeStage('4'), makeStage('0')],
    });
    assert.ok(e.errors.stages);
    assert.equal(e.result, null);
  });

  it('add and remove stages', () => {
    let input = createDefaultInput();
    const before = input.stages.length;
    input = addStage(input);
    assert.equal(input.stages.length, before + 1);
    const id = input.stages[0]!.id;
    input = removeStage(input, id);
    assert.equal(input.stages.length, before);
  });

  it('cannot remove last stage', () => {
    let input = { stages: [makeStage('5')] };
    input = removeStage(input, input.stages[0]!.id);
    assert.equal(input.stages.length, 1);
  });
});

describe('worked example', () => {
  it('matches engine', () => {
    const r = buildFcpResult([...WORKED_EXAMPLE.inputs.values]);
    assert.equal(r.product, WORKED_EXAMPLE.outputs.product);
    assert.equal(r.productGrouped, WORKED_EXAMPLE.outputs.productGrouped);
    assert.equal(r.formula, WORKED_EXAMPLE.outputs.formula);
    assert.equal(r.stageCount, WORKED_EXAMPLE.outputs.stageCount);
    assert.equal(r.primaryResult, WORKED_EXAMPLE.outputs.primaryResult);
    assert.equal(r.explanation, WORKED_EXAMPLE.outputs.explanation);
  });
});

import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  calculateEpds,
  EPDS_PROBABLE_THRESHOLD,
  EPDS_QUESTIONS,
  item10SelfHarmConcern,
  pointsForSelection,
  riskBandForTotal,
  sumEpdsScore,
} from './calculation';
import { validateEpdsInput } from './validation';
import { createDefaultInput, type EpdsInput } from './types';
import { WORKED_EXAMPLE } from './worked-example';

function allZeros(): EpdsInput {
  return {
    item1: 0,
    item2: 0,
    item3: 3,
    item4: 0,
    item5: 3,
    item6: 3,
    item7: 3,
    item8: 3,
    item9: 3,
    item10: 3,
  };
}

function allMaxDistress(): EpdsInput {
  return {
    item1: 3,
    item2: 3,
    item3: 0,
    item4: 3,
    item5: 0,
    item6: 0,
    item7: 0,
    item8: 0,
    item9: 0,
    item10: 0,
  };
}

describe('EPDS item scoring (Cox 1987)', () => {
  it('has 10 items with four options each', () => {
    assert.equal(EPDS_QUESTIONS.length, 10);
    for (const q of EPDS_QUESTIONS) {
      assert.equal(q.options.length, 4);
    }
  });

  it('items 1, 2, 4: top option = 0 points, bottom = 3', () => {
    assert.equal(pointsForSelection('item1', 0), 0);
    assert.equal(pointsForSelection('item1', 3), 3);
    assert.equal(pointsForSelection('item2', 0), 0);
    assert.equal(pointsForSelection('item4', 0), 0);
    assert.equal(pointsForSelection('item4', 3), 3);
  });

  it('items 3, 5–10: top option = 3 points, bottom = 0', () => {
    assert.equal(pointsForSelection('item3', 0), 3);
    assert.equal(pointsForSelection('item3', 3), 0);
    assert.equal(pointsForSelection('item5', 0), 3);
    assert.equal(pointsForSelection('item10', 0), 3);
    assert.equal(pointsForSelection('item10', 3), 0);
  });

  it('minimum distress selection → total 0', () => {
    assert.equal(sumEpdsScore(allZeros()), 0);
  });

  it('maximum distress selection → total 30', () => {
    assert.equal(sumEpdsScore(allMaxDistress()), 30);
  });
});

describe('EPDS totals and bands', () => {
  it('probable threshold is ≥13', () => {
    assert.equal(EPDS_PROBABLE_THRESHOLD, 13);
    assert.equal(riskBandForTotal(12), 'possible');
    assert.equal(riskBandForTotal(13), 'likely');
    assert.equal(riskBandForTotal(9), 'unlikely');
    assert.equal(riskBandForTotal(10), 'possible');
  });

  it('complete minimum → unlikely band, no self-harm flag', () => {
    const result = calculateEpds(allZeros());
    assert.ok(result);
    assert.equal(result!.total, 0);
    assert.equal(result!.riskBand, 'unlikely');
    assert.equal(result!.selfHarmConcern, false);
  });

  it('complete maximum → likely band and self-harm flag', () => {
    const result = calculateEpds(allMaxDistress());
    assert.ok(result);
    assert.equal(result!.total, 30);
    assert.equal(result!.riskBand, 'likely');
    assert.equal(result!.selfHarmConcern, true);
  });

  it('item 10 “Never” (index 3) does not flag self-harm', () => {
    const input = { ...allMaxDistress(), item10: 3 as const };
    assert.equal(item10SelfHarmConcern(input), false);
    const result = calculateEpds(input);
    assert.ok(result);
    assert.equal(result!.selfHarmConcern, false);
  });

  it('item 10 “Hardly ever” flags self-harm even if total is low', () => {
    const input = { ...allZeros(), item10: 2 as const };
    assert.equal(item10SelfHarmConcern(input), true);
    const result = calculateEpds(input);
    assert.ok(result);
    assert.equal(result!.selfHarmConcern, true);
    assert.ok(result!.selfHarmNote);
  });
});

describe('EPDS validation', () => {
  it('requires all 10 items; default is empty', () => {
    const empty = validateEpdsInput(createDefaultInput());
    assert.equal(empty.result, null);
    assert.equal(empty.answeredCount, 0);
    assert.equal(empty.errors.form, undefined);

    const partial = validateEpdsInput({ ...allZeros(), item10: null });
    assert.equal(partial.result, null);
    assert.ok(partial.errors.form);
    assert.equal(partial.answeredCount, 9);
  });
});

// Worked example lock (SEO) — top-level so plain `npx tsx` verifies it
{
  const r = calculateEpds({ ...WORKED_EXAMPLE.inputs })!;
  assert.equal(r.total, WORKED_EXAMPLE.outputs.total);
  assert.equal(r.formattedTotal, WORKED_EXAMPLE.outputs.formattedTotal);
  assert.equal(r.riskBand, WORKED_EXAMPLE.outputs.riskBand);
  assert.equal(r.selfHarmConcern, WORKED_EXAMPLE.outputs.selfHarmConcern);
}

console.log('epds calculation.test.ts: ok');

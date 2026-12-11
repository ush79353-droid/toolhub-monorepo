import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { calculateHowBigWillMyCatGet } from './calculation';
import { WORKED_EXAMPLE } from './worked-example';

describe('how-big-will-my-cat-get', () => {
  it('final = (weight/age)*32', () => {
    const r = calculateHowBigWillMyCatGet({ ageWeeks: 12, weightKg: 1.5 });
    assert.equal(r.finalSizeKg, 4);
  });

  it('rejects non-positive age', () => {
    assert.throws(() =>
      calculateHowBigWillMyCatGet({ ageWeeks: 0, weightKg: 1 }),
    );
  });
});

{
  const r = calculateHowBigWillMyCatGet(WORKED_EXAMPLE.inputs);
  assert.equal(r.ageWeeks, WORKED_EXAMPLE.outputs.ageWeeks);
  assert.equal(r.weightKg, WORKED_EXAMPLE.outputs.weightKg);
  assert.equal(r.finalSizeKg, WORKED_EXAMPLE.outputs.finalSizeKg);
  assert.equal(r.interpretation, WORKED_EXAMPLE.outputs.interpretation);
}

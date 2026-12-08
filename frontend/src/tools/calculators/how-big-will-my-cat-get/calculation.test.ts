import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { calculateHowBigWillMyCatGet } from './calculation';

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

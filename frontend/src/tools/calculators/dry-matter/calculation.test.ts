import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { convertProductToDryMatter } from './calculation';

describe('dry-matter', () => {
  it('10% protein / 75% moisture → 40% DM protein', () => {
    const r = convertProductToDryMatter({
      proteinPct: 10,
      fatPct: 5,
      fiberPct: 1,
      moisturePct: 75,
    });
    assert.equal(r.dryMatterPct, 25);
    assert.equal(r.proteinDmPct, 40);
    assert.equal(r.othersAsFedPct, 9);
  });

  it('rejects moisture >= 100', () => {
    assert.throws(() =>
      convertProductToDryMatter({
        proteinPct: 1,
        fatPct: 1,
        fiberPct: 1,
        moisturePct: 100,
      }),
    );
  });

  it('rejects nutrient sum over 100', () => {
    assert.throws(() =>
      convertProductToDryMatter({
        proteinPct: 40,
        fatPct: 40,
        fiberPct: 30,
        moisturePct: 10,
      }),
    );
  });
});

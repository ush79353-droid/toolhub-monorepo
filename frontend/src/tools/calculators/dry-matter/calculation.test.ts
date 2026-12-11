import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { convertProductToDryMatter } from './calculation';
import { WORKED_EXAMPLE } from './worked-example';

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

{
  const r = convertProductToDryMatter(WORKED_EXAMPLE.inputs);
  assert.equal(r.proteinDmPct, WORKED_EXAMPLE.outputs.proteinDmPct);
  assert.equal(r.fatDmPct, WORKED_EXAMPLE.outputs.fatDmPct);
  assert.equal(r.fiberDmPct, WORKED_EXAMPLE.outputs.fiberDmPct);
  assert.equal(r.othersDmPct, WORKED_EXAMPLE.outputs.othersDmPct);
  assert.equal(r.othersAsFedPct, WORKED_EXAMPLE.outputs.othersAsFedPct);
  assert.equal(r.dryMatterPct, WORKED_EXAMPLE.outputs.dryMatterPct);
  assert.equal(r.finalTotalDmPct, WORKED_EXAMPLE.outputs.finalTotalDmPct);
}

console.log('dry-matter calculation.test.ts: ok');

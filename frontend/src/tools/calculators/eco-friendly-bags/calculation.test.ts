import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { calculateEcoFriendlyBags } from './calculation';
import { createDefaultInput } from './types';
import { WORKED_EXAMPLE } from './worked-example';

describe('calculateEcoFriendlyBags', () => {
  it('1× plastic → paper 3, reusable 4, cotton 131', () => {
    const r = calculateEcoFriendlyBags(createDefaultInput());
    const byId = Object.fromEntries(
      r.equivalences.map((e) => [e.id, e.usesForEquivalentFootprint]),
    );
    assert.equal(byId.paper, 3);
    assert.equal(byId.reusable, 4);
    assert.equal(byId.cotton, 131);
    assert.equal(r.bagsPerYear, 260.9);
  });

  it('cotton used 131× ↔ 1 plastic use equivalent', () => {
    const r = calculateEcoFriendlyBags({
      bagTypeId: 'cotton',
      reuseTimes: '131',
      thrownPerWeek: '1',
    });
    const plastic = r.equivalences.find((e) => e.id === 'plastic');
    assert.equal(plastic?.usesForEquivalentFootprint, 1);
  });
});

{
  const r = calculateEcoFriendlyBags({
    bagTypeId: WORKED_EXAMPLE.inputs.bagTypeId,
    reuseTimes: WORKED_EXAMPLE.inputs.reuseTimes,
    thrownPerWeek: WORKED_EXAMPLE.inputs.thrownPerWeek,
  });
  assert.equal(r.bagName, WORKED_EXAMPLE.outputs.bagName);
  assert.equal(r.reuseTimes, WORKED_EXAMPLE.outputs.reuseTimes);
  assert.equal(r.equivalences.length, WORKED_EXAMPLE.outputs.equivalences.length);
  for (let i = 0; i < WORKED_EXAMPLE.outputs.equivalences.length; i++) {
    const actual = r.equivalences[i]!;
    const expected = WORKED_EXAMPLE.outputs.equivalences[i]!;
    assert.equal(actual.id, expected.id);
    assert.equal(actual.name, expected.name);
    assert.ok(
      Math.abs(actual.usesForEquivalentFootprint - expected.usesForEquivalentFootprint) < 1e-6,
    );
  }
  assert.ok(Math.abs(r.bagsPerYear - WORKED_EXAMPLE.outputs.bagsPerYear) < 1e-6);
}

console.log('eco-friendly-bags calculation.test.ts: ok');

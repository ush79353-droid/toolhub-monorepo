import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { calculateEcoFriendlyBags } from './calculation';
import { createDefaultInput } from './types';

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

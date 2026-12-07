import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { calculateDogOnionToxicity } from './calculation';

describe('dog-onion-toxicity', () => {
  it('10 kg → toxic 25 g, serious 50 g', () => {
    const r = calculateDogOnionToxicity({
      weightKg: 10,
      consumedGrams: 20,
    });
    assert.equal(r.toxicDoseGrams, 25);
    assert.equal(r.seriousToxicityGrams, 50);
    assert.equal(r.risk, 'below_toxic');
  });

  it('consumed above toxic threshold flags risk (equal still below per Omni)', () => {
    const at = calculateDogOnionToxicity({
      weightKg: 10,
      consumedGrams: 25,
    });
    assert.equal(at.risk, 'below_toxic');
    const over = calculateDogOnionToxicity({
      weightKg: 10,
      consumedGrams: 25.01,
    });
    assert.equal(over.risk, 'at_or_above_toxic');
  });

  it('rejects non-positive weight', () => {
    assert.throws(() =>
      calculateDogOnionToxicity({ weightKg: 0, consumedGrams: 1 }),
    );
  });
});

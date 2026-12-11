import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  calculateMeld,
  capSodium,
  computeMeldNa,
  computeOriginalMeld,
  mortalityForScore,
} from './calculation';
import { validateMeldInput } from './validation';
import { createDefaultInput } from './types';
import { WORKED_EXAMPLE } from './worked-example';

describe('MELD math', () => {
  it('floors labs at 1 and caps creatinine at 4', () => {
    const low = computeOriginalMeld(0.5, 0.5, 0.5);
    const floored = computeOriginalMeld(1, 1, 1);
    assert.equal(low, floored);
    assert.equal(computeOriginalMeld(1, 10, 1), computeOriginalMeld(1, 4, 1));
  });

  it('caps sodium to 125–137 for MELD-Na', () => {
    assert.equal(capSodium(120), 125);
    assert.equal(capSodium(140), 137);
    const base = computeOriginalMeld(1, 1, 1);
    assert.equal(computeMeldNa(base, 120), computeMeldNa(base, 125));
  });

  it('maps mortality bands', () => {
    assert.equal(mortalityForScore(9), 1.9);
    assert.equal(mortalityForScore(10), 6.0);
    assert.equal(mortalityForScore(20), 19.6);
    assert.equal(mortalityForScore(30), 52.6);
    assert.equal(mortalityForScore(40), 71.3);
  });
});

describe('MELD validation', () => {
  it('blank → empty', () => {
    assert.equal(validateMeldInput(createDefaultInput()).result, null);
  });

  it('rejects nonpositive INR', () => {
    const v = validateMeldInput({
      bilirubinMgDl: '1',
      creatinineMgDl: '1',
      inr: '0',
      sodiumMmolL: '137',
    });
    assert.ok(v.errors.inr);
  });
});

{
  const example = calculateMeld(WORKED_EXAMPLE.inputs);
  assert.ok(example);
  assert.equal(example.originalScore, WORKED_EXAMPLE.outputs.originalScore);
  assert.ok(
    Math.abs(
      example.originalMortalityPct -
        WORKED_EXAMPLE.outputs.originalMortalityPct,
    ) < 1e-6,
  );
  assert.equal(example.meldNaScore, WORKED_EXAMPLE.outputs.meldNaScore);
  assert.ok(
    Math.abs(
      example.meldNaMortalityPct - WORKED_EXAMPLE.outputs.meldNaMortalityPct,
    ) < 1e-6,
  );
}

import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { calculatePunnettSquare } from './calculation';
import { WORKED_EXAMPLE } from './worked-example';

describe('punnett square', () => {
  it('AA × AA → 100% AA', () => {
    const r = calculatePunnettSquare({ mother: 'AA', father: 'AA' });
    assert.equal(r.chanceAA, 100);
    assert.equal(r.chanceAa, 0);
    assert.equal(r.chanceaa, 0);
  });

  it('Aa × Aa → 25 / 50 / 25', () => {
    const r = calculatePunnettSquare({ mother: 'Aa', father: 'Aa' });
    assert.equal(r.chanceAA, 25);
    assert.equal(r.chanceAa, 50);
    assert.equal(r.chanceaa, 25);
  });

  it('AA × aa → 100% Aa', () => {
    const r = calculatePunnettSquare({ mother: 'AA', father: 'aa' });
    assert.equal(r.chanceAA, 0);
    assert.equal(r.chanceAa, 100);
    assert.equal(r.chanceaa, 0);
  });

  it('worked example matches engine', () => {
    const example = calculatePunnettSquare(WORKED_EXAMPLE.inputs);
    assert.equal(example.chanceAA, WORKED_EXAMPLE.outputs.chanceAA);
    assert.equal(example.chanceAa, WORKED_EXAMPLE.outputs.chanceAa);
    assert.equal(example.chanceaa, WORKED_EXAMPLE.outputs.chanceaa);
  });
});

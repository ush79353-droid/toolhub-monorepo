import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { calculateMutationRate } from './calculation';
import { WORKED_EXAMPLE } from './worked-example';

describe('mutation rate', () => {
  it('phenotypic: 2/(2×1000)=0.001', () => {
    const r = calculateMutationRate({
      method: 'phenotypic',
      mutantOffsprings: 2,
      totalOffsprings: 1000,
      mutants: 0,
      generations: 0,
      sequenceSize: 0,
      zeroMutants: 0,
      totalCells: 0,
    });
    assert.equal(r.mutationRate, 0.001);
  });

  it('genomic: 5/(10×1000)=5e-4', () => {
    const r = calculateMutationRate({
      method: 'genomic',
      mutantOffsprings: 0,
      totalOffsprings: 0,
      mutants: 5,
      generations: 10,
      sequenceSize: 1000,
      zeroMutants: 0,
      totalCells: 0,
    });
    assert.equal(r.mutationRate, 0.0005);
  });

  it('fluctuation: -ln(0.5)/1e6', () => {
    const r = calculateMutationRate({
      method: 'fluctuation',
      mutantOffsprings: 0,
      totalOffsprings: 0,
      mutants: 0,
      generations: 0,
      sequenceSize: 0,
      zeroMutants: 0.5,
      totalCells: 1e6,
    });
    const expected = Math.round((-Math.log(0.5) / 1e6) * 1e12) / 1e12;
    assert.equal(r.mutationRate, expected);
  });
});

{
  const example = calculateMutationRate(WORKED_EXAMPLE.inputs);
  assert.equal(example.method, WORKED_EXAMPLE.outputs.method);
  assert.ok(
    Math.abs(example.mutationRate - WORKED_EXAMPLE.outputs.mutationRate) < 1e-6,
  );
  assert.equal(example.interpretation, WORKED_EXAMPLE.outputs.interpretation);
}

console.log('mutation-rate calculation.test.ts: ok');

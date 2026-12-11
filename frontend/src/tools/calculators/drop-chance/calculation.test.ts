import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  calculateAtLeastOneDrop,
  calculateExpectedDrops,
  calculateNoDropProbability,
  calculateRequiredRuns,
  convertOneInNToProbability,
  convertPercentageToProbability,
  generateDropChanceResult,
} from './calculation';
import { evaluateDropChance } from './validation';
import { createEmptyInput } from './types';
import { WORKED_EXAMPLE } from './worked-example';

function approx(actual: number, expected: number, tol = 5e-5) {
  assert.ok(
    Math.abs(actual - expected) < tol,
    `expected ${expected}, got ${actual}`
  );
}

describe('benchmarks', () => {
  it('1% / 100 ≈ 63.40%', () => {
    const p = convertPercentageToProbability(1);
    approx(calculateAtLeastOneDrop(p, 100), 0.633968, 1e-5);
    approx(calculateNoDropProbability(p, 100), 1 - 0.633968, 1e-5);
    assert.equal(calculateExpectedDrops(p, 100), 1);
  });

  it('1% / 50 ≈ 39.50%', () => {
    approx(calculateAtLeastOneDrop(0.01, 50), 0.394993, 5e-4);
  });

  it('5% / 20 ≈ 64.15%', () => {
    approx(calculateAtLeastOneDrop(0.05, 20), 0.641514, 5e-4);
  });

  it('1-in-1000 / 1000 ≈ 63.23%', () => {
    const p = convertOneInNToProbability(1000);
    approx(calculateAtLeastOneDrop(p, 1000), 0.632304, 5e-4);
  });

  it('3% / 100 ≈ 95.24%', () => {
    approx(calculateAtLeastOneDrop(0.03, 100), 0.952447, 5e-4);
  });

  it('1% target 50% → 69 attempts', () => {
    const n = calculateRequiredRuns(0.01, 0.5)!;
    assert.equal(n, 69);
    assert.ok(calculateAtLeastOneDrop(0.01, n) >= 0.5);
    assert.ok(calculateAtLeastOneDrop(0.01, n - 1) < 0.5);
  });
});

describe('edges', () => {
  it('p=0 → 0%', () => {
    assert.equal(calculateAtLeastOneDrop(0, 100), 0);
  });

  it('p=1 → 100%', () => {
    assert.equal(calculateAtLeastOneDrop(1, 5), 1);
  });

  it('defaults evaluate ~63.40%', () => {
    const { result, errors } = evaluateDropChance(createEmptyInput());
    assert.equal(Object.keys(errors).length, 0);
    assert.ok(result);
    approx(result!.atLeastOneProbability, 0.633968, 1e-5);
    assert.equal(result!.requiredRuns, 69);
  });

  it('rejects zero runs', () => {
    const input = createEmptyInput();
    input.runs = '0';
    const { result, errors } = evaluateDropChance(input);
    assert.equal(result, null);
    assert.ok(errors.runs);
  });
});

{
  const r = generateDropChanceResult(WORKED_EXAMPLE.inputs);
  assert.ok(
    Math.abs(r.atLeastOneProbability - WORKED_EXAMPLE.outputs.atLeastOneProbability) < 1e-6,
  );
  assert.ok(
    Math.abs(r.noDropProbability - WORKED_EXAMPLE.outputs.noDropProbability) < 1e-6,
  );
  assert.equal(r.expectedDrops, WORKED_EXAMPLE.outputs.expectedDrops);
  assert.equal(r.requiredRuns, WORKED_EXAMPLE.outputs.requiredRuns);
  assert.equal(r.summaryText, WORKED_EXAMPLE.outputs.summaryText);
}

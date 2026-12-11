import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  calculateAmdahlsSpeedup,
  calculateImprovedExecutionTime,
  calculateMaximumSpeedup,
  calculateMultipleParallelizableSubtasks,
  calculatePerformanceImprovement,
  calculateSequentialFraction,
  calculateSequentialOptimization,
  calculateTimeReduction,
  generateAmdahlResult,
} from './calculation';
import { createEmptyInput } from './types';
import { evaluateAmdahl } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

describe("Amdahl's Law core", () => {
  it('TEST 1 — P=0.9 N=4 → speedup ≈ 3.076923', () => {
    const s = calculateAmdahlsSpeedup(0.9, 4);
    assert.ok(Math.abs(s - 3.076923076923) < 1e-9);
  });

  it('TEST 2 — max speedup P=0.9 → 10', () => {
    assert.equal(calculateMaximumSpeedup(0.9), 10);
  });

  it('TEST 3 — sequential program P=0 → speedup 1', () => {
    assert.equal(calculateAmdahlsSpeedup(0, 4), 1);
    assert.equal(calculateMaximumSpeedup(0), 1);
  });

  it('TEST 4 — fully parallel P=1 N=4 → speedup 4; max unbounded', () => {
    assert.equal(calculateAmdahlsSpeedup(1, 4), 4);
    assert.equal(calculateMaximumSpeedup(1), null);
  });

  it('TEST 5 — original time 100 → improved 32.5, reduction 67.5%', () => {
    const s = calculateAmdahlsSpeedup(0.9, 4);
    const tNew = calculateImprovedExecutionTime(100, s);
    const red = calculateTimeReduction(100, tNew);
    assert.equal(tNew, 32.5);
    assert.equal(red, 67.5);
    const perf = calculatePerformanceImprovement(s);
    assert.ok(Math.abs(perf - 207.6923076923) < 1e-6);
  });

  it('TEST 6 — sequential optimization P=0.8 K=2 N=4 T=100', () => {
    const so = calculateSequentialOptimization({
      parallelFraction: 0.8,
      processors: 4,
      seqOptFactor: 2,
      originalTime: 100,
    });
    assert.equal(so.normalizedTime, 0.3);
    assert.equal(so.improvedTime, 30);
    assert.ok(Math.abs(so.speedup - 3.333333333333) < 1e-9);
  });

  it('TEST 7 — processor count monotonicity', () => {
    const p = 0.9;
    const s1 = calculateAmdahlsSpeedup(p, 1);
    const s2 = calculateAmdahlsSpeedup(p, 2);
    const s4 = calculateAmdahlsSpeedup(p, 4);
    const s8 = calculateAmdahlsSpeedup(p, 8);
    assert.equal(s1, 1);
    assert.ok(s2 > s1);
    assert.ok(s4 > s2);
    assert.ok(s8 > s4);
  });

  it('sequential fraction Sf = 1 − P', () => {
    assert.equal(calculateSequentialFraction(0.9), 0.1);
    assert.equal(calculateSequentialFraction(0), 1);
    assert.equal(calculateSequentialFraction(1), 0);
  });

  it('multi-portion extension', () => {
    // Sf=0.2, P1=0.4/N1=2, P2=0.4/N2=4 → denom = 0.2 + 0.2 + 0.1 = 0.5 → S=2
    const m = calculateMultipleParallelizableSubtasks({
      portions: [
        { p: 0.4, n: 2 },
        { p: 0.4, n: 4 },
      ],
    });
    assert.equal(m.sequentialFraction, 0.2);
    assert.equal(m.speedup, 2);
  });
});

describe('evaluateAmdahl defaults', () => {
  it('defaults P=0.9 N=2 produce a finite result', () => {
    const { errors, result } = evaluateAmdahl(createEmptyInput());
    assert.equal(Object.keys(errors).length, 0);
    assert.ok(result);
    assert.ok(result!.speedup > 1);
    assert.equal(result!.sequentialFraction, 0.1);
    assert.equal(result!.maxSpeedup, 10);
  });

  it('rejects N=0', () => {
    const input = { ...createEmptyInput(), processors: '0' };
    const { result, errors } = evaluateAmdahl(input);
    assert.equal(result, null);
    assert.ok(errors.processors);
  });

  it('accepts percent notation for P', () => {
    const input = { ...createEmptyInput(), parallelFraction: '90%' };
    const { result } = evaluateAmdahl(input);
    assert.ok(result);
    assert.equal(result!.parallelFraction, 0.9);
  });

  it('generateAmdahlResult wires displays', () => {
    const r = generateAmdahlResult({
      parallelFraction: 0.9,
      processors: 4,
      originalTime: 100,
      timeUnit: 's',
      seqOptEnabled: false,
      seqOptFactor: 1,
      multiEnabled: false,
      portions: [],
    });
    assert.equal(r.improvedTime, 32.5);
    assert.equal(r.timeReductionPercent, 67.5);
    assert.match(r.displaySpeedup, /3\.076/);
  });
});

{
  const example = generateAmdahlResult({
    parallelFraction: WORKED_EXAMPLE.inputs.parallelFraction,
    processors: WORKED_EXAMPLE.inputs.processors,
    originalTime: WORKED_EXAMPLE.inputs.originalTime,
    timeUnit: WORKED_EXAMPLE.inputs.timeUnit,
    seqOptEnabled: WORKED_EXAMPLE.inputs.seqOptEnabled,
    seqOptFactor: WORKED_EXAMPLE.inputs.seqOptFactor,
    multiEnabled: WORKED_EXAMPLE.inputs.multiEnabled,
    portions: [...WORKED_EXAMPLE.inputs.portions],
  });
  assert.equal(example.sequentialFraction, WORKED_EXAMPLE.outputs.sequentialFraction);
  assert.ok(Math.abs(example.speedup - WORKED_EXAMPLE.outputs.speedup) < 1e-6);
  assert.equal(example.maxSpeedup, WORKED_EXAMPLE.outputs.maxSpeedup);
  assert.equal(example.improvedTime, WORKED_EXAMPLE.outputs.improvedTime);
  assert.equal(example.timeReductionPercent, WORKED_EXAMPLE.outputs.timeReductionPercent);
  assert.ok(
    Math.abs(
      example.performanceImprovementPercent -
        WORKED_EXAMPLE.outputs.performanceImprovementPercent,
    ) < 1e-6,
  );
  assert.equal(example.displaySpeedup, WORKED_EXAMPLE.outputs.displaySpeedup);
  assert.equal(example.displayMaxSpeedup, WORKED_EXAMPLE.outputs.displayMaxSpeedup);
  assert.equal(example.displayImprovedTime, WORKED_EXAMPLE.outputs.displayImprovedTime);
  assert.equal(example.displayTimeReduction, WORKED_EXAMPLE.outputs.displayTimeReduction);
  assert.equal(example.displayPerfImprovement, WORKED_EXAMPLE.outputs.displayPerfImprovement);
}

console.log('amdahls-law calculation.test.ts: ok');

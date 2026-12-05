import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  calculateDecayEstimate,
  calculateRemainingDecayTime,
  formatDecayDuration,
  getMaterialDecayDuration,
} from './calculation';
import { evaluateRustDecay } from './validation';
import { createEmptyInput } from './types';

describe('remaining time', () => {
  const cases: Array<[string, number, number, string]> = [
    ['twig', 100, 1, '1 hour'],
    ['twig', 50, 0.5, '30 minutes'],
    ['wood', 100, 3, '3 hours'],
    ['wood', 50, 1.5, '1 hour 30 minutes'],
    ['stone', 50, 2.5, '2 hours 30 minutes'],
    ['sheet-metal', 25, 2, '2 hours'],
    ['armored', 50, 6, '6 hours'],
  ];

  for (const [id, health, hours, label] of cases) {
    it(`${id} @ ${health}% → ${label}`, () => {
      const full = getMaterialDecayDuration(id as never);
      assert.equal(calculateRemainingDecayTime(full, health), hours);
      const r = calculateDecayEstimate(id as never, health);
      assert.equal(r.formattedDuration, label);
    });
  }
});

describe('formatDecayDuration', () => {
  it('formats mixed hours/minutes', () => {
    assert.equal(formatDecayDuration(1.5), '1 hour 30 minutes');
  });
  it('zero health → 0 minutes', () => {
    assert.equal(formatDecayDuration(0), '0 minutes');
  });
});

describe('validation', () => {
  it('defaults wood 50% → 1h 30m', () => {
    const { result, errors } = evaluateRustDecay(createEmptyInput());
    assert.equal(Object.keys(errors).length, 0);
    assert.equal(result?.formattedDuration, '1 hour 30 minutes');
  });

  it('rejects health over 100', () => {
    const input = createEmptyInput();
    input.health = '101';
    assert.ok(evaluateRustDecay(input).errors.health);
  });
});

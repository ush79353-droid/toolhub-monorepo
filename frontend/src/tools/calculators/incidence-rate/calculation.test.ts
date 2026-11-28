import assert from 'node:assert/strict';
import { calculateIncidenceRate } from './calculation';
import { createDefaultInput } from './types';

// 10 / 10000 × 100000 = 100
{
  const r = calculateIncidenceRate(createDefaultInput(), {
    cases: 10,
    population: 10_000,
    targetPopulation: null,
  });
  assert.equal(r.ratePerK, 100);
}

// Zero cases → 0
{
  const r = calculateIncidenceRate(createDefaultInput(), {
    cases: 0,
    population: 10_000,
    targetPopulation: null,
  });
  assert.equal(r.ratePerK, 0);
}

// Denominator zero → unavailable
{
  const r = calculateIncidenceRate(createDefaultInput(), {
    cases: 10,
    population: 0,
    targetPopulation: null,
  });
  assert.equal(r.ratePerK, null);
  assert.match(r.unavailableReason ?? '', /zero/i);
}

// Scale change
{
  const r = calculateIncidenceRate(
    { ...createDefaultInput(), scaleK: '1000' },
    { cases: 10, population: 10_000, targetPopulation: null },
  );
  assert.equal(r.ratePerK, 1);
}

// Different population rescale
{
  const r = calculateIncidenceRate(
    { ...createDefaultInput(), differentPopulation: true },
    { cases: 10, population: 10_000, targetPopulation: 50_000 },
  );
  assert.equal(r.expectedCases, 50);
}

console.log('incidence-rate calculation.test.ts: ok');

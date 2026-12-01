import assert from 'node:assert/strict';
import { calculateSir, simulateSir } from './calculation';
import { createDefaultInput } from './types';

// Conservation & nonnegativity with infection
{
  const pts = simulateSir(100, 99.8, 0.2, 0, 0.56, 0.2, 50);
  assert.ok(pts.length >= 50);
  for (const p of pts) {
    assert.ok(p.S >= -1e-6 && p.I >= -1e-6 && p.R >= -1e-6);
    assert.ok(Math.abs(p.S + p.I + p.R - 100) < 1e-4);
  }
}

// No initial infection → flat I≈0
{
  const pts = simulateSir(100, 100, 0, 0, 0.56, 0.2, 30);
  for (const p of pts) {
    assert.ok(p.I < 1e-6);
    assert.ok(Math.abs(p.S - 100) < 1e-4);
  }
}

// Reproducible series
{
  const a = simulateSir(100, 99.8, 0.2, 0, 0.56, 0.2, 20);
  const b = simulateSir(100, 99.8, 0.2, 0, 0.56, 0.2, 20);
  assert.equal(a.length, b.length);
  assert.equal(a[10]!.I, b[10]!.I);
}

// Defaults path
{
  const r = calculateSir(createDefaultInput(), {
    N: 100,
    S: 99.8,
    I: 0.2,
    R: 0,
    days: 200,
  });
  assert.equal(r.r0, 2.8);
  assert.ok(r.peakInfected > 0);
}

console.log('sir-model calculation.test.ts: ok');

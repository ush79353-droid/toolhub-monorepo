import assert from 'node:assert/strict';
import {
  calculateNewbornBili,
  interpolateTier,
  PHOTO_KNOTS,
  EXCHANGE_KNOTS,
  resolveRiskTier,
} from './calculation';
import { WORKED_EXAMPLE } from './worked-example';

assert.equal(resolveRiskTier('fullTerm', 'absent'), 'lower');
assert.equal(resolveRiskTier('fullTerm', 'present'), 'medium');
assert.equal(resolveRiskTier('nearTerm', 'absent'), 'medium');
assert.equal(resolveRiskTier('nearTerm', 'present'), 'higher');

{
  const at24 = interpolateTier(PHOTO_KNOTS, 24);
  assert.equal(at24.lower, 11.5);
  assert.equal(at24.medium, 9.8);
  assert.equal(at24.higher, 7.8);
}

{
  const r = calculateNewbornBili({
    ageHours: 45,
    gestation: 'fullTerm',
    riskFactors: 'absent',
    tsbMgDl: null,
  });
  assert.ok(r.ok);
  // Omni pictured 14.61 / 21.66 — Biligram digitization within 0.2 mg/dL
  assert.ok(Math.abs(r.result.phototherapyMgDl - 14.61) < 0.2);
  assert.ok(Math.abs(r.result.exchangeMgDl - 21.66) < 0.2);
  assert.equal(r.result.riskTier, 'lower');
}

{
  const mid = interpolateTier(PHOTO_KNOTS, 30);
  assert.ok(mid.lower > 11.5 && mid.lower < 13.5);
}

{
  const bad = calculateNewbornBili({
    ageHours: 400,
    gestation: 'fullTerm',
    riskFactors: 'absent',
    tsbMgDl: null,
  });
  assert.equal(bad.ok, false);
}

{
  const ex24 = interpolateTier(EXCHANGE_KNOTS, 24);
  assert.equal(ex24.lower, 19.0);
}

{
  const we = calculateNewbornBili(WORKED_EXAMPLE.inputs);
  assert.ok(we.ok);
  assert.equal(we.result.riskTier, WORKED_EXAMPLE.outputs.riskTier);
  assert.equal(
    we.result.phototherapyMgDl,
    WORKED_EXAMPLE.outputs.phototherapyMgDl,
  );
  assert.equal(we.result.exchangeMgDl, WORKED_EXAMPLE.outputs.exchangeMgDl);
}

console.log('newborn-hyperbilirubinemia calculation.test.ts: ok');

import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  calculateTreeDiameter,
  diameterUnderBarkFromCircumference,
} from './calculation';
import { createDefaultInput } from './types';
import { WORKED_EXAMPLE } from './worked-example';

describe('calculateTreeDiameter', () => {
  it('default circumference 3 cm → diameter ≈ 0.9549', () => {
    const r = calculateTreeDiameter(createDefaultInput());
    assert.equal(r.diameterCm, 0.9549);
    assert.equal(r.multiDiameterCm, 0);
  });

  it('multi-stem quadratic: two stems with c=π → √(1²+1²)=√2', () => {
    const r = calculateTreeDiameter({
      ...createDefaultInput(),
      stem1: String(Math.PI),
      stem2: String(Math.PI),
    });
    assert.ok(Math.abs(r.multiDiameterCm - Math.SQRT2) < 1e-4);
  });

  it('single DUB = d − 2t', () => {
    const r = calculateTreeDiameter({
      ...createDefaultInput(),
      circumferenceCm: String(Math.PI * 10),
      showBarkSingle: true,
      barkThicknessCm: '1',
    });
    assert.equal(r.diameterCm, 10);
    assert.equal(r.diameterUnderBarkCm, 8);
  });

  it('zeroOrOne returns 0 when circumference is 0', () => {
    assert.equal(diameterUnderBarkFromCircumference(0, 1), 0);
  });
});

{
  const r = calculateTreeDiameter({ ...WORKED_EXAMPLE.inputs });
  assert.ok(Math.abs(r.diameterCm - WORKED_EXAMPLE.outputs.diameterCm) < 1e-6);
  assert.equal(
    r.diameterUnderBarkCm,
    WORKED_EXAMPLE.outputs.diameterUnderBarkCm,
  );
  assert.ok(
    Math.abs(r.multiDiameterCm - WORKED_EXAMPLE.outputs.multiDiameterCm) <
      1e-6,
  );
  assert.equal(
    r.multiDiameterUnderBarkCm,
    WORKED_EXAMPLE.outputs.multiDiameterUnderBarkCm,
  );
  assert.equal(r.interpretation, WORKED_EXAMPLE.outputs.interpretation);
}

console.log('tree-diameter calculation.test.ts: ok');

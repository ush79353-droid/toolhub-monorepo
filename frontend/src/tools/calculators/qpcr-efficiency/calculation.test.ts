import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { calculateQpcrEfficiency } from './calculation';
import { WORKED_EXAMPLE } from './worked-example';

describe('qpcr efficiency', () => {
  it('slope -3.32 ≈ 100% efficiency', () => {
    const r = calculateQpcrEfficiency({ slope: '-3.32' });
    assert.ok(Math.abs(r.amplificationFactor - 2) < 0.01);
    assert.ok(Math.abs(r.efficiencyPercent - 100) < 1);
  });

  it('rejects zero slope', () => {
    assert.throws(() => calculateQpcrEfficiency({ slope: '0' }));
  });
});

{
  const example = calculateQpcrEfficiency(WORKED_EXAMPLE.inputs);
  assert.ok(
    Math.abs(
      example.amplificationFactor - WORKED_EXAMPLE.outputs.amplificationFactor,
    ) < 1e-6,
  );
  assert.ok(
    Math.abs(
      example.efficiencyPercent - WORKED_EXAMPLE.outputs.efficiencyPercent,
    ) < 1e-6,
  );
}

console.log('qpcr-efficiency calculation.test.ts: ok');

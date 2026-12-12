import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { calculateTreeSpacing } from './calculation';
import { FT_TO_M } from './species';
import { WORKED_EXAMPLE } from './worked-example';

describe('calculateTreeSpacing', () => {
  it('30 m × 30 m at 10 m → floor(3)×floor(3) = 9', () => {
    const r = calculateTreeSpacing({
      lengthM: '30',
      widthM: '30',
      speciesId: 'custom',
      spacingM: '10',
    });
    assert.equal(r.treePopulation, 9);
    assert.equal(r.areaM2, 900);
  });

  it('apple 30 ft spacing in meters', () => {
    const s = 30 * FT_TO_M;
    const r = calculateTreeSpacing({
      lengthM: String(s * 4),
      widthM: String(s * 3),
      speciesId: 'apple-standard',
      spacingM: String(s),
    });
    assert.equal(r.treePopulation, 12);
  });

  it('rejects missing spacing', () => {
    assert.throws(() =>
      calculateTreeSpacing({
        lengthM: '10',
        widthM: '10',
        speciesId: '',
        spacingM: '',
      }),
    );
  });
});

{
  const worked = calculateTreeSpacing({ ...WORKED_EXAMPLE.inputs });
  assert.equal(worked.areaM2, WORKED_EXAMPLE.outputs.areaM2);
  assert.ok(
    Math.abs(worked.areaAcres - WORKED_EXAMPLE.outputs.areaAcres) < 1e-6,
  );
  assert.equal(worked.spacingM, WORKED_EXAMPLE.outputs.spacingM);
  assert.equal(worked.treePopulation, WORKED_EXAMPLE.outputs.treePopulation);
  assert.equal(worked.interpretation, WORKED_EXAMPLE.outputs.interpretation);
}

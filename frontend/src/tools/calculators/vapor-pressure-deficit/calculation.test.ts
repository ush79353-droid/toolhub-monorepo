import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  calculateVaporPressureDeficit,
  saturationVaporPressureKPa,
} from './calculation';
import { createDefaultInput } from './types';
import { WORKED_EXAMPLE } from './worked-example';

describe('calculateVaporPressureDeficit', () => {
  it('Tetens es(20°C) ≈ 2.3388 kPa', () => {
    assert.ok(Math.abs(saturationVaporPressureKPa(20) - 2.3388) < 0.002);
  });

  it('20°C, 50% RH → VPD ≈ 1.1694 kPa', () => {
    const r = calculateVaporPressureDeficit({
      ...createDefaultInput(),
      airTempC: '20',
      relativeHumidityPercent: '50',
    });
    const expected =
      Math.round(saturationVaporPressureKPa(20) * 0.5 * 1e4) / 1e4;
    assert.equal(r.vpdKPa, expected);
  });

  it('canopy: leaf warmer than air increases VPD', () => {
    const air = calculateVaporPressureDeficit({
      ...createDefaultInput(),
      airTempC: '25',
      relativeHumidityPercent: '60',
    });
    const canopy = calculateVaporPressureDeficit({
      ...createDefaultInput(),
      knowCanopy: true,
      airTempC: '25',
      leafTempC: '28',
      relativeHumidityPercent: '60',
    });
    assert.ok(canopy.vpdKPa > air.vpdKPa);
  });

  it('rejects RH outside 0–100', () => {
    assert.throws(() =>
      calculateVaporPressureDeficit({
        ...createDefaultInput(),
        airTempC: '20',
        relativeHumidityPercent: '120',
      }),
    );
  });
});

{
  const worked = calculateVaporPressureDeficit({
    ...createDefaultInput(),
    ...WORKED_EXAMPLE.inputs,
  });
  assert.ok(
    Math.abs(worked.vpdKPa - WORKED_EXAMPLE.outputs.vpdKPa) < 1e-6,
    'vpdKPa',
  );
  assert.equal(worked.label, WORKED_EXAMPLE.outputs.label);
  assert.equal(worked.interpretation, WORKED_EXAMPLE.outputs.interpretation);
}

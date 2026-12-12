import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  calculateSnowfallMm,
  convertPrecipToMillimeters,
  convertSnowFromMillimeters,
  generateRainToSnowResult,
} from './calculation';
import { createEmptyInput } from './types';
import { evaluateRainToSnow } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

describe('rain-to-snow-calculator', () => {
  it('20 mm × 10:1 → 200 mm = 20 cm', () => {
    const snowMm = calculateSnowfallMm(20, 10);
    assert.equal(snowMm, 200);
    assert.equal(convertSnowFromMillimeters(200, 'cm'), 20);
  });

  it('10 mm × 10:1 → 100 mm = 10 cm', () => {
    assert.equal(calculateSnowfallMm(10, 10), 100);
  });

  it('25 mm × 5:1 → 125 mm = 12.5 cm', () => {
    assert.equal(calculateSnowfallMm(25, 5), 125);
    assert.equal(convertSnowFromMillimeters(125, 'cm'), 12.5);
  });

  it('15 mm × 20:1 → 300 mm = 30 cm', () => {
    assert.equal(calculateSnowfallMm(15, 20), 300);
  });

  it('1 in liquid × 10:1 → 10 in snow', () => {
    const mm = convertPrecipToMillimeters(1, 'in');
    const snowMm = calculateSnowfallMm(mm, 10);
    assert.ok(Math.abs(convertSnowFromMillimeters(snowMm, 'in') - 10) < 1e-12);
  });

  it('default fixture and zero precip', () => {
    const ok = evaluateRainToSnow(createEmptyInput());
    assert.ok(ok.result);
    assert.equal(ok.result!.snowMm, 200);
    assert.equal(ok.result!.snowInUnit, 20);

    const zero = evaluateRainToSnow({ ...createEmptyInput(), precip: '0' });
    assert.ok(zero.result);
    assert.equal(zero.result!.snowMm, 0);
  });

  it('custom ratio and rejects invalid', () => {
    const custom = evaluateRainToSnow({
      ...createEmptyInput(),
      ratioPreset: 'custom',
      customRatio: '12',
      precip: '10',
    });
    assert.ok(custom.result);
    assert.equal(custom.result!.snowMm, 120);

    const bad = evaluateRainToSnow({
      ...createEmptyInput(),
      ratioPreset: 'custom',
      customRatio: '0',
    });
    assert.equal(bad.result, null);

    const neg = evaluateRainToSnow({
      ...createEmptyInput(),
      precip: '-1',
    });
    assert.equal(neg.result, null);
  });

  it('generateResult formats ratio', () => {
    const r = generateRainToSnowResult({
      precip: 20,
      precipUnit: 'mm',
      ratio: 10,
      snowUnit: 'cm',
    });
    assert.equal(r.ratioFormatted, '10:1');
    assert.equal(r.snowFormatted, '20 cm');
  });
});

{
  const worked = generateRainToSnowResult({
    precip: WORKED_EXAMPLE.inputs.precip,
    precipUnit: WORKED_EXAMPLE.inputs.precipUnit,
    ratio: WORKED_EXAMPLE.inputs.ratio,
    snowUnit: WORKED_EXAMPLE.inputs.snowUnit,
  });
  assert.equal(worked.precipMm, WORKED_EXAMPLE.outputs.precipMm);
  assert.equal(worked.ratio, WORKED_EXAMPLE.outputs.ratio);
  assert.equal(worked.snowMm, WORKED_EXAMPLE.outputs.snowMm);
  assert.ok(Math.abs(worked.snowInUnit - WORKED_EXAMPLE.outputs.snowInUnit) < 1e-6);
  assert.equal(worked.precipFormatted, WORKED_EXAMPLE.outputs.precipFormatted);
  assert.equal(worked.snowFormatted, WORKED_EXAMPLE.outputs.snowFormatted);
  assert.equal(worked.ratioFormatted, WORKED_EXAMPLE.outputs.ratioFormatted);
}

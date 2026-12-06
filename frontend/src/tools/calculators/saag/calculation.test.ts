import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  calculateSaag,
  classifySaag,
  saagGPerDl,
} from './calculation';
import { createDefaultInput } from './types';
import { validateSaagInput } from './validation';

describe('SAAG formula', () => {
  it('serum 3.5 − ascites 2.0 = 1.5 high', () => {
    assert.equal(saagGPerDl(3.5, 2.0), 1.5);
    assert.equal(classifySaag(1.5), 'high');
    const r = calculateSaag(3.5, 2.0, 'g/dL');
    assert.ok(r);
    assert.equal(r!.band, 'high');
  });

  it('boundary 1.1 is high (≥)', () => {
    assert.equal(classifySaag(1.1), 'high');
    assert.equal(classifySaag(1.099), 'low');
  });

  it('preserves negative SAAG', () => {
    const r = calculateSaag(2.0, 3.0, 'g/dL');
    assert.ok(r);
    assert.equal(r!.saagGPerDl, -1);
    assert.equal(r!.band, 'low');
  });

  it('g/L path matches g/dL', () => {
    const a = calculateSaag(35, 20, 'g/L');
    const b = calculateSaag(3.5, 2.0, 'g/dL');
    assert.ok(a && b);
    assert.equal(a!.saagGPerDl, b!.saagGPerDl);
  });
});

describe('SAAG validation', () => {
  it('blank → no result', () => {
    assert.equal(validateSaagInput(createDefaultInput()).result, null);
  });

  it('valid input', () => {
    const v = validateSaagInput({
      serumAlbumin: '3.2',
      asciticAlbumin: '2.5',
      unit: 'g/dL',
    });
    assert.ok(v.result);
    assert.ok(Math.abs(v.result!.saagGPerDl - 0.7) < 1e-9);
    assert.equal(v.result!.band, 'low');
  });
});

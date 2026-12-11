import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  calculateCsEdpi,
  calculateCustomEdpi,
  calculateEdpi,
  calculateFortniteEdpi,
  calculateValorantEdpi,
  generateEdpiResult,
} from './calculation';
import { createEmptyInput } from './types';
import { evaluateEdpi } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

describe('eDPI math', () => {
  it('TEST 1 — 800 × 0.5 → 400 (custom/decimal)', () => {
    assert.equal(calculateCustomEdpi(800, 0.5), 400);
  });

  it('TEST 2 — CS2 800 × 1.5 → 1200', () => {
    assert.equal(calculateCsEdpi(800, 1.5), 1200);
  });

  it('TEST 3 — Valorant 800 × 0.4 → 320', () => {
    assert.equal(calculateValorantEdpi(800, 0.4), 320);
  });

  it('TEST 4 — Fortnite 800 × 10% → 80', () => {
    assert.equal(calculateFortniteEdpi(800, 10), 80);
  });

  it('TEST 5 — 1600 × 0.25 → 400', () => {
    assert.equal(calculateEdpi('valorant', 1600, 0.25), 400);
  });

  it('TEST 6 — 400 × 1.0 → 400', () => {
    assert.equal(calculateEdpi('csgo', 400, 1), 400);
  });

  it('TEST 11 — custom does not divide by 100', () => {
    assert.equal(calculateCustomEdpi(800, 10), 8000);
    assert.notEqual(calculateCustomEdpi(800, 10), calculateFortniteEdpi(800, 10));
  });
});

describe('evaluateEdpi', () => {
  it('defaults Fortnite 800 · 10% → 80', () => {
    const { result, errors } = evaluateEdpi(createEmptyInput());
    assert.equal(Object.keys(errors).length, 0);
    assert.ok(result);
    assert.equal(result.edpi, 80);
    assert.equal(result.formulaLabel, 'eDPI = DPI × (Sensitivity / 100)');
  });

  it('TEST 8 — DPI 0 → error', () => {
    const { result, errors } = evaluateEdpi({
      ...createEmptyInput(),
      mouseDpi: '0',
    });
    assert.equal(result, null);
    assert.ok(errors.mouseDpi);
  });

  it('TEST 9 — negative DPI → error', () => {
    const { result, errors } = evaluateEdpi({
      ...createEmptyInput(),
      mouseDpi: '-800',
    });
    assert.equal(result, null);
    assert.ok(errors.mouseDpi);
  });

  it('TEST 10 — invalid sensitivity → error', () => {
    const { result, errors } = evaluateEdpi({
      ...createEmptyInput(),
      sensitivity: 'abc',
    });
    assert.equal(result, null);
    assert.ok(errors.sensitivity);
  });

  it('Fortnite > 100% → error', () => {
    const { result, errors } = evaluateEdpi({
      ...createEmptyInput(),
      sensitivity: '150',
    });
    assert.equal(result, null);
    assert.ok(errors.sensitivity);
  });

  it('CS2 path', () => {
    const { result, errors } = evaluateEdpi({
      ...createEmptyInput(),
      game: 'csgo',
      mouseDpi: '800',
      sensitivity: '1.5',
    });
    assert.equal(Object.keys(errors).length, 0);
    assert.equal(result?.edpi, 1200);
  });

  it('Valorant path', () => {
    const { result, errors } = evaluateEdpi({
      ...createEmptyInput(),
      game: 'valorant',
      mouseDpi: '800',
      sensitivity: '0.4',
    });
    assert.equal(Object.keys(errors).length, 0);
    assert.equal(result?.edpi, 320);
  });
});

describe('generateEdpiResult', () => {
  it('FAQ 400 DPI × 1.00', () => {
    const r = generateEdpiResult({
      game: 'csgo',
      dpi: 400,
      sensitivity: 1,
    });
    assert.equal(r.edpi, 400);
    assert.equal(r.displayEdpi, '400 eDPI');
  });
});

{
  const r = generateEdpiResult({
    game: WORKED_EXAMPLE.inputs.game,
    dpi: WORKED_EXAMPLE.inputs.dpi,
    sensitivity: WORKED_EXAMPLE.inputs.sensitivity,
  });
  assert.ok(Math.abs(r.edpi - WORKED_EXAMPLE.outputs.edpi) < 1e-6);
  assert.equal(r.displayEdpi, WORKED_EXAMPLE.outputs.displayEdpi);
  assert.equal(r.displayDpi, WORKED_EXAMPLE.outputs.displayDpi);
  assert.equal(r.displaySensitivity, WORKED_EXAMPLE.outputs.displaySensitivity);
}

console.log('edpi calculation.test.ts: ok');

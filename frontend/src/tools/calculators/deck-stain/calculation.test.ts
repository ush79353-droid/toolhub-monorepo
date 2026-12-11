import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { calculateDeckStain } from './calculation';
import { WORKED_EXAMPLE } from './worked-example';

describe('Deck stain', () => {
  it('20×20 ft, 1 coat, 175 ft²/gal → 400/175 gal', () => {
    const result = calculateDeckStain({
      floorLengthFt: 20,
      floorWidthFt: 20,
      railingAreaFt2: 0,
      stepsAreaFt2: 0,
      coats: 1,
      coverageFt2PerGal: 175,
    });
    assert.equal(result.totalAreaFt2, 400);
    assert.equal(result.gallons, Math.round((400 / 175) * 1000) / 1000);
  });

  it('adds railing and steps before dividing by coverage', () => {
    const result = calculateDeckStain({
      floorLengthFt: 10,
      floorWidthFt: 10,
      railingAreaFt2: 40,
      stepsAreaFt2: 10,
      coats: 2,
      coverageFt2PerGal: 175,
    });
    assert.equal(result.totalAreaFt2, 150);
    assert.equal(result.gallons, Math.round(((150 * 2) / 175) * 1000) / 1000);
  });

  it('locks WORKED_EXAMPLE to the engine', () => {
    const result = calculateDeckStain(WORKED_EXAMPLE.inputs);
    assert.equal(result.floorAreaFt2, WORKED_EXAMPLE.outputs.floorAreaFt2);
    assert.equal(result.railingAreaFt2, WORKED_EXAMPLE.outputs.railingAreaFt2);
    assert.equal(result.stepsAreaFt2, WORKED_EXAMPLE.outputs.stepsAreaFt2);
    assert.equal(result.totalAreaFt2, WORKED_EXAMPLE.outputs.totalAreaFt2);
    assert.ok(Math.abs(result.gallons - WORKED_EXAMPLE.outputs.gallons) < 1e-6);
    assert.ok(Math.abs(result.liters - WORKED_EXAMPLE.outputs.liters) < 1e-6);
    assert.equal(result.coats, WORKED_EXAMPLE.outputs.coats);
    assert.equal(result.coverageFt2PerGal, WORKED_EXAMPLE.outputs.coverageFt2PerGal);
    assert.equal(result.interpretation, WORKED_EXAMPLE.outputs.interpretation);
  });
});

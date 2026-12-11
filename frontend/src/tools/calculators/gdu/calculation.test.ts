import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { calculateGdu } from './calculation';
import { WORKED_EXAMPLE } from './worked-example';

describe('gdu', () => {
  it('Omni Celsius day with defaults caps', () => {
    // (min(25,30)+max(15,10))/2 - 10 = (25+15)/2 - 10 = 10
    const r = calculateGdu({
      unit: 'C',
      maxCropTemp: 30,
      baseTemp: 10,
      maxTemp: 25,
      minTemp: 15,
    });
    assert.equal(r.gdu, 10);
  });

  it('caps daily max at crop max', () => {
    // (min(40,30)+max(12,10))/2 - 10 = (30+12)/2 - 10 = 11
    const r = calculateGdu({
      unit: 'C',
      maxCropTemp: 30,
      baseTemp: 10,
      maxTemp: 40,
      minTemp: 12,
    });
    assert.equal(r.gdu, 11);
  });

  it('rejects min > max', () => {
    assert.throws(() =>
      calculateGdu({
        unit: 'C',
        maxCropTemp: 30,
        baseTemp: 10,
        maxTemp: 10,
        minTemp: 20,
      }),
    );
  });
});

it('worked example matches engine', () => {
  const r = calculateGdu(WORKED_EXAMPLE.inputs);
  assert.equal(r.gdu, WORKED_EXAMPLE.outputs.gdu);
  assert.equal(r.unit, WORKED_EXAMPLE.outputs.unit);
  assert.equal(r.interpretation, WORKED_EXAMPLE.outputs.interpretation);
});

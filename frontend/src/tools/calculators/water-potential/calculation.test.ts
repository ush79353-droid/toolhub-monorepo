import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { calculateWaterPotential } from './calculation';
import { WORKED_EXAMPLE } from './worked-example';

describe('calculateWaterPotential', () => {
  it('sums components including negatives', () => {
    const r = calculateWaterPotential({
      osmoticBar: '-5',
      pressureBar: '2',
      gravitationalBar: '0.1',
      matricBar: '-1',
      humidityBar: '0',
      atmosphericBar: '0',
    });
    assert.equal(r.totalBar, -3.9);
  });

  it('defaults to zero', () => {
    const r = calculateWaterPotential({
      osmoticBar: '0',
      pressureBar: '0',
      gravitationalBar: '0',
      matricBar: '0',
      humidityBar: '0',
      atmosphericBar: '0',
    });
    assert.equal(r.totalBar, 0);
  });

  it('locks WORKED_EXAMPLE', () => {
    const r = calculateWaterPotential(WORKED_EXAMPLE.inputs);
    assert.equal(r.totalBar, WORKED_EXAMPLE.outputs.totalBar);
    assert.equal(r.interpretation, WORKED_EXAMPLE.outputs.interpretation);
  });
});

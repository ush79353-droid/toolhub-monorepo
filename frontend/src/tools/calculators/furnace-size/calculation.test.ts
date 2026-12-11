import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  calculateFurnaceSize,
  zoneFromOutdoorTempC,
} from './calculation';
import { WORKED_EXAMPLE } from './worked-example';

describe('furnace-size', () => {
  it('Zone 5 sample factors: 1500 ft² heavy sunny 90%', () => {
    const areaM2 = 1500 / 10.76391041671;
    const r = calculateFurnaceSize({
      climateZone: 5,
      floorAreaM2: areaM2,
      insulation: 'heavy',
      sunlight: 'sunny',
      efficiencyPercent: 90,
    });
    assert.equal(Math.round(r.minCapacityBtuH), 60143);
    assert.equal(Math.round(r.maxCapacityBtuH), 76545);
  });

  it('maps outdoor temperature to climate zones', () => {
    assert.equal(zoneFromOutdoorTempC(22), 1);
    assert.equal(zoneFromOutdoorTempC(0), 5);
    assert.equal(zoneFromOutdoorTempC(-30), 9);
  });

  it('locks WORKED_EXAMPLE to engine output', () => {
    const example = calculateFurnaceSize({ ...WORKED_EXAMPLE.inputs });
    assert.ok(Math.abs(example.minCapacityBtuH - WORKED_EXAMPLE.outputs.minCapacityBtuH) < 1e-6);
    assert.equal(example.maxCapacityBtuH, WORKED_EXAMPLE.outputs.maxCapacityBtuH);
    assert.equal(example.interpretation, WORKED_EXAMPLE.outputs.interpretation);
  });
});

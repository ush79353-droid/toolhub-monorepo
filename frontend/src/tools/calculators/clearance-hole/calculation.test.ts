import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  averageClearanceMm,
  calculateClearanceHole,
} from './calculation';

describe('Clearance hole', () => {
  it('M3 Normal → 3.4 mm (ASME / screenshot)', () => {
    const result = calculateClearanceHole({
      screwSize: 'M3',
      customDiameterMm: null,
      headDiameterMm: 6,
      fitClass: 'normal',
    });
    assert.equal(result.clearanceMm, 3.4);
    assert.equal(result.method, 'asme-chart');
  });

  it('M8 with 13 mm head custom formula → 10.5 mm (Omni FAQ)', () => {
    assert.equal(averageClearanceMm(8, 13), 10.5);
    const result = calculateClearanceHole({
      screwSize: 'custom',
      customDiameterMm: 8,
      headDiameterMm: 13,
      fitClass: 'normal',
    });
    assert.equal(result.clearanceMm, 10.5);
    assert.equal(result.method, 'average-formula');
  });

  it('M5 close / loose chart edges', () => {
    assert.equal(
      calculateClearanceHole({
        screwSize: 'M5',
        customDiameterMm: null,
        headDiameterMm: 8.5,
        fitClass: 'close',
      }).clearanceMm,
      5.3,
    );
    assert.equal(
      calculateClearanceHole({
        screwSize: 'M5',
        customDiameterMm: null,
        headDiameterMm: 8.5,
        fitClass: 'loose',
      }).clearanceMm,
      5.8,
    );
  });
});

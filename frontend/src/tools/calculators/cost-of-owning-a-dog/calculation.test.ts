import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { calculateCostOfOwningADog } from './calculation';
import { createDefaultInput, defaultsForSize } from './types';
import { WORKED_EXAMPLE } from './worked-example';

describe('calculateCostOfOwningADog', () => {
  it('medium Omni defaults → independent fixture totals', () => {
    // 87.5+500+60+144+50+300 = 1141.5
    // 100+480 = 580; 50*4 = 200; 100+70+30+50+10+25 = 285
    // grand = 1141.5+580+200+285 = 2206.5
    const r = calculateCostOfOwningADog(createDefaultInput());
    assert.equal(r.medicalTotal, 1141.5);
    assert.equal(r.foodTotal, 580);
    assert.equal(r.groomingTotal, 200);
    assert.equal(r.equipmentTotal, 285);
    assert.equal(r.grandTotal, 2206.5);
  });

  it('small size defaults change kibble/groom/bed/crate', () => {
    const r = calculateCostOfOwningADog(defaultsForSize('small'));
    assert.equal(r.foodTotal, 340); // 100+240
    assert.equal(r.groomingTotal, 120); // 30*4
    assert.equal(r.equipmentTotal, 215); // 60+40+30+50+10+25
    assert.equal(r.grandTotal, 1141.5 + 340 + 120 + 215);
  });

  it('large size defaults', () => {
    const r = calculateCostOfOwningADog(defaultsForSize('large'));
    assert.equal(r.foodTotal, 820); // 100+720
    assert.equal(r.groomingTotal, 280); // 70*4
    assert.equal(r.equipmentTotal, 355); // 120+120+30+50+10+25
  });

  it('rejects negative amounts', () => {
    assert.throws(() =>
      calculateCostOfOwningADog({
        ...createDefaultInput(),
        toys: '-1',
      }),
    );
  });

  it('rejects non-integer grooming visits', () => {
    assert.throws(() =>
      calculateCostOfOwningADog({
        ...createDefaultInput(),
        groomingVisits: '2.5',
      }),
    );
  });

  it('worked example locked outputs', () => {
    const r = calculateCostOfOwningADog({ ...WORKED_EXAMPLE.inputs });
    assert.ok(Math.abs(r.medicalTotal - WORKED_EXAMPLE.outputs.medicalTotal) < 1e-6);
    assert.equal(r.foodTotal, WORKED_EXAMPLE.outputs.foodTotal);
    assert.equal(r.groomingTotal, WORKED_EXAMPLE.outputs.groomingTotal);
    assert.equal(r.equipmentTotal, WORKED_EXAMPLE.outputs.equipmentTotal);
    assert.ok(Math.abs(r.grandTotal - WORKED_EXAMPLE.outputs.grandTotal) < 1e-6);
  });
});

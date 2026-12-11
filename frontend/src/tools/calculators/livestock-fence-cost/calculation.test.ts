import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  calculateLivestockFenceCost,
  wood8RequiredForType,
} from './calculation';
import { WORKED_EXAMPLE } from './worked-example';

describe('livestock fence cost (Omni woven defaults)', () => {
  it('matches prompt example: 4×8″, 9×4″, 3 rolls, 156 staples', () => {
    const r = calculateLivestockFenceCost({
      fenceType: 'woven',
      lengthM: 30,
      heightM: 1.2,
      postSpacingM: 2.5,
      material: 'wood',
      wovenRollLengthM: 10,
      wovenUnitPrice: 100,
      wood8UnitPrice: 50,
      linePostUnitPrice: 20,
      stapleSpacingIn: 4,
      stapleUnitPrice: 1,
      installAdditionalBarbed: false,
      additionalBarbedRuns: 1,
      barbedRollLengthM: 10,
      barbedUnitPrice: null,
      barbedSpacingIn: 8,
      htSpacingIn: 6,
      htUnitPrice: null,
      springsUnitPrice: null,
      strainerUnitPrice: null,
      polywireSpacingIn: 12,
      polywireUnitPrice: null,
      fiberglassUnitPrice: null,
      energizerUnitPrice: null,
      rodsRequired: 1,
      rodsUnitPrice: null,
      switchUnitPrice: null,
      includeLabor: false,
      laborHours: 0,
      laborHourlyRate: null,
      useStays: false,
      staysSpacingCm: 45,
      staysUnitPrice: null,
      useHingeJoint: false,
      hingeJointRollLengthM: 10,
      hingeJointUnitPrice: null,
      addConcrete: false,
      concreteUnitPrice: null,
    });

    assert.equal(wood8RequiredForType('woven'), 4);
    assert.equal(r.wood8Posts, 4);
    assert.equal(r.linePosts, 9);
    assert.equal(r.wovenRolls, 3);
    assert.equal(r.staplesOrClips, 156);
    // 4*50 + 9*20 + 3*100 + 156*1 = 200 + 180 + 300 + 156 = 836
    assert.equal(r.totalCost, 836);
    assert.equal(r.costPerMeter, Number((836 / 30).toFixed(2)));
  });

  it('steel woven uses all slots as steel posts (no 8″ wood)', () => {
    const r = calculateLivestockFenceCost({
      fenceType: 'woven',
      lengthM: 30,
      heightM: 1.2,
      postSpacingM: 2.5,
      material: 'steel',
      wovenRollLengthM: 10,
      wovenUnitPrice: null,
      wood8UnitPrice: null,
      linePostUnitPrice: null,
      stapleSpacingIn: 4,
      stapleUnitPrice: null,
      installAdditionalBarbed: false,
      additionalBarbedRuns: 1,
      barbedRollLengthM: 10,
      barbedUnitPrice: null,
      barbedSpacingIn: 8,
      htSpacingIn: 6,
      htUnitPrice: null,
      springsUnitPrice: null,
      strainerUnitPrice: null,
      polywireSpacingIn: 12,
      polywireUnitPrice: null,
      fiberglassUnitPrice: null,
      energizerUnitPrice: null,
      rodsRequired: 1,
      rodsUnitPrice: null,
      switchUnitPrice: null,
      includeLabor: false,
      laborHours: 0,
      laborHourlyRate: null,
      useStays: false,
      staysSpacingCm: 45,
      staysUnitPrice: null,
      useHingeJoint: false,
      hingeJointRollLengthM: 10,
      hingeJointUnitPrice: null,
      addConcrete: false,
      concreteUnitPrice: null,
    });
    assert.equal(r.wood8Posts, 0);
    assert.equal(r.linePosts, 13);
  });

  it('rejects non-positive length', () => {
    assert.throws(() =>
      calculateLivestockFenceCost({
        fenceType: 'woven',
        lengthM: 0,
        heightM: 1.2,
        postSpacingM: 2.5,
        material: 'wood',
        wovenRollLengthM: 10,
        wovenUnitPrice: null,
        wood8UnitPrice: null,
        linePostUnitPrice: null,
        stapleSpacingIn: 4,
        stapleUnitPrice: null,
        installAdditionalBarbed: false,
        additionalBarbedRuns: 1,
        barbedRollLengthM: 10,
        barbedUnitPrice: null,
        barbedSpacingIn: 8,
        htSpacingIn: 6,
        htUnitPrice: null,
        springsUnitPrice: null,
        strainerUnitPrice: null,
        polywireSpacingIn: 12,
        polywireUnitPrice: null,
        fiberglassUnitPrice: null,
        energizerUnitPrice: null,
        rodsRequired: 1,
        rodsUnitPrice: null,
        switchUnitPrice: null,
        includeLabor: false,
        laborHours: 0,
        laborHourlyRate: null,
        useStays: false,
        staysSpacingCm: 45,
        staysUnitPrice: null,
        useHingeJoint: false,
        hingeJointRollLengthM: 10,
        hingeJointUnitPrice: null,
        addConcrete: false,
        concreteUnitPrice: null,
      }),
    );
  });

  it('locks WORKED_EXAMPLE to engine output', () => {
    const r = calculateLivestockFenceCost({ ...WORKED_EXAMPLE.inputs });
    assert.equal(r.wood8Posts, WORKED_EXAMPLE.outputs.wood8Posts);
    assert.equal(r.linePosts, WORKED_EXAMPLE.outputs.linePosts);
    assert.equal(r.wovenRolls, WORKED_EXAMPLE.outputs.wovenRolls);
    assert.equal(r.staplesOrClips, WORKED_EXAMPLE.outputs.staplesOrClips);
    assert.equal(r.totalCost, WORKED_EXAMPLE.outputs.totalCost);
    assert.equal(r.costPerMeter, WORKED_EXAMPLE.outputs.costPerMeter);
    assert.equal(r.interpretation, WORKED_EXAMPLE.outputs.interpretation);
  });
});

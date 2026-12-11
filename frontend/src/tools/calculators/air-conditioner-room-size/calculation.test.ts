import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  btuToWatts,
  calculateAcRoomSize,
  calculateRecommendedBtu,
  classifyCheck,
  energyStarBaseBtu,
} from './calculation';
import { createDefaultInput } from './types';
import { validateAcRoomSizeInput } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

describe('ENERGY STAR chart', () => {
  it('covers published rows', () => {
    assert.equal(energyStarBaseBtu(120), 5_000);
    assert.equal(energyStarBaseBtu(200), 6_000);
    assert.equal(energyStarBaseBtu(275), 7_000);
    assert.equal(energyStarBaseBtu(2_200), 34_000);
  });
});

describe('recommended capacity', () => {
  it('bedroom 200 ft² 8 ft 2 people normal → 6,000 BTU ≈ 1,759 W', () => {
    const btu = calculateRecommendedBtu({
      areaSqFt: 200,
      ceilingFt: 8,
      occupants: 2,
      roomType: 'bedroom',
      sunlight: 'normal',
    });
    assert.equal(btu, 6_000);
    assert.equal(Math.round(btuToWatts(btu)), 1_758);
  });

  it('kitchen sunny adds kitchen + sun', () => {
    const btu = calculateRecommendedBtu({
      areaSqFt: 200,
      ceilingFt: 8,
      occupants: 3,
      roomType: 'kitchen',
      sunlight: 'sunny',
    });
    assert.equal(btu, 11_660);
  });
});

describe('check mode', () => {
  it('classifies undersized/ok/oversized', () => {
    assert.equal(classifyCheck(6_000, 5_000), 'undersized');
    assert.equal(classifyCheck(6_000, 6_000), 'ok');
    assert.equal(classifyCheck(6_000, 8_000), 'oversized');
  });
});

describe('validation', () => {
  it('blank → no result', () => {
    assert.equal(validateAcRoomSizeInput(createDefaultInput()).result, null);
  });

  it('purchase path', () => {
    const v = validateAcRoomSizeInput({
      ...createDefaultInput(),
      floorArea: '200',
      areaUnit: 'sqft',
      ceilingHeight: '8',
      heightUnit: 'ft',
    });
    assert.ok(v.result);
    assert.equal(v.result!.recommendedBtuPerHour, 6_000);
    assert.equal(v.result!.recommendedWatts, 1_758);
  });
});

const worked = calculateAcRoomSize(WORKED_EXAMPLE.inputs);
assert.equal(worked.recommendedBtuPerHour, WORKED_EXAMPLE.outputs.recommendedBtuPerHour);
assert.equal(worked.recommendedWatts, WORKED_EXAMPLE.outputs.recommendedWatts);
assert.equal(worked.formattedBtu, WORKED_EXAMPLE.outputs.formattedBtu);
assert.equal(worked.formattedWatts, WORKED_EXAMPLE.outputs.formattedWatts);

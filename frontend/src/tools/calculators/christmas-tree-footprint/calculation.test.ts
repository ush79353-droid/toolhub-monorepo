import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  bookTreeCount,
  calculateChristmasTreeFootprint,
  getCo2Natural,
  naturalRawCo2Kg,
} from './calculation';
import { createDefaultInput } from './types';

describe('calculateChristmasTreeFootprint', () => {
  it('medium natural default matches Omni lifecycle (~21 kg CO₂e)', () => {
    // Independent: height 84 in → m, width 4.667 ft → m, prod 5.4757 kg/ha/day
    const heightM = 84 * 0.0254;
    const widthM = 4.667 * 0.3048;
    const raw = naturalRawCo2Kg(heightM, widthM);
    const expected = getCo2Natural({
      drive: 1,
      distanceKm: 5,
      co2GPerKm: 142.5,
      recycle: 2.35,
      treeDistanceKm: 2,
      rawCo2Kg: raw,
      landfillDistKm: 40,
    });
    assert.ok(Math.abs(raw - 8.195) < 0.01);
    assert.equal(expected, 21.046);

    const r = calculateChristmasTreeFootprint(createDefaultInput());
    assert.equal(r.currentKg, 21.046);
    assert.equal(r.alternativeKg, 0);
    assert.ok(r.savedKg > 20);
  });

  it('book-tree medium count matches Omni geometry', () => {
    // Medium book tree 0.762 × 0.4572 m, softback hardback 0.10795 m
    const n = bookTreeCount(0.762, 0.4572, 0.10795);
    assert.equal(n, 31);

    const r = calculateChristmasTreeFootprint({
      ...createDefaultInput(),
      altType: 'book',
      diySize: 'medium',
      hardbacksWide: false,
    });
    assert.equal(r.bookCount, 31);
  });

  it('walk + compost drops landfill methane haul term', () => {
    const r = calculateChristmasTreeFootprint({
      ...createDefaultInput(),
      drive: 'walk',
      endOfLife: 'compost',
      altType: 'natural',
    });
    assert.ok(r.currentKg < 1);
    assert.ok(r.currentKg > 0);
  });

  it('build mode reports book count and zero footprint', () => {
    const r = calculateChristmasTreeFootprint({
      ...createDefaultInput(),
      desire: 'build',
      buildType: 'book',
      diySize: 'medium',
    });
    assert.equal(r.currentKg, 0);
    assert.equal(r.bookCount, 31);
  });
});

import { WORKED_EXAMPLE } from './worked-example';

{
  const input = createDefaultInput();
  assert.equal(input.desire, WORKED_EXAMPLE.inputs.desire);
  assert.equal(input.treeType, WORKED_EXAMPLE.inputs.treeType);
  assert.equal(input.treeSize, WORKED_EXAMPLE.inputs.treeSize);
  assert.equal(input.drive, WORKED_EXAMPLE.inputs.drive);
  assert.equal(input.pickupDistanceKm, WORKED_EXAMPLE.inputs.pickupDistanceKm);
  assert.equal(input.endOfLife, WORKED_EXAMPLE.inputs.endOfLife);
  assert.equal(input.altType, WORKED_EXAMPLE.inputs.altType);
  assert.equal(input.diySize, WORKED_EXAMPLE.inputs.diySize);
  const r = calculateChristmasTreeFootprint(input);
  assert.equal(r.currentKg, WORKED_EXAMPLE.outputs.currentKg);
  assert.equal(r.alternativeKg, WORKED_EXAMPLE.outputs.alternativeKg);
  assert.equal(r.savedKg, WORKED_EXAMPLE.outputs.savedKg);
  assert.equal(r.bookCount, WORKED_EXAMPLE.outputs.bookCount);
  assert.equal(r.interpretation, WORKED_EXAMPLE.outputs.interpretation);
}

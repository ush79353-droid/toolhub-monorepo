/**
 * Bed Size Calculator — runnable self-check (npx tsx …/calculation.test.ts)
 */

import assert from 'node:assert/strict';
import {
  NORTH_AMERICA_BEDS,
  calculateMattressArea,
  calculateMinimumBedLength,
  calculateRoomFit,
  calculateWidthPerSleeper,
  compareBedSizes,
  convertCmToLength,
  convertLength,
  convertLengthToCm,
  findMatchingBedSizes,
  getBedSizesByRegion,
  recommendBedSize,
  calculateBedRecommendation,
} from './calculation';
import { validateBedInputs } from './validation';
import { createEmptyInput, WIDTH_TARGET_CM } from './types';
import { WORKED_EXAMPLE } from './worked-example';

function nearly(a: number, b: number, eps = 1e-6) {
  assert.ok(Math.abs(a - b) <= eps, `expected ${b}, got ${a}`);
}

// Length conversion
nearly(convertLengthToCm(1, 'm'), 100);
nearly(convertLengthToCm(1, 'in'), 2.54);
nearly(convertLengthToCm(1, 'ft'), 30.48);
nearly(convertLength(100, 'cm', 'm'), 1);
nearly(convertCmToLength(2.54, 'in'), 1);

// Test A: 180 + 15 = 195; exclude shorter than 195
nearly(calculateMinimumBedLength(180, 15), 195);
{
  const matches = findMatchingBedSizes(NORTH_AMERICA_BEDS, 195, true);
  assert.ok(matches.every((b) => b.lengthCm >= 195 - 1e-9));
  assert.ok(!matches.some((b) => b.id === 'na-twin'));
  assert.ok(!matches.some((b) => b.id === 'na-full'));
  assert.ok(matches.some((b) => b.id === 'na-twin-xl'));
  assert.ok(matches.some((b) => b.id === 'na-queen'));
}

// Test B: 190 + 20 = 210; 80-inch (203.2) must not qualify; Cal King can
nearly(calculateMinimumBedLength(190, 20), 210);
{
  const matches = findMatchingBedSizes(NORTH_AMERICA_BEDS, 210, true);
  assert.ok(!matches.some((b) => Math.abs(b.lengthCm - 203.2) < 0.01));
  assert.ok(matches.some((b) => b.id === 'na-cal-king'));
  const rec = recommendBedSize(
    NORTH_AMERICA_BEDS,
    210,
    WIDTH_TARGET_CM.standard[1],
    1,
  );
  assert.ok(rec.recommended);
  assert.ok(rec.recommended!.lengthCm >= 210 - 1e-9);
  assert.notEqual(rec.recommended!.id, 'na-queen');
}

// Test C: Queen 60×80 in → 152.4 × 203.2 cm
{
  const queen = NORTH_AMERICA_BEDS.find((b) => b.id === 'na-queen')!;
  nearly(queen.widthCm, 152.4);
  nearly(queen.lengthCm, 203.2);
}

// Test D: King 76×80 → 193.04 × 203.2
{
  const king = NORTH_AMERICA_BEDS.find((b) => b.id === 'na-king')!;
  nearly(king.widthCm, 193.04);
  nearly(king.lengthCm, 203.2);
}

// Test E: width per sleeper Queen / 2 = 76.2
nearly(calculateWidthPerSleeper(152.4, 2), 76.2);

// Test F: area Queen 4800, King 6080, diff 1280 in²
{
  const queen = NORTH_AMERICA_BEDS.find((b) => b.id === 'na-queen')!;
  const king = NORTH_AMERICA_BEDS.find((b) => b.id === 'na-king')!;
  const qa = calculateMattressArea(queen.widthCm, queen.lengthCm);
  const ka = calculateMattressArea(king.widthCm, king.lengthCm);
  nearly(qa.areaIn2, 4800, 1e-6);
  nearly(ka.areaIn2, 6080, 1e-6);
  const diff = compareBedSizes(queen, king);
  nearly(diff.areaIn2, 1280, 1e-6);
}

// Room fit
{
  const fit = calculateRoomFit({
    roomWidthCm: 300,
    roomLengthCm: 350,
    mattressWidthCm: 152.4,
    mattressLengthCm: 203.2,
    frameExtraWidthCm: 5,
    frameExtraLengthCm: 5,
    walkingClearanceCm: 60,
    rotate: false,
  });
  assert.equal(fit.status, 'fits-with-clearance');
  const noFit = calculateRoomFit({
    roomWidthCm: 100,
    roomLengthCm: 100,
    mattressWidthCm: 152.4,
    mattressLengthCm: 203.2,
    frameExtraWidthCm: 0,
    frameExtraLengthCm: 0,
    walkingClearanceCm: 60,
    rotate: false,
  });
  assert.equal(noFit.status, 'does-not-fit');
}

// Regional catalogs
assert.ok(getBedSizesByRegion('united-kingdom').length >= 6);
assert.ok(getBedSizesByRegion('europe').length >= 8);
assert.ok(getBedSizesByRegion('australia').length >= 6);

// Full recommendation path
{
  const result = calculateBedRecommendation({
    region: 'north-america',
    heightUnit: 'cm',
    sleeperHeightCm: 180,
    secondSleeperHeightCm: null,
    sleeperCount: 1,
    extraLegroomCm: 15,
    widthPreference: 'standard',
    customBed: null,
    room: null,
    compareBedId: null,
  });
  assert.ok(result);
  nearly(result!.minimumLengthCm, 195);
  assert.ok(result!.recommended);
  assert.ok(result!.recommended!.lengthCm >= 195);
}

// Validation: negative / zero / NaN
{
  const blank = createEmptyInput();
  blank.sleeperHeight = '';
  assert.equal(validateBedInputs(blank).isValid, false);

  const neg = createEmptyInput();
  neg.sleeperHeight = '-10';
  assert.equal(validateBedInputs(neg).isValid, false);

  const zero = createEmptyInput();
  zero.sleeperHeight = '0';
  assert.equal(validateBedInputs(zero).isValid, false);

  const nan = createEmptyInput();
  nan.sleeperHeight = 'NaN';
  assert.equal(validateBedInputs(nan).isValid, false);

  const inf = createEmptyInput();
  inf.sleeperHeight = 'Infinity';
  assert.equal(validateBedInputs(inf).isValid, false);

  const ok = validateBedInputs(createEmptyInput());
  assert.equal(ok.isValid, true);
  assert.ok(ok.result?.recommended);
}

{
  const worked = calculateBedRecommendation({ ...WORKED_EXAMPLE.inputs });
  assert.ok(worked);
  nearly(worked.minimumLengthCm, WORKED_EXAMPLE.outputs.minimumLengthCm);
  assert.ok(worked.recommended);
  assert.equal(worked.recommended.id, WORKED_EXAMPLE.outputs.recommendedId);
  assert.equal(worked.recommended.name, WORKED_EXAMPLE.outputs.recommendedName);
  nearly(worked.recommended.widthCm, WORKED_EXAMPLE.outputs.recommendedWidthCm);
  nearly(
    worked.recommended.lengthCm,
    WORKED_EXAMPLE.outputs.recommendedLengthCm,
  );
}

console.log('bed-size calculation.test.ts: ok');

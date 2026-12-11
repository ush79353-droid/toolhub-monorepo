/**
 * Run: cd frontend && npx tsx src/tools/calculators/anion-gap/calculation.test.ts
 */
import assert from 'node:assert/strict';
import {
  albuminCorrectedAnionGap,
  anionGapWithK,
  anionGapWithoutK,
  calculateAnionGap,
} from './calculation';
import { createDefaultInput } from './types';
import { validateAnionGapInput } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

{
  assert.equal(anionGapWithoutK(140, 104, 24), 12);
  assert.equal(anionGapWithK(140, 0, 104, 24), 12);
  assert.equal(anionGapWithK(140, 4, 104, 24), 16);
}

{
  // Albumin 4 → zero Figge term; K=0 → corrected equals primary AG
  const r = calculateAnionGap({
    sodiumText: '140',
    chlorideText: '104',
    bicarbonateText: '24',
    potassiumText: '0',
    albuminText: '4',
  });
  assert.equal(r.anionGap, 12);
  assert.equal(r.correctedAnionGap, 12);
  assert.equal(r.formattedCorrected, '12.0');
}

{
  // K entered does not change primary AG
  const r = calculateAnionGap({
    sodiumText: '140',
    chlorideText: '104',
    bicarbonateText: '24',
    potassiumText: '4',
    albuminText: '4',
  });
  assert.equal(r.anionGap, 12);
  assert.equal(r.anionGapWithK, 16);
  assert.equal(r.correctedAnionGap, 16);
}

{
  // Blank albumin → no corrected display
  const r = calculateAnionGap({
    sodiumText: '140',
    chlorideText: '104',
    bicarbonateText: '24',
    potassiumText: '0',
    albuminText: '',
  });
  assert.equal(r.anionGap, 12);
  assert.equal(r.correctedAnionGap, null);
  assert.equal(r.formattedCorrected, '');
}

{
  // Hypoalbuminemia correction: AG 12, alb 2 → +5 → 17
  assert.equal(albuminCorrectedAnionGap(12, 2), 17);
}

{
  const v = validateAnionGapInput(createDefaultInput());
  assert.ok(v.result != null && v.result.anionGap == null);
}

{
  const example = calculateAnionGap({ ...WORKED_EXAMPLE.inputs });
  assert.equal(example.anionGap, WORKED_EXAMPLE.outputs.anionGap);
  assert.equal(example.anionGapWithK, WORKED_EXAMPLE.outputs.anionGapWithK);
  assert.equal(example.correctedAnionGap, WORKED_EXAMPLE.outputs.correctedAnionGap);
  assert.equal(example.formattedAnionGap, WORKED_EXAMPLE.outputs.formattedAnionGap);
  assert.equal(example.formattedCorrected, WORKED_EXAMPLE.outputs.formattedCorrected);
}

console.log('anion-gap calculation.test.ts: ok');

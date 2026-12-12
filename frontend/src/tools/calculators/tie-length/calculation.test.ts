/**
 * Tie Length Calculator — assert-based self-check.
 * Run: npx tsx src/tools/calculators/tie-length/calculation.test.ts
 */

import {
  MM_PER_CM,
  MM_PER_INCH,
  calculateMeasuredTieLength,
  categoryFromHeight,
  convertLength,
  convertLengthToMm,
  estimateTieLength,
  feetAndInchesToMm,
  getKnotAllowance,
  getTieCategoryFromScore,
} from './calculation';
import { createEmptyInput } from './types';
import { validateTieLengthInputs } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

function assert(cond: boolean, msg: string): void {
  if (!cond) throw new Error(msg);
}

function approx(a: number, b: number, eps = 1e-6): boolean {
  return Math.abs(a - b) <= eps;
}

// Test 1 — 175 cm average four-in-hand → standard
{
  const r = estimateTieLength({
    heightMm: 1750,
    collarSize: 'average',
    customNeckMm: null,
    knot: 'four-in-hand',
    tipPosition: 'middle-buckle',
    tipOffsetMm: 0,
    showAdvanced: false,
    collarToWaistMm: null,
    fabricThickness: 'medium',
    tieWidthMm: null,
  });
  assert(r.category === 'standard', `expected standard got ${r.category}`);
  assert(r.estimateMethod === 'quick', 'quick');
  assert(r.recommendedMinMm === 1450 && r.recommendedMaxMm === 1500, 'band');
}

// Test 2 — tall + large + full windsor → extra-long or XXL
{
  const r = estimateTieLength({
    heightMm: 1950,
    collarSize: 'large',
    customNeckMm: null,
    knot: 'full-windsor',
    tipPosition: 'middle-buckle',
    tipOffsetMm: 0,
    showAdvanced: false,
    collarToWaistMm: null,
    fabricThickness: 'medium',
    tieWidthMm: null,
  });
  assert(
    r.category === 'extra-long' || r.category === 'extra-extra-long',
    `tall expected XL+, got ${r.category}`,
  );
  assert(r.extraLongSuggested, 'extra long suggested');
}

// Test 3 — shorter person
{
  const r = estimateTieLength({
    heightMm: 1600,
    collarSize: 'small',
    customNeckMm: null,
    knot: 'four-in-hand',
    tipPosition: 'middle-buckle',
    tipOffsetMm: 0,
    showAdvanced: false,
    collarToWaistMm: null,
    fabricThickness: 'medium',
    tieWidthMm: null,
  });
  assert(
    r.category === 'shorter' || r.category === 'standard',
    `short expected shorter/standard got ${r.category}`,
  );
  assert(categoryFromHeight(1600) === 'shorter', 'height cat');
}

// Test 4 — knot comparison: full windsor score ≥ half ≥ four
{
  const base = {
    heightMm: 1750,
    collarSize: 'average' as const,
    customNeckMm: null,
    tipPosition: 'middle-buckle' as const,
    tipOffsetMm: 0,
    showAdvanced: false,
    collarToWaistMm: null,
    fabricThickness: 'medium' as const,
    tieWidthMm: null,
  };
  assert(getKnotAllowance('full-windsor') > getKnotAllowance('half-windsor'), 'knot order');
  assert(getKnotAllowance('half-windsor') > getKnotAllowance('four-in-hand'), 'knot order2');
  const a = estimateTieLength({ ...base, knot: 'four-in-hand' });
  const b = estimateTieLength({ ...base, knot: 'full-windsor' });
  // Full windsor should not recommend a shorter category than four-in-hand
  const order = ['shorter', 'standard', 'extra-long', 'extra-extra-long'];
  assert(
    order.indexOf(b.category) >= order.indexOf(a.category),
    'windsor not shorter than FIH',
  );
}

// Test 5 — custom collar
{
  const r = estimateTieLength({
    heightMm: 1750,
    collarSize: 'custom',
    customNeckMm: 420,
    knot: 'four-in-hand',
    tipPosition: 'middle-buckle',
    tipOffsetMm: 0,
    showAdvanced: false,
    collarToWaistMm: null,
    fabricThickness: 'medium',
    tieWidthMm: null,
  });
  assert(r.neckMm === 420, 'custom neck');
  assert(r.category === 'standard' || r.category === 'extra-long', 'custom ok');
}

// Test 6 — negative height
{
  const input = createEmptyInput();
  input.height = '-175';
  const v = validateTieLengthInputs(input);
  assert(v.result == null, 'no result');
  assert(!!v.errors.height, 'height error');
}

// Test 7 — missing height
{
  const input = createEmptyInput();
  input.height = '';
  const v = validateTieLengthInputs(input);
  assert(v.result == null && !!v.errors.height, 'required height');
}

// Test 8 — 58 in = 147.32 cm
{
  assert(approx(convertLength(58, 'in', 'cm'), 147.32, 1e-9), '58in');
  assert(approx(58 * MM_PER_INCH / MM_PER_CM, 147.32, 1e-9), '58in const');
}

// Test 9 — 62 in = 157.48 cm
{
  assert(approx(convertLength(62, 'in', 'cm'), 157.48, 1e-9), '62in');
}

// Test 10 — 5 ft 10 in = 177.8 cm
{
  const mm = feetAndInchesToMm(5, 10);
  assert(approx(mm / MM_PER_CM, 177.8, 1e-9), '5ft10');
}

// Test 11 — advanced measurements
{
  const r = estimateTieLength({
    heightMm: 1750,
    collarSize: 'average',
    customNeckMm: null,
    knot: 'four-in-hand',
    tipPosition: 'middle-buckle',
    tipOffsetMm: 0,
    showAdvanced: true,
    collarToWaistMm: 550,
    fabricThickness: 'medium',
    tieWidthMm: 80,
  });
  assert(r.estimateMethod === 'measurement-based', 'measured');
  assert(r.measuredEstimateMm != null && r.measuredEstimateMm > 0, 'L');
  const L = calculateMeasuredTieLength({
    collarToWaistMm: 550,
    neckMm: 395,
    knot: 'four-in-hand',
    tipPosition: 'middle-buckle',
    tipOffsetMm: 0,
    fabricThickness: 'medium',
    tieWidthMm: 80,
  });
  // 2*550 + 395 + 80 + 0 = 1575
  assert(approx(L, 1575, 1), `measured L=${L}`);
}

// Test 12 — tip position changes score directionally
{
  const base = {
    heightMm: 1750,
    collarSize: 'average' as const,
    customNeckMm: null,
    knot: 'four-in-hand' as const,
    tipOffsetMm: 0,
    showAdvanced: false,
    collarToWaistMm: null,
    fabricThickness: 'medium' as const,
    tieWidthMm: null,
  };
  const top = estimateTieLength({ ...base, tipPosition: 'top-buckle' });
  const bot = estimateTieLength({ ...base, tipPosition: 'bottom-buckle' });
  // Bottom needs slightly more front length → not a shorter category than top
  const order = ['shorter', 'standard', 'extra-long', 'extra-extra-long'];
  assert(
    order.indexOf(bot.category) >= order.indexOf(top.category),
    'bottom tip >= top tip category',
  );
}

// Test 13 — clear blank
{
  const blank = { ...createEmptyInput(), height: '', customNeck: '' };
  blank.collarSize = 'average';
  const v = validateTieLengthInputs(blank);
  assert(v.result == null, 'blank no result');
}

// Test 14 — defaults validate
{
  const v = validateTieLengthInputs(createEmptyInput());
  assert(v.result != null, 'defaults ok');
  assert(v.result!.category === 'standard', 'default standard');
}

// Score mapper sanity
{
  assert(getTieCategoryFromScore(1400) === 'shorter', 'score short');
  assert(getTieCategoryFromScore(1475) === 'standard', 'score std');
  assert(getTieCategoryFromScore(1570) === 'extra-long', 'score xl');
  assert(getTieCategoryFromScore(1660) === 'extra-extra-long', 'score xxl');
}

// Unit drift: cm → in → mm → cm
{
  const start = 175;
  const a = convertLength(start, 'cm', 'in');
  const b = convertLength(a, 'in', 'mm');
  const c = convertLength(b, 'mm', 'cm');
  assert(approx(c, start, 1e-9), 'no drift');
  assert(approx(convertLengthToMm(1, 'in'), MM_PER_INCH), 'inch');
}

{
  const example = estimateTieLength(WORKED_EXAMPLE.inputs);
  assert(example.estimateMethod === WORKED_EXAMPLE.outputs.estimateMethod, 'method');
  assert(example.category === WORKED_EXAMPLE.outputs.category, 'category');
  assert(example.recommendedMinMm === WORKED_EXAMPLE.outputs.recommendedMinMm, 'min');
  assert(example.recommendedMaxMm === WORKED_EXAMPLE.outputs.recommendedMaxMm, 'max');
  assert(example.neckMm === WORKED_EXAMPLE.outputs.neckMm, 'neck');
  assert(example.knotAllowanceMm === WORKED_EXAMPLE.outputs.knotAllowanceMm, 'knot');
  assert(example.standardCompatible === WORKED_EXAMPLE.outputs.standardCompatible, 'compat');
  assert(example.explanation === WORKED_EXAMPLE.outputs.explanation, 'explanation');
}

console.log('tie-length calculation.test.ts: ok');

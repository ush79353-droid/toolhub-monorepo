/**
 * Shoe Size Conversion — assert-based self-check.
 * Run: npx tsx src/tools/calculators/shoe-size-conversion/calculation.test.ts
 */

import {
  MM_PER_CM,
  MM_PER_INCH,
  convertLengthToMm,
  convertMmToLength,
  convertShoeSize,
  findAdultBySystem,
  findChildBySystem,
} from './calculation';
import { createEmptyInput } from './types';
import { validateShoeSizeInputs, withCategory } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

function assert(cond: boolean, msg: string): void {
  if (!cond) throw new Error(msg);
}

function approx(a: number, b: number, eps = 1e-6): boolean {
  return Math.abs(a - b) <= eps;
}

// Test 1 — Adult category default
{
  const v = validateShoeSizeInputs(createEmptyInput());
  assert(v.result?.category === 'adult', 'adult default');
  assert(v.result?.adult != null, 'adult sizes');
}

// Test 2 — Child category
{
  const child = withCategory(createEmptyInput(), 'child');
  const v = validateShoeSizeInputs(child);
  assert(v.result?.category === 'child', 'child category');
  assert(v.result?.child != null, 'child sizes');
}

// Test 3 — US Men's 9
{
  const r = convertShoeSize({
    category: 'adult',
    sourceSystem: 'us-men',
    sourceValue: 9,
  });
  assert(r != null && r.adult != null, 'US men 9');
  assert(r!.adult!.usMen === 9, 'us men 9');
  assert(r!.adult!.uk === 8.5, 'UK 8.5');
  assert(r!.adult!.eu === 42, 'EU 42');
  assert(r!.adult!.jpCm === 27, 'JP 27');
  assert(r!.adult!.usWomen === 10.5, 'US women 10.5');
  assert(r!.footLengthMm === 270, '270 mm');
}

// Test 4 — US Women's 8
{
  const r = convertShoeSize({
    category: 'adult',
    sourceSystem: 'us-women',
    sourceValue: 8,
  });
  assert(r != null && r.adult != null, 'US women 8');
  assert(r!.adult!.usWomen === 8, 'us women');
  assert(r!.adult!.usMen === 6.5, 'us men 6.5');
}

// Test 5 — EU 42
{
  const r = convertShoeSize({
    category: 'adult',
    sourceSystem: 'eu',
    sourceValue: 42,
  });
  assert(r != null && r.adult!.eu === 42, 'EU 42');
  assert(r!.adult!.usMen === 9, '→ US men 9');
}

// Test 6 — UK 8
{
  const r = convertShoeSize({
    category: 'adult',
    sourceSystem: 'uk',
    sourceValue: 8,
  });
  assert(r != null && r.adult!.uk === 8, 'UK 8');
  assert(r!.adult!.usMen === 8.5, '→ US men 8.5');
}

// Test 7 — Foot length 260 mm → 26 cm
assert(approx(convertMmToLength(260, 'cm'), 26), '260 mm = 26 cm');

// Test 8 — 260 mm → inches
assert(
  approx(convertMmToLength(260, 'in'), 260 / MM_PER_INCH, 1e-9),
  '260 mm → in',
);
assert(approx(260 / MM_PER_INCH, 10.236, 0.01), '~10.24 in');

// Test 9 — Bidirectional EU ↔ US men
{
  const fromEu = convertShoeSize({
    category: 'adult',
    sourceSystem: 'eu',
    sourceValue: 42,
  });
  const back = convertShoeSize({
    category: 'adult',
    sourceSystem: 'us-men',
    sourceValue: fromEu!.adult!.usMen,
  });
  assert(back!.adult!.eu === 42, 'round-trip EU');
}

// Test 10 — No drift: same chart foot for chained sources
{
  const a = findAdultBySystem('us-men', 9)!;
  const b = findAdultBySystem('jp-cm', a.entry.jpCm)!;
  assert(a.entry.footLengthMm === b.entry.footLengthMm, 'no drift');
}

// Test 11 — Invalid negative
{
  const input = createEmptyInput();
  input.sourceValue = '-5';
  const v = validateShoeSizeInputs(input);
  assert(v.result == null && !!v.errors.sourceValue, 'neg size');
}

// Test 12 — Unsupported size
{
  const input = createEmptyInput();
  input.sourceValue = '99';
  const v = validateShoeSizeInputs(input);
  assert(v.result == null && !!v.errors.sourceValue, 'out of range');
}

// Child US lookup
{
  const r = convertShoeSize({
    category: 'child',
    sourceSystem: 'us-child',
    sourceValue: 10,
  });
  assert(r != null && r.child != null, 'child US 10');
  assert(r!.child!.usChild === 10, 'us 10');
}

// Foot length as source
{
  const r = convertShoeSize({
    category: 'adult',
    sourceSystem: 'foot-mm',
    sourceValue: 260,
  });
  assert(r != null && r.footLengthMm === 260, 'foot 260');
  assert(r!.adult!.usMen === 8, '≈ US men 8');
}

assert(approx(convertLengthToMm(26, 'cm'), 260), '26 cm = 260 mm');
assert(approx(convertLengthToMm(1, 'in'), MM_PER_INCH), '1 in');

// Child by foot
{
  const c = findChildBySystem('foot-cm', 17)!;
  assert(c.entry.footLengthMm === 170, 'child 17 cm');
}

{
  const example = convertShoeSize({ ...WORKED_EXAMPLE.inputs });
  assert(example != null && example.adult != null, 'worked example');
  assert(example!.footLengthMm === WORKED_EXAMPLE.outputs.footLengthMm, 'foot mm');
  assert(example!.adult!.usMen === WORKED_EXAMPLE.outputs.usMen, 'us men');
  assert(example!.adult!.usWomen === WORKED_EXAMPLE.outputs.usWomen, 'us women');
  assert(example!.adult!.uk === WORKED_EXAMPLE.outputs.uk, 'uk');
  assert(example!.adult!.eu === WORKED_EXAMPLE.outputs.eu, 'eu');
  assert(example!.adult!.jpCm === WORKED_EXAMPLE.outputs.jpCm, 'jp');
}

console.log('shoe-size-conversion calculation.test.ts: ok');

/**
 * Sock Size Calculator — assert-based self-check.
 * Run: npx tsx src/tools/calculators/sock-size/calculation.test.ts
 */

import {
  MM_PER_INCH,
  calculateSockSize,
  convertMmToLength,
  convertLengthToMm,
} from './calculation';
import { createEmptyInput } from './types';
import {
  validateSockSizeInputs,
  withCategory,
  withGender,
} from './validation';
import { WORKED_EXAMPLE } from './worked-example';

function assert(cond: boolean, msg: string): void {
  if (!cond) throw new Error(msg);
}

function approx(a: number, b: number, eps = 1e-6): boolean {
  return Math.abs(a - b) <= eps;
}

// Test 1 — Adult default
{
  const v = validateSockSizeInputs(createEmptyInput());
  assert(v.result?.category === 'adult', 'adult');
  assert(v.result?.adultGender === 'woman', 'woman default');
}

// Test 2 — Child
{
  const v = validateSockSizeInputs(withCategory(createEmptyInput(), 'child'));
  assert(v.result?.category === 'child', 'child');
  assert(v.result?.adultGender == null, 'no gender');
}

// Test 3 — Woman
{
  const r = calculateSockSize({
    category: 'adult',
    adultGender: 'woman',
    sourceSystem: 'us',
    sourceValue: 8,
  });
  assert(r != null, 'woman US 8');
  assert(r!.recommendedSock === '8–10' || r!.recommendedSock === '9–11', 'sock mid');
  // US 8 is in 8–10 (tighter than overlapping 9–11? 8 is only in 8–10 and 6–8)
  assert(r!.recommendedSock === '8–10', `got ${r!.recommendedSock}`);
  assert(r!.generalSize === 'M', 'M');
}

// Test 4 — Man
{
  const r = calculateSockSize({
    category: 'adult',
    adultGender: 'man',
    sourceSystem: 'us',
    sourceValue: 10,
  });
  assert(r != null, 'man US 10');
  // Overlaps 8–10, 9–11, 10–13 — tightest containing wins among matches
  assert(
    ['8–10', '9–11', '10–13'].includes(r!.recommendedSock),
    `man sock ${r!.recommendedSock}`,
  );
}

// Test 5 — US woman 8 sock
{
  const v = validateSockSizeInputs(createEmptyInput());
  assert(v.result!.recommendedSock === '8–10', 'default 8 → 8–10');
}

// Test 6 — UK input woman
{
  const r = calculateSockSize({
    category: 'adult',
    adultGender: 'woman',
    sourceSystem: 'uk',
    sourceValue: 6,
  });
  assert(r != null && r.ukShoe != null, 'uk sync');
}

// Test 7 — EU
{
  const r = calculateSockSize({
    category: 'adult',
    adultGender: 'man',
    sourceSystem: 'eu',
    sourceValue: 42,
  });
  assert(r != null, 'eu 42');
  assert(r!.usShoe === 9, '≈ US men 9');
}

// Test 8 — Foot 250 mm → 25 cm
assert(approx(convertMmToLength(250, 'cm'), 25), '250→25 cm');

// Test 9 — 254 mm → 10 in
assert(approx(convertMmToLength(254, 'in'), 10, 1e-9), '254 mm = 10 in');
assert(approx(254 / MM_PER_INCH, 10, 1e-9), 'inch const');

// Test 10 — Bidirectional EU→US present
{
  const r = calculateSockSize({
    category: 'adult',
    adultGender: 'woman',
    sourceSystem: 'eu',
    sourceValue: 39,
  });
  assert(r != null && r.usShoe != null && r.ukShoe != null, 'sync fields');
}

// Test 11 — Negative
{
  const input = createEmptyInput();
  input.sourceValue = '-3';
  const v = validateSockSizeInputs(input);
  assert(v.result == null && !!v.errors.sourceValue, 'neg');
}

// Test 12 — Unsupported
{
  const input = createEmptyInput();
  input.sourceValue = '99';
  const v = validateSockSizeInputs(input);
  assert(v.result == null && !!v.errors.sourceValue, 'oor');
}

// Test 13 — Category switch
{
  const a = withCategory(createEmptyInput(), 'child');
  const b = withCategory(a, 'adult');
  assert(b.category === 'adult', 'back to adult');
  assert(validateSockSizeInputs(a).result?.category === 'child', 'child ok');
}

// Test 14 — Gender switch
{
  const m = withGender(createEmptyInput(), 'man');
  const v = validateSockSizeInputs(m);
  assert(v.result?.adultGender === 'man', 'man');
  assert(v.result!.recommendedSock === '8–10' || v.result!.recommendedSock === '9–11' || v.result!.recommendedSock === '10–13', 'man sock');
}

// Foot as source
{
  const r = calculateSockSize({
    category: 'adult',
    adultGender: 'woman',
    sourceSystem: 'foot-cm',
    sourceValue: 25,
  });
  assert(r != null, '25 cm foot');
  assert(approx(r!.footLengthMm, 250), '250 mm');
}

assert(approx(convertLengthToMm(10, 'in'), 254), '10 in');

// Child sock
{
  const r = calculateSockSize({
    category: 'child',
    adultGender: 'woman',
    sourceSystem: 'us',
    sourceValue: 10,
  });
  assert(r != null && r.recommendedSock.length > 0, 'child sock');
}

{
  const r = calculateSockSize({ ...WORKED_EXAMPLE.inputs });
  assert(r != null, 'worked example');
  assert(
    r!.recommendedSock === WORKED_EXAMPLE.outputs.recommendedSock,
    'sock',
  );
  assert(r!.generalSize === WORKED_EXAMPLE.outputs.generalSize, 'general');
  assert(
    approx(r!.footLengthMm, WORKED_EXAMPLE.outputs.footLengthMm),
    'foot mm',
  );
  assert(r!.usShoe === WORKED_EXAMPLE.outputs.usShoe, 'us');
  assert(r!.ukShoe === WORKED_EXAMPLE.outputs.ukShoe, 'uk');
  assert(
    approx(r!.euShoe!, WORKED_EXAMPLE.outputs.euShoe),
    'eu',
  );
}

console.log('sock-size calculation.test.ts: ok');

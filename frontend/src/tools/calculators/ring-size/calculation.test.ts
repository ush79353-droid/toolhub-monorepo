/**
 * Ring Size Converter — assert-based self-check.
 * Run: npx tsx src/tools/calculators/ring-size/calculation.test.ts
 */

import {
  MM_PER_INCH,
  calculateFromDiameterMm,
  calculateFromKnownSize,
  circumferenceToDiameter,
  convertLengthToMm,
  convertMmToLength,
  diameterToCircumference,
  findEntryBySystemSize,
} from './calculation';
import { createEmptyInput } from './types';
import { validateRingMeasurement } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

function assert(cond: boolean, msg: string): void {
  if (!cond) throw new Error(msg);
}

function approx(a: number, b: number, eps = 1e-4): boolean {
  return Math.abs(a - b) <= eps;
}

// Test 1: Diameter → circumference
assert(approx(diameterToCircumference(18), 18 * Math.PI, 1e-9), 'C=πD');
assert(approx(diameterToCircumference(18), 56.54866776, 1e-5), '~56.55');

// Test 2: Circumference → diameter
assert(approx(circumferenceToDiameter(62.83185307), 20, 1e-5), 'D≈20');

// Test 3: mm → cm
assert(approx(convertMmToLength(18, 'cm'), 1.8), '1.8 cm');

// Test 4: in → mm
assert(approx(convertLengthToMm(1, 'in'), MM_PER_INCH), '25.4 mm');

// Test 5: US → UK (chart)
{
  const r = calculateFromKnownSize('us-ca', '7');
  assert(r != null && r.ukAustralia === 'N½', 'US7 → UK N½');
}

// Test 6: US → EU
{
  const r = calculateFromKnownSize('us-ca', '7');
  assert(r != null && r.europeanISO != null, 'US7 has EU');
  assert(r!.europeanISO === String(Math.round(Math.PI * 17.35)), 'EU ≈ circ');
}

// Test 7: Japanese
{
  const r = calculateFromKnownSize('jp', '14');
  assert(r != null && r.usCanada === '7', 'JP14 → US7');
}

// Test 8: Bidirectional US → UK → US
{
  const a = calculateFromKnownSize('us-ca', '8');
  assert(a != null, 'US8');
  const uk = a!.ukAustralia!;
  const back = findEntryBySystemSize('uk-au', uk);
  assert(back != null && back.entry.usCanada === '8', 'UK back to US8');
}

// Test 9: Invalid diameter
{
  const input = createEmptyInput();
  input.mode = 'diameter';
  input.diameter = '-10';
  const v = validateRingMeasurement(input);
  assert(v.result == null && !!v.errors.diameter, 'neg dia');
}

// Test 10: Zero circumference
{
  const input = createEmptyInput();
  input.mode = 'circumference';
  input.circumference = '0';
  const v = validateRingMeasurement(input);
  assert(v.result == null && !!v.errors.circumference, 'zero circ');
}

{
  const r = calculateFromDiameterMm(17.35);
  assert(r != null && r.usCanada === '7', '17.35 → US7');
}

{
  const v = validateRingMeasurement(createEmptyInput());
  assert(v.result != null, 'defaults');
}

{
  const actual = calculateFromKnownSize(
    WORKED_EXAMPLE.inputs.system,
    WORKED_EXAMPLE.inputs.size,
  );
  assert(actual != null, 'WORKED_EXAMPLE result');
  assert(
    Math.abs(actual!.insideDiameterMm - WORKED_EXAMPLE.outputs.insideDiameterMm) < 1e-6,
    'WE diameter',
  );
  assert(
    Math.abs(
      actual!.insideCircumferenceMm - WORKED_EXAMPLE.outputs.insideCircumferenceMm,
    ) < 1e-6,
    'WE circ',
  );
  assert(actual!.usCanada === WORKED_EXAMPLE.outputs.usCanada, 'WE us');
  assert(actual!.ukAustralia === WORKED_EXAMPLE.outputs.ukAustralia, 'WE uk');
  assert(actual!.europeanISO === WORKED_EXAMPLE.outputs.europeanISO, 'WE eu');
  assert(actual!.japanese === WORKED_EXAMPLE.outputs.japanese, 'WE jp');
}

console.log('ring-size calculation.test.ts: ok');

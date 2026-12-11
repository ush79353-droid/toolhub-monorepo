import assert from 'node:assert/strict';
import {
  KNUTS_PER_GALLEON,
  KNUTS_PER_SICKLE,
  SICKLES_PER_GALLEON,
  calculateFromDenomination,
  calculateFromParts,
  formatApproxDecimal,
  formatExactRational,
  normalizeFromKnuts,
  totalKnutsFromParts,
} from './calculation';
import { createEmptyInput } from './types';
import { evaluateHarryPotterCurrency } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

assert.equal(SICKLES_PER_GALLEON, 17n);
assert.equal(KNUTS_PER_SICKLE, 29n);
assert.equal(KNUTS_PER_GALLEON, 493n);
assert.equal(17n * 29n, 493n);

assert.equal(totalKnutsFromParts(1n, 0n, 0n), 493n);
assert.equal(totalKnutsFromParts(0n, 1n, 0n), 29n);
assert.equal(totalKnutsFromParts(2n, 0n, 0n), 986n);
assert.equal(totalKnutsFromParts(0n, 3n, 0n), 87n);

assert.deepEqual(normalizeFromKnuts(493n), {
  galleons: 1n,
  sickles: 0n,
  knuts: 0n,
});
assert.deepEqual(normalizeFromKnuts(29n), {
  galleons: 0n,
  sickles: 1n,
  knuts: 0n,
});
assert.deepEqual(normalizeFromKnuts(17n * 29n), {
  galleons: 1n,
  sickles: 0n,
  knuts: 0n,
});
assert.deepEqual(normalizeFromKnuts(986n), {
  galleons: 2n,
  sickles: 0n,
  knuts: 0n,
});

// 2G 5S 10K = 1141
{
  const r = calculateFromParts(2n, 5n, 10n);
  assert.equal(r.totalKnuts, 1141n);
  assert.deepEqual(r.normalized, {
    galleons: 2n,
    sickles: 5n,
    knuts: 10n,
  });
}

// 35S + 60K = 1075 → 2G 3S 2K
{
  const r = calculateFromParts(0n, 35n, 60n);
  assert.equal(r.totalKnuts, 1075n);
  assert.deepEqual(r.normalized, {
    galleons: 2n,
    sickles: 3n,
    knuts: 2n,
  });
}

// Round-trip
{
  const parts = normalizeFromKnuts(12345n);
  assert.equal(
    totalKnutsFromParts(parts.galleons, parts.sickles, parts.knuts),
    12345n
  );
  assert.ok(parts.sickles < 17n);
  assert.ok(parts.knuts < 29n);
}

// From denomination
assert.equal(calculateFromDenomination(1n, 'galleons').totalKnuts, 493n);
assert.equal(calculateFromDenomination(10n, 'galleons').normalized.galleons, 10n);
assert.equal(
  calculateFromDenomination(10n, 'galleons').totalKnuts,
  4930n
);

// Exact / approx fractions
assert.equal(formatExactRational(1n, 17n), '1/17');
assert.equal(formatExactRational(29n, 29n), '1');
assert.equal(formatApproxDecimal(1n, 17n, 6), '0.058824');
assert.equal(formatApproxDecimal(1n, 29n, 6), '0.034483');
assert.equal(formatApproxDecimal(1n, 493n, 6), '0.002028');

// Zero
assert.equal(calculateFromParts(0n, 0n, 0n).totalKnuts, 0n);

// Large bigint
{
  const big = 10n ** 24n;
  const r = calculateFromDenomination(big, 'knuts');
  assert.equal(r.totalKnuts, big);
  assert.equal(
    totalKnutsFromParts(
      r.normalized.galleons,
      r.normalized.sickles,
      r.normalized.knuts
    ),
    big
  );
}

// Evaluate defaults
{
  const { result, errors } = evaluateHarryPotterCurrency(createEmptyInput());
  assert.equal(errors.galleons, undefined);
  assert.ok(result);
  assert.equal(result!.totalKnuts, 1141n);
}

// Invalid
{
  const input = createEmptyInput();
  input.galleons = '-1';
  assert.ok(evaluateHarryPotterCurrency(input).errors.galleons);
}
{
  const input = createEmptyInput();
  input.sickles = '1.5';
  assert.ok(evaluateHarryPotterCurrency(input).errors.sickles);
}
{
  const input = createEmptyInput();
  input.mode = 'fromDenomination';
  input.fromAmount = '';
  assert.equal(evaluateHarryPotterCurrency(input).result, null);
}

{
  const r = calculateFromParts(
    WORKED_EXAMPLE.inputs.galleons,
    WORKED_EXAMPLE.inputs.sickles,
    WORKED_EXAMPLE.inputs.knuts,
  );
  assert.equal(r.totalKnuts, WORKED_EXAMPLE.outputs.totalKnuts);
  assert.equal(r.normalized.galleons, WORKED_EXAMPLE.outputs.normalizedGalleons);
  assert.equal(r.normalized.sickles, WORKED_EXAMPLE.outputs.normalizedSickles);
  assert.equal(r.normalized.knuts, WORKED_EXAMPLE.outputs.normalizedKnuts);
  assert.equal(r.totalSicklesExact, WORKED_EXAMPLE.outputs.totalSicklesExact);
  assert.equal(r.totalGalleonsExact, WORKED_EXAMPLE.outputs.totalGalleonsExact);
  assert.equal(r.totalSicklesApprox, WORKED_EXAMPLE.outputs.totalSicklesApprox);
  assert.equal(r.totalGalleonsApprox, WORKED_EXAMPLE.outputs.totalGalleonsApprox);
  assert.equal(r.displayNormalized, WORKED_EXAMPLE.outputs.displayNormalized);
}

console.log('harry-potter-currency calculation.test.ts: ok');

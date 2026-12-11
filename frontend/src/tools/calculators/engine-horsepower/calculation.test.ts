import assert from 'node:assert/strict';
import {
  calculateEtHorsepower,
  calculateHorsepowerFromET,
  calculateHorsepowerFromTrapSpeed,
  calculateTrapHorsepower,
  convertSpeedToMph,
  convertTimeToSeconds,
  convertWeightToPounds,
  formatHp,
} from './calculation';
import { evaluateEt, evaluateTrap } from './validation';
import {
  createBlankEtInput,
  createBlankTrapInput,
  createDefaultEtInput,
  createDefaultTrapInput,
} from './types';
import { WORKED_EXAMPLE } from './worked-example';

function nearly(a: number, b: number, eps = 1e-6) {
  assert.ok(Math.abs(a - b) <= eps, `${a} ≈ ${b}`);
}

// TEST 1 — ET: 5000 lb, 20 s → ≈123 HP
{
  const hp = calculateHorsepowerFromET(5000, 20);
  nearly(hp, 5000 / (20 / 5.825) ** 3);
  assert.ok(Math.abs(hp - 123) < 2);

  const r = calculateEtHorsepower({
    weight: 5000,
    weightUnit: 'lb',
    et: 20,
    timeUnit: 's',
  });
  nearly(r.horsepower, hp);
}

// TEST 2 — Trap: 5000 lb, 70 mph → ≈134 HP
{
  const hp = calculateHorsepowerFromTrapSpeed(5000, 70);
  nearly(hp, 5000 * (70 / 234) ** 3);
  assert.ok(Math.abs(hp - 134) < 2);

  const r = calculateTrapHorsepower({
    weight: 5000,
    weightUnit: 'lb',
    speed: 70,
    speedUnit: 'mph',
  });
  nearly(r.horsepower, hp);
}

// TEST 3 — Weight conversions
{
  nearly(convertWeightToPounds(1, 'lb'), 1);
  nearly(convertWeightToPounds(1, 'kg'), 2.2046226218);
  nearly(convertWeightToPounds(1, 't'), 2204.6226218);
  nearly(convertWeightToPounds(1, 'st'), 14);
}

// TEST 4 — Time conversions
{
  nearly(convertTimeToSeconds(1, 's'), 1);
  nearly(convertTimeToSeconds(1000, 'ms'), 1);
  nearly(convertTimeToSeconds(1, 'min'), 60);
}

// TEST 5 — Speed conversions
{
  nearly(convertSpeedToMph(1, 'mph'), 1);
  nearly(convertSpeedToMph(1, 'kmh'), 0.6213711922);
  nearly(convertSpeedToMph(1, 'ms'), 2.2369362921);
  nearly(convertSpeedToMph(1, 'fts'), 0.6818181818);
}

// TEST 6 — Unit equivalence (ET)
{
  const a = calculateEtHorsepower({
    weight: 5000,
    weightUnit: 'lb',
    et: 20,
    timeUnit: 's',
  });
  const b = calculateEtHorsepower({
    weight: convertWeightToPounds(5000, 'lb') / 2.2046226218,
    weightUnit: 'kg',
    et: 20000,
    timeUnit: 'ms',
  });
  nearly(a.horsepower, b.horsepower, 1e-4);
}

// TEST 7 — Validation
{
  const blank = evaluateEt(createBlankEtInput());
  assert.equal(blank.result, null);

  const zero = evaluateEt({ ...createDefaultEtInput(), weight: '0' });
  assert.equal(zero.result, null);

  const neg = evaluateTrap({ ...createDefaultTrapInput(), speed: '-1' });
  assert.equal(neg.result, null);

  const okEt = evaluateEt(createDefaultEtInput());
  assert.ok(okEt.result);
  assert.ok(Math.abs(okEt.result!.horsepower - 123) < 2);

  const okTrap = evaluateTrap(createDefaultTrapInput());
  assert.ok(okTrap.result);
  assert.ok(Math.abs(okTrap.result!.horsepower - 134) < 2);

  const missingSpeed = evaluateTrap({
    ...createBlankTrapInput(),
    weight: '5000',
  });
  assert.equal(missingSpeed.result, null);
  assert.match(missingSpeed.errors.speed ?? '', /trap speed/i);
}

{
  const hp = calculateHorsepowerFromET(
    WORKED_EXAMPLE.inputs.weightLb,
    WORKED_EXAMPLE.inputs.etSeconds,
  );
  assert.ok(Math.abs(hp - WORKED_EXAMPLE.outputs.horsepower) < 1e-6);
  assert.equal(formatHp(hp), WORKED_EXAMPLE.outputs.display);
  const r = calculateEtHorsepower({
    weight: WORKED_EXAMPLE.inputs.weightLb,
    weightUnit: 'lb',
    et: WORKED_EXAMPLE.inputs.etSeconds,
    timeUnit: 's',
  });
  assert.equal(r.summaryText, WORKED_EXAMPLE.outputs.summaryText);
}

console.log('engine-horsepower calculation.test.ts: ok');

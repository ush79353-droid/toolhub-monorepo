/**
 * Run: cd frontend && npx tsx src/tools/calculators/ideal-weight/calculation.test.ts
 */
import assert from 'node:assert/strict';
import {
  calculateIdealWeight,
  ibwKg,
  inchesOverFiveFeet,
  metersToInches,
  heightToMeters,
} from './calculation';
import { createDefaultInput } from './types';
import { validateIdealWeightInput } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

const femaleDevine = {
  id: 'devine' as const,
  label: 'Devine',
  maleBase: 50,
  malePerInch: 2.3,
  femaleBase: 45.5,
  femalePerInch: 2.3,
};

{
  // Female 167 cm → Devine ≈ 58.73 kg (matches tidal-volume fixture)
  const inches = metersToInches(heightToMeters(167, 'cm'));
  const delta = inchesOverFiveFeet(inches);
  const kg = ibwKg(femaleDevine, 'female', delta);
  // 167 cm → 167/2.54 in; Devine ♀ 45.5 + 2.3×(in−60) ≈ 58.7205 kg
  assert.ok(Math.abs(kg - 58.72047244094488) < 1e-9, `devine ${kg}`);

  const r = calculateIdealWeight({
    sex: 'female',
    heightText: '167',
    heightUnit: 'cm',
    weightText: '',
    weightUnit: 'kg',
  });
  const d = r.estimates.find((e) => e.id === 'devine');
  assert.ok(d != null && Math.abs(d.kg - kg) < 1e-12, 'wired');
  assert.equal(r.estimates.length, 4);
}

{
  // Current weight does not change IBW kg
  const a = calculateIdealWeight({
    sex: 'male',
    heightText: '180',
    heightUnit: 'cm',
    weightText: '',
    weightUnit: 'kg',
  });
  const b = calculateIdealWeight({
    sex: 'male',
    heightText: '180',
    heightUnit: 'cm',
    weightText: '120',
    weightUnit: 'kg',
  });
  assert.ok(
    a.estimates.every(
      (e, i) => Math.abs(e.kg - b.estimates[i]!.kg) < 1e-12,
    ),
    'weight invariant',
  );
  assert.ok(b.estimates[0]!.formattedDisplay.includes('vs current'), 'compare');
}

{
  // Below 5 ft still computes with flag
  const r = calculateIdealWeight({
    sex: 'female',
    heightText: '140',
    heightUnit: 'cm',
    weightText: '',
    weightUnit: 'kg',
  });
  assert.ok(r.belowFiveFeet, 'below');
  assert.equal(r.estimates.length, 4);
}

{
  const v = validateIdealWeightInput(createDefaultInput());
  assert.ok(v.result != null && v.result.estimates.length === 0, 'blank');
}

{
  const example = calculateIdealWeight(WORKED_EXAMPLE.inputs);
  assert.equal(example.heightCm, WORKED_EXAMPLE.outputs.heightCm);
  assert.ok(
    Math.abs(example.heightInches! - WORKED_EXAMPLE.outputs.heightInches) < 1e-6,
  );
  assert.ok(
    Math.abs(
      example.inchesOverFiveFeet! - WORKED_EXAMPLE.outputs.inchesOverFiveFeet,
    ) < 1e-6,
  );
  assert.equal(example.belowFiveFeet, WORKED_EXAMPLE.outputs.belowFiveFeet);
  assert.equal(example.estimates.length, WORKED_EXAMPLE.outputs.estimates.length);
  for (let i = 0; i < WORKED_EXAMPLE.outputs.estimates.length; i++) {
    const actual = example.estimates[i]!;
    const expected = WORKED_EXAMPLE.outputs.estimates[i]!;
    assert.equal(actual.id, expected.id);
    assert.ok(Math.abs(actual.kg - expected.kg) < 1e-6);
    assert.equal(actual.formattedKg, expected.formattedKg);
    assert.equal(actual.formattedDisplay, expected.formattedDisplay);
  }
}

console.log('ideal-weight calculation.test.ts: ok');

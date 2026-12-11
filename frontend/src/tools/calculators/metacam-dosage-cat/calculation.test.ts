import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { calculateCatMetacam } from './calculation';
import { WORKED_EXAMPLE } from './worked-example';

describe('cat Metacam dosage', () => {
  it('post-op 5 kg → 1.0005 mg / 0.50025 mL; later 0.25 mg / 15 drops', () => {
    const r = calculateCatMetacam({ weightKg: 5, indication: 'postOp' });
    assert.equal(r.firstDayMg, 1.0005);
    assert.equal(r.firstDayMl, 0.5003); // rounded 4 dp: 1.0005/2 = 0.50025 → 0.5003
    assert.equal(r.laterMg, 0.25);
    assert.equal(r.laterDrops, 15);
  });

  it('chronic uses 0.1 mg/kg day 1', () => {
    const r = calculateCatMetacam({ weightKg: 4, indication: 'chronicMs' });
    assert.equal(r.firstDayMg, 0.4);
    assert.equal(r.firstDayMl, 0.2);
    assert.equal(r.laterMg, 0.2);
    assert.equal(r.laterDrops, 12);
  });

  it('rejects non-positive weight', () => {
    assert.throws(() =>
      calculateCatMetacam({ weightKg: 0, indication: 'acuteMs' }),
    );
  });
});

const example = calculateCatMetacam({
  weightKg: WORKED_EXAMPLE.inputs.weightKg,
  indication: WORKED_EXAMPLE.inputs.indication,
});
assert.equal(example.weightKg, WORKED_EXAMPLE.outputs.weightKg);
assert.ok(
  Math.abs(example.indicationMgPerKg - WORKED_EXAMPLE.outputs.indicationMgPerKg) < 1e-6,
);
assert.ok(Math.abs(example.firstDayMg - WORKED_EXAMPLE.outputs.firstDayMg) < 1e-6);
assert.ok(Math.abs(example.firstDayMl - WORKED_EXAMPLE.outputs.firstDayMl) < 1e-6);
assert.ok(Math.abs(example.laterMg - WORKED_EXAMPLE.outputs.laterMg) < 1e-6);
assert.ok(Math.abs(example.laterDrops - WORKED_EXAMPLE.outputs.laterDrops) < 1e-6);
assert.equal(example.interpretation, WORKED_EXAMPLE.outputs.interpretation);

console.log('metacam-dosage-cat/calculation.test.ts: ok');

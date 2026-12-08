import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { calculateCatMetacam } from './calculation';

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

import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { calculateDogHeatCycle } from './calculation';

describe('dog-heat-cycle', () => {
  it('adds Omni day offsets from first day', () => {
    const r = calculateDogHeatCycle({
      firstDay: '2026-01-01',
      cycleLengthMonths: null,
    });
    assert.equal(r.heatEndEarly, '2026-01-19');
    assert.equal(r.heatEndLate, '2026-01-22');
    assert.equal(r.nextHeatEarly, '2026-06-02');
    assert.equal(r.nextHeatLate, '2026-09-02');
  });

  it('custom months × 30.44', () => {
    const r = calculateDogHeatCycle({
      firstDay: '2026-01-01',
      cycleLengthMonths: 6,
    });
    assert.equal(r.nextHeatCustom, '2026-07-03'); // +183 days
  });

  it('rejects invalid date', () => {
    assert.throws(() =>
      calculateDogHeatCycle({
        firstDay: '2026-13-40',
        cycleLengthMonths: null,
      }),
    );
  });
});

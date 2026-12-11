import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { calculateBooksVsEbooks } from './calculation';
import { WORKED_EXAMPLE } from './worked-example';

describe('calculateBooksVsEbooks', () => {
  it('2 books/month × 4 yr e-paper → lifetime 96; CO₂ = 7.46×96 − 168', () => {
    const r = calculateBooksVsEbooks({
      device: 'epaper',
      lifetimeYears: '4',
      booksPerMonth: '2',
      magazines: false,
      magazinesPerMonth: '',
      newspapers: false,
      newspapersPerMonth: '',
    });
    assert.equal(r.lifetimeBooks, 96);
    assert.equal(r.co2ReductionKg, roundCheck(7.46 * 96 - 168));
  });

  it('rejects zero lifetime', () => {
    assert.throws(
      () =>
        calculateBooksVsEbooks({
          device: 'tablet',
          lifetimeYears: '0',
          booksPerMonth: '1',
          magazines: false,
          magazinesPerMonth: '',
          newspapers: false,
          newspapersPerMonth: '',
        }),
      /lifetime/i,
    );
  });

  it('WORKED_EXAMPLE matches engine', () => {
    const worked = calculateBooksVsEbooks(WORKED_EXAMPLE.inputs);
    assert.equal(worked.lifetimeBooks, WORKED_EXAMPLE.outputs.lifetimeBooks);
    assert.equal(
      worked.lifetimeMagazines,
      WORKED_EXAMPLE.outputs.lifetimeMagazines
    );
    assert.equal(
      worked.lifetimeNewspapers,
      WORKED_EXAMPLE.outputs.lifetimeNewspapers
    );
    assert.equal(worked.deviceCarbonKg, WORKED_EXAMPLE.outputs.deviceCarbonKg);
    assert.ok(
      Math.abs(
        worked.co2ReductionKg - WORKED_EXAMPLE.outputs.co2ReductionKg
      ) < 1e-6
    );
    assert.ok(
      Math.abs(
        worked.treesEquivalent - WORKED_EXAMPLE.outputs.treesEquivalent
      ) < 1e-6
    );
  });
});

function roundCheck(n: number): number {
  return Math.round(n * 100) / 100;
}

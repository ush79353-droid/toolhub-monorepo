import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { calculateBooksVsEbooks } from './calculation';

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
});

function roundCheck(n: number): number {
  return Math.round(n * 100) / 100;
}

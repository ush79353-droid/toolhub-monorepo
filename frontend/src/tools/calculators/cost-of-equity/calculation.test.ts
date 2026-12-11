import assert from 'node:assert/strict';
import { calculateCostOfEquityDividend } from './calculation';
import { createDefaultInput } from './types';
import { validateCostOfEquityInput } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

{
  const example = calculateCostOfEquityDividend({
    dividendPerShare: 5,
    sharePrice: 100,
    growthRatePercent: 4,
  });
  assert.ok(example);
  assert.equal(example.costOfEquityPercent, 9);
  assert.equal(example.formattedCostOfEquity, '9');
}

{
  const d1Convention = calculateCostOfEquityDividend({
    dividendPerShare: 10,
    sharePrice: 100,
    growthRatePercent: 3,
  });
  assert.ok(d1Convention);
  assert.equal(d1Convention.costOfEquityPercent, 13);
}

{
  const zeroGrowth = calculateCostOfEquityDividend({
    dividendPerShare: 5,
    sharePrice: 100,
    growthRatePercent: 0,
  });
  assert.ok(zeroGrowth);
  assert.equal(zeroGrowth.costOfEquityPercent, 5);
}

{
  assert.equal(
    calculateCostOfEquityDividend({
      dividendPerShare: 5,
      sharePrice: 0,
      growthRatePercent: 4,
    }),
    null
  );
  assert.equal(
    calculateCostOfEquityDividend({
      dividendPerShare: -1,
      sharePrice: 100,
      growthRatePercent: 4,
    }),
    null
  );
}

{
  const valid = validateCostOfEquityInput({
    ...createDefaultInput(),
    dividendPerShare: '5',
    sharePrice: '100',
    growthRatePercent: '4',
  });
  assert.equal(valid.isValid, true);
  assert.equal(valid.result?.costOfEquityPercent, 9);
}

{
  // Mixed currencies without rates must fail closed (no symbol-only ratio).
  const mixed = validateCostOfEquityInput({
    ...createDefaultInput(),
    dividendPerShare: '10',
    sharePrice: '2770',
    growthRatePercent: '3',
    dividendCurrency: 'USD',
    sharePriceCurrency: 'PKR',
  });
  assert.equal(mixed.isValid, false);
  assert.equal(mixed.result, null);
}

{
  // Illustrative 1 USD = 277 PKR: 10 USD / 2770 PKR → ratio 1 → 103% with g=3.
  const fx = validateCostOfEquityInput(
    {
      ...createDefaultInput(),
      dividendPerShare: '10',
      sharePrice: '2770',
      growthRatePercent: '3',
      dividendCurrency: 'USD',
      sharePriceCurrency: 'PKR',
    },
    {
      available: true,
      baseCurrency: 'USD',
      fetchedAt: '2026-11-16T00:00:00.000Z',
      isStale: false,
      staleThresholdHours: 48,
      supportedCurrencies: ['USD', 'PKR'],
      rates: { USD: 1, PKR: 277 },
    }
  );
  assert.equal(fx.isValid, true);
  assert.equal(fx.result?.costOfEquityPercent, 103);
}

{
  const noMode = validateCostOfEquityInput({
    ...createDefaultInput(),
    mode: 'no-dividend',
    dividendPerShare: '5',
    sharePrice: '100',
    growthRatePercent: '4',
  });
  assert.equal(noMode.isValid, false);
  assert.equal(noMode.result, null);
}

{
  const blank = validateCostOfEquityInput(createDefaultInput());
  assert.equal(blank.isValid, false);
  assert.equal(blank.result, null);
}

{
  const example = calculateCostOfEquityDividend({ ...WORKED_EXAMPLE.inputs });
  assert.ok(example);
  assert.equal(
    example.costOfEquityPercent,
    WORKED_EXAMPLE.outputs.costOfEquityPercent
  );
  assert.equal(
    example.formattedCostOfEquity,
    WORKED_EXAMPLE.outputs.formattedCostOfEquity
  );
}

console.log('cost-of-equity calculation.test.ts: ok');

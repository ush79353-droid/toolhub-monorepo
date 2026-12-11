import assert from 'node:assert/strict';
import { calculateJensensAlpha } from './calculation';
import { WORKED_EXAMPLE } from './worked-example';

{
  const r = calculateJensensAlpha({
    beginningValue: 10_000,
    endingValue: 11_500,
    riskFreeRatePercent: 4,
    beta: 1.2,
    marketReturnPercent: 11,
  });
  assert.ok(r);
  assert.equal(r!.portfolioReturnPercent, 15);
  assert.ok(Math.abs(r!.expectedReturnPercent - 12.4) < 1e-9);
  assert.ok(Math.abs(r!.jensensAlphaPercent - 2.6) < 1e-9);
}

{
  const r = calculateJensensAlpha({
    beginningValue: 10_000,
    endingValue: 9_000,
    riskFreeRatePercent: 4,
    beta: 1.2,
    marketReturnPercent: 11,
  });
  assert.ok(r);
  assert.equal(r!.portfolioReturnPercent, -10);
  assert.ok(r!.jensensAlphaPercent < 0);
}

{
  const r = calculateJensensAlpha({
    beginningValue: 10_000,
    endingValue: 11_000,
    riskFreeRatePercent: 5,
    beta: 0,
    marketReturnPercent: 11,
  });
  assert.ok(r);
  assert.equal(r!.expectedReturnPercent, 5);
  assert.equal(r!.jensensAlphaPercent, 5);
}

{
  assert.equal(
    calculateJensensAlpha({
      beginningValue: 0,
      endingValue: 100,
      riskFreeRatePercent: 4,
      beta: 1,
      marketReturnPercent: 11,
    }),
    null
  );
}

{
  assert.equal(
    calculateJensensAlpha({
      beginningValue: Number.NaN,
      endingValue: 100,
      riskFreeRatePercent: 4,
      beta: 1,
      marketReturnPercent: 11,
    }),
    null
  );
}

{
  const example = calculateJensensAlpha(WORKED_EXAMPLE.inputs);
  assert.ok(example);
  assert.equal(
    example.portfolioReturnPercent,
    WORKED_EXAMPLE.outputs.portfolioReturnPercent,
  );
  assert.ok(
    Math.abs(example.expectedReturnPercent - WORKED_EXAMPLE.outputs.expectedReturnPercent) < 1e-6,
  );
  assert.ok(
    Math.abs(example.jensensAlphaPercent - WORKED_EXAMPLE.outputs.jensensAlphaPercent) < 1e-6,
  );
  assert.equal(
    example.formattedPortfolioReturn,
    WORKED_EXAMPLE.outputs.formattedPortfolioReturn,
  );
  assert.equal(
    example.formattedExpectedReturn,
    WORKED_EXAMPLE.outputs.formattedExpectedReturn,
  );
  assert.equal(
    example.formattedJensensAlpha,
    WORKED_EXAMPLE.outputs.formattedJensensAlpha,
  );
}

console.log('jensens-alpha calculation.test.ts: ok');

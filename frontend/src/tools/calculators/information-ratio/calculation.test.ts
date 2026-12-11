import assert from 'node:assert/strict';
import { calculateInformationRatio } from './calculation';
import { WORKED_EXAMPLE } from './worked-example';

{
  const r = calculateInformationRatio({
    beginningValue: 100_000,
    endingValue: 112_000,
    benchmarkReturnPercent: 8,
    trackingErrorPercent: 5,
  });
  assert.ok(r);
  assert.equal(r!.portfolioReturnPercent, 12);
  assert.ok(Math.abs(r!.informationRatio - 0.8) < 1e-9);
}

{
  assert.equal(
    calculateInformationRatio({
      beginningValue: 0,
      endingValue: 100,
      benchmarkReturnPercent: 0,
      trackingErrorPercent: 1,
    }),
    null
  );
}

{
  assert.equal(
    calculateInformationRatio({
      beginningValue: 100,
      endingValue: 110,
      benchmarkReturnPercent: 5,
      trackingErrorPercent: 0,
    }),
    null
  );
}

{
  const example = calculateInformationRatio({
    beginningValue: WORKED_EXAMPLE.inputs.beginningValue,
    endingValue: WORKED_EXAMPLE.inputs.endingValue,
    benchmarkReturnPercent: WORKED_EXAMPLE.inputs.benchmarkReturnPercent,
    trackingErrorPercent: WORKED_EXAMPLE.inputs.trackingErrorPercent,
  });
  assert.ok(example);
  assert.equal(
    example.portfolioReturnPercent,
    WORKED_EXAMPLE.outputs.portfolioReturnPercent
  );
  assert.ok(
    Math.abs(example.informationRatio - WORKED_EXAMPLE.outputs.informationRatio) <
      1e-6
  );
  assert.equal(
    example.formattedPortfolioReturn,
    WORKED_EXAMPLE.outputs.formattedPortfolioReturn
  );
  assert.equal(
    example.formattedInformationRatio,
    WORKED_EXAMPLE.outputs.formattedInformationRatio
  );
}

console.log('information-ratio calculation.test.ts: ok');

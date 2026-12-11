import { calculateHoldingPeriodReturn } from './calculation';
import { WORKED_EXAMPLE } from './worked-example';

function assert(condition: boolean, message: string): void {
  if (!condition) throw new Error(message);
}

{
  const result = calculateHoldingPeriodReturn(100, 120, 5, 'PKR');
  assert(result !== null, 'example should solve');
  assert(result!.capitalGainsYieldPercent === 20, `cgy ${result!.capitalGainsYieldPercent}`);
  assert(result!.dividendYieldPercent === 5, `dy ${result!.dividendYieldPercent}`);
  assert(
    result!.holdingPeriodReturnPercent === 25,
    `hpr ${result!.holdingPeriodReturnPercent}`
  );
}

{
  const loss = calculateHoldingPeriodReturn(100, 80, 0, 'PKR');
  assert(loss !== null, 'loss case should solve');
  assert(loss!.capitalGainsYieldPercent === -20, 'negative cgy');
  assert(loss!.dividendYieldPercent === 0, 'zero dividend yield');
  assert(loss!.holdingPeriodReturnPercent === -20, 'negative hpr');
}

{
  assert(calculateHoldingPeriodReturn(0, 120, 5, 'PKR') === null, 'zero bought fails');
  assert(calculateHoldingPeriodReturn(100, -1, 5, 'PKR') === null, 'negative current fails');
}

{
  const worked = calculateHoldingPeriodReturn(
    WORKED_EXAMPLE.inputs.boughtPrice,
    WORKED_EXAMPLE.inputs.currentPrice,
    WORKED_EXAMPLE.inputs.dividendIncome,
    WORKED_EXAMPLE.inputs.currency,
  );
  assert(worked !== null, 'worked example should solve');
  assert(
    worked!.capitalGainsYieldPercent === WORKED_EXAMPLE.outputs.capitalGainsYieldPercent,
    'worked cgy',
  );
  assert(
    worked!.dividendYieldPercent === WORKED_EXAMPLE.outputs.dividendYieldPercent,
    'worked dy',
  );
  assert(
    worked!.holdingPeriodReturnPercent === WORKED_EXAMPLE.outputs.holdingPeriodReturnPercent,
    'worked hpr',
  );
  assert(
    worked!.formattedCapitalGainsYield === WORKED_EXAMPLE.outputs.formattedCapitalGainsYield,
    'worked formatted cgy',
  );
  assert(
    worked!.formattedDividendYield === WORKED_EXAMPLE.outputs.formattedDividendYield,
    'worked formatted dy',
  );
  assert(
    worked!.formattedHoldingPeriodReturn === WORKED_EXAMPLE.outputs.formattedHoldingPeriodReturn,
    'worked formatted hpr',
  );
}

console.log('holding-period-return calculation.test.ts: ok');

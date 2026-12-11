import assert from 'node:assert/strict';
import {
  calculateGDP,
  calculateGdpExpenditure,
  calculateNetExports,
  magnitudeFactor,
  normalizeEconomicValue,
  pickDisplayMagnitude,
} from './calculation';
import {
  createBlankInput,
  createDefaultInput,
  createExampleInput,
  type GdpInput,
} from './types';
import {
  clearGdpCalculator,
  evaluateGdp,
  resetGdpCalculator,
} from './validation';
import { WORKED_EXAMPLE } from './worked-example';

function almost(a: number, b: number, eps = 1e-9) {
  assert.ok(Math.abs(a - b) <= eps, `${a} ≈ ${b}`);
}

function base(partial: Partial<GdpInput> = {}): GdpInput {
  return {
    ...createExampleInput(),
    ...partial,
  };
}

// TEST 1 — classic 870
{
  const r = calculateGdpExpenditure(base({}));
  almost(r.nxDisplay, 20);
  almost(r.gdpDisplay, 870);
  almost(r.nxBase, 20_000_000);
  almost(r.gdpBase, 870_000_000);
  assert.equal(r.displayMagnitude, 'millions');
  assert.match(r.formattedGdp, /870/);
  assert.match(r.formulaBreakdown, /C \+ I \+ G/);
}

// TEST 2 — trade deficit
{
  const r = calculateGdpExpenditure(
    base({ exports: '80', imports: '120' }),
  );
  almost(r.nxDisplay, -40);
  almost(r.gdpDisplay, 810);
  assert.match(r.tradeInterpretation, /deficit/i);
}

// TEST 3 — zero net exports
{
  const r = calculateGdpExpenditure(
    base({ exports: '100', imports: '100' }),
  );
  almost(r.nxBase, 0);
  almost(r.nxDisplay, 0);
  assert.match(r.tradeInterpretation, /zero net exports/i);
}

// TEST 4 — millions → base 870,000,000
{
  const r = calculateGdpExpenditure(base({}));
  almost(r.gdpBase, 870_000_000);
}

// TEST 5 — magnitude factors
{
  assert.equal(magnitudeFactor('units'), 1);
  assert.equal(magnitudeFactor('thousands'), 1_000);
  assert.equal(magnitudeFactor('millions'), 1_000_000);
  assert.equal(magnitudeFactor('billions'), 1_000_000_000);
  assert.equal(magnitudeFactor('trillions'), 1_000_000_000_000);
  almost(normalizeEconomicValue(500, 'millions'), 500_000_000);
}

// TEST 6 — mixed magnitudes
{
  const r = calculateGdpExpenditure(
    base({
      consumption: '500',
      consumptionMag: 'millions',
      investment: '200000',
      investmentMag: 'thousands',
      government: '150',
      governmentMag: 'millions',
      exports: '100',
      exportsMag: 'millions',
      imports: '80',
      importsMag: 'millions',
    }),
  );
  // I = 200,000 × 1,000 = 200,000,000
  almost(r.iBase, 200_000_000);
  almost(r.gdpBase, 870_000_000);
  assert.equal(r.displayMagnitude, 'units'); // mixed → units
}

// TEST 7–10 — currency denomination (no FX)
{
  const pkr = calculateGdpExpenditure(base({ currency: 'PKR' }));
  const usd = calculateGdpExpenditure(base({ currency: 'USD' }));
  almost(pkr.gdpBase, usd.gdpBase);
  assert.equal(pkr.currency, 'PKR');
  assert.equal(usd.currency, 'USD');
  assert.match(pkr.formattedGdp, /PKR/);
  assert.match(usd.formattedGdp, /USD/);
}

// TEST 11–15 — validation
{
  assert.equal(evaluateGdp(base({ consumption: '-1' })).result, null);
  assert.equal(evaluateGdp(base({ consumption: '' })).result, null);
  assert.equal(evaluateGdp(base({ investment: 'abc' })).result, null);
  const zero = calculateGdpExpenditure(
    base({
      consumption: '0',
      investment: '0',
      government: '0',
      exports: '0',
      imports: '0',
    }),
  );
  almost(zero.gdpBase, 0);
  const large = calculateGdpExpenditure(
    base({
      consumption: '999',
      consumptionMag: 'trillions',
      investment: '0',
      government: '0',
      exports: '0',
      imports: '0',
    }),
  );
  almost(large.gdpBase, 999 * 1_000_000_000_000);
}

// Helpers
{
  almost(calculateNetExports(100, 80), 20);
  almost(calculateGDP(500, 200, 150, 20), 870);
  assert.equal(pickDisplayMagnitude(['millions', 'millions']), 'millions');
  assert.equal(
    pickDisplayMagnitude(['millions', 'billions']),
    'units',
  );
}

// Reload / clear
{
  assert.equal(clearGdpCalculator().consumption, '');
  assert.equal(resetGdpCalculator().currency, 'PKR');
  assert.equal(createBlankInput().investmentMag, 'millions');
  assert.equal(createDefaultInput().exports, '');
  assert.equal(createExampleInput().consumption, '500');
}

{
  const example = calculateGdpExpenditure({
    currency: WORKED_EXAMPLE.inputs.currency as GdpInput['currency'],
    consumption: WORKED_EXAMPLE.inputs.consumption,
    consumptionMag: WORKED_EXAMPLE.inputs.consumptionMag,
    investment: WORKED_EXAMPLE.inputs.investment,
    investmentMag: WORKED_EXAMPLE.inputs.investmentMag,
    government: WORKED_EXAMPLE.inputs.government,
    governmentMag: WORKED_EXAMPLE.inputs.governmentMag,
    exports: WORKED_EXAMPLE.inputs.exports,
    exportsMag: WORKED_EXAMPLE.inputs.exportsMag,
    imports: WORKED_EXAMPLE.inputs.imports,
    importsMag: WORKED_EXAMPLE.inputs.importsMag,
  });
  assert.ok(
    Math.abs(example.nxDisplay - WORKED_EXAMPLE.outputs.nxDisplay) < 1e-6,
  );
  assert.ok(
    Math.abs(example.gdpDisplay - WORKED_EXAMPLE.outputs.gdpDisplay) < 1e-6,
  );
  assert.equal(example.gdpBase, WORKED_EXAMPLE.outputs.gdpBase);
  assert.equal(
    example.displayMagnitude,
    WORKED_EXAMPLE.outputs.displayMagnitude,
  );
  assert.equal(example.formattedGdp, WORKED_EXAMPLE.outputs.formattedGdp);
}

console.log('gdp calculation.test.ts: ok');

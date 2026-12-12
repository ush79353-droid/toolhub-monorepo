import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { calculatePassiveHouseSavings } from './calculation';
import { WORKED_EXAMPLE } from './worked-example';

describe('calculatePassiveHouseSavings', () => {
  it('Omni defaults: 120 m², gas 100 PKR/m³, constr 50000 PKR/m²', () => {
    const r = calculatePassiveHouseSavings({
      sizeM2: 120,
      gasPricePkrPerM3: 100,
      gasToKwh: 10,
      regularConstrPerM2: 50_000,
      regularEnergyPerM2: 110,
      efficientExtraPct: 9,
      efficientEnergyPerM2: 22.5,
      passiveExtraPct: 15,
      passiveEnergyPerM2: 15,
    });

    // Independent: regular energy 110*120=13200 kWh; gas 1320 m³; heat 132000 PKR
    assert.equal(r.regular.energyDemandKwhPerYear, 13_200);
    assert.equal(r.regular.gasDemandM3PerYear, 1_320);
    assert.equal(r.regular.heatingCostPkrPerYear, 132_000);
    assert.equal(r.regular.buildingCostPkr, 6_000_000);

    // Passive energy 15*120=1800; gas 180; heat 18000; savings 114000
    assert.equal(r.passive.heatingCostPkrPerYear, 18_000);
    assert.equal(r.passive.annualSavingsPkr, 114_000);
    assert.equal(r.passive.buildingCostPkr, 6_900_000);
    // Break-even (6900000-6000000)/114000
    assert.equal(r.passive.breakEvenYears, Math.round((900_000 / 114_000) * 100) / 100);

    // Efficient building 6000000*1.09
    assert.equal(r.efficient.buildingCostPkr, 6_540_000);
  });

  it('zero savings → null break-even', () => {
    const r = calculatePassiveHouseSavings({
      sizeM2: 100,
      gasPricePkrPerM3: 0,
      gasToKwh: 10,
      regularConstrPerM2: 10_000,
      regularEnergyPerM2: 110,
      efficientExtraPct: 9,
      efficientEnergyPerM2: 22.5,
      passiveExtraPct: 15,
      passiveEnergyPerM2: 15,
    });
    assert.equal(r.passive.breakEvenYears, null);
  });

  it('worked example locks Omni defaults', () => {
    const example = calculatePassiveHouseSavings(WORKED_EXAMPLE.inputs);
    assert.equal(
      example.regular.heatingCostPkrPerYear,
      WORKED_EXAMPLE.outputs.regularHeatingCostPkrPerYear,
    );
    assert.equal(
      example.passive.heatingCostPkrPerYear,
      WORKED_EXAMPLE.outputs.passiveHeatingCostPkrPerYear,
    );
    assert.equal(
      example.passive.annualSavingsPkr,
      WORKED_EXAMPLE.outputs.passiveAnnualSavingsPkr,
    );
    assert.equal(
      example.passive.buildingCostPkr,
      WORKED_EXAMPLE.outputs.passiveBuildingCostPkr,
    );
    assert.equal(
      example.passive.breakEvenYears,
      WORKED_EXAMPLE.outputs.passiveBreakEvenYears,
    );
  });
});

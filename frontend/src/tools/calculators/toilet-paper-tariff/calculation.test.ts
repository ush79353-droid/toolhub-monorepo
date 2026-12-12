import assert from 'node:assert/strict';
import { describe, it } from 'node:test';

import {
  calculateAdditionalHouseholdCost,
  calculateAdjustedRetailPrice,
  calculateCostAfterTariff,
  calculateCostBeforeTariff,
  calculateCustomsDuty,
  calculatePricePer100Sheets,
  calculatePricePerRoll,
  calculateRequiredPacks,
  calculateRequiredRolls,
  calculateRequiredSheets,
  calculateSupplyDuration,
  calculateTariffPassThrough,
  calculateTariffScenarioComparison,
  sheetsPerPersonPerDayFromPreset,
} from './calculation';
import { createEmptyInput } from './types';
import { evaluateToiletPaperTariff } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

describe('toilet-paper-tariff', () => {
  it('usage presets normalize to sheets', () => {
    assert.equal(sheetsPerPersonPerDayFromPreset('low'), 200 / 30);
    assert.equal(sheetsPerPersonPerDayFromPreset('average'), 400 / 30);
    assert.equal(sheetsPerPersonPerDayFromPreset('high'), 800 / 30);
  });

  it('rolls / packs: 4×20×14 / 200 → 6 rolls; ceil(25/18)=2 packs', () => {
    assert.equal(calculateRequiredSheets(4, 20, 14), 1120);
    assert.equal(calculateRequiredRolls(1120, 200), 6);
    assert.equal(calculateRequiredPacks(25, 18), 2);
  });

  it('supply duration 12×200/(4×20)=30', () => {
    assert.equal(calculateSupplyDuration(2400, 80), 30);
  });

  it('price per roll and per 100 sheets', () => {
    assert.equal(calculatePricePerRoll(18, 18), 1);
    assert.equal(calculatePricePer100Sheets(18, 18, 200), (18 / 3600) * 100);
  });

  it('customs duty 100×10%=10', () => {
    assert.equal(calculateCustomsDuty(100, 10), 10);
  });

  it('pass-through 1.20×75%=0.90; adjusted 12.90', () => {
    assert.ok(Math.abs(calculateTariffPassThrough(1.2, 75) - 0.9) < 1e-9);
    assert.ok(
      Math.abs(
        calculateAdjustedRetailPrice({
          baselineRetail: 12,
          consumerIncreaseFromDuty: 0.9,
          additionalImportCharges: 0,
          salesTaxRatePercent: 0,
        }) - 12.9
      ) < 1e-9
    );
  });

  it('household before/after and extra cost', () => {
    assert.equal(calculateCostBeforeTariff(3, 12), 36);
    assert.equal(calculateCostAfterTariff(3, 12.9), 38.7);
    assert.ok(
      Math.abs(calculateAdditionalHouseholdCost(38.7, 36) - 2.7) < 1e-9
    );
  });

  it('zero tariff / zero pass-through scenarios', () => {
    const rows = calculateTariffScenarioComparison({
      customsValue: 8,
      baselineRetail: 12,
      additionalCharges: 0,
      salesTaxRatePercent: 0,
      packs: 1,
      rates: [
        { label: '0', tariffRatePercent: 0, passThroughPercent: 100 },
        { label: '10-0pt', tariffRatePercent: 10, passThroughPercent: 0 },
      ],
    });
    assert.equal(rows[0].dutyPerPack, 0);
    assert.equal(rows[0].adjustedPricePerPack, 12);
    assert.equal(rows[1].dutyPerPack, 0.8);
    assert.equal(rows[1].consumerIncreasePerPack, 0);
    assert.equal(rows[1].adjustedPricePerPack, 12);
  });

  it('evaluate default: rolls + tariff example', () => {
    const input = createEmptyInput();
    input.mode = 'rolls-needed';
    input.people = '4';
    input.usageLevel = 'custom';
    input.customUsageKind = 'sheets-per-day';
    input.customSheetsPerPersonPerDay = '20';
    input.daysToCalculate = '14';
    input.sheetsPerRoll = '200';
    input.rollsPerPack = '18';
    input.includeTariff = true;
    input.baselinePricePerPack = '12';
    input.customsValuePerPack = '8';
    input.tariffRatePercent = '10';
    input.tariffPassThroughPercent = '75';
    const { result, errors } = evaluateToiletPaperTariff(input);
    assert.deepEqual(errors, {});
    assert.ok(result);
    assert.equal(result.rollsRequired, 6);
    assert.equal(result.packsRequired, 1);
    assert.ok(Math.abs((result.tariffAmountPerPack ?? 0) - 0.8) < 1e-9);
    assert.ok(
      Math.abs((result.estimatedConsumerIncreasePerPack ?? 0) - 0.6) < 1e-9
    );
    assert.ok(Math.abs((result.adjustedPricePerPack ?? 0) - 12.6) < 1e-9);
    assert.equal(result.totalCostBeforeTariff, 12);
    assert.ok(Math.abs((result.totalCostAfterTariff ?? 0) - 12.6) < 1e-9);
    assert.ok(Math.abs((result.additionalHouseholdCost ?? 0) - 0.6) < 1e-9);
  });

  it('rejects zero people / negative tariff / bad FX', () => {
    const a = createEmptyInput();
    a.people = '0';
    assert.equal(evaluateToiletPaperTariff(a).result, null);

    const b = createEmptyInput();
    b.tariffRatePercent = '-1';
    assert.equal(evaluateToiletPaperTariff(b).result, null);

    const c = createEmptyInput();
    c.includeUsCanadaCompare = true;
    c.cadPerUsd = '0';
    assert.equal(evaluateToiletPaperTariff(c).result, null);
  });

  it('rejects decimal people and zero sheets/roll', () => {
    const a = createEmptyInput();
    a.people = '2.5';
    assert.ok(evaluateToiletPaperTariff(a).errors.people);

    const b = createEmptyInput();
    b.sheetsPerRoll = '0';
    assert.ok(evaluateToiletPaperTariff(b).errors.sheetsPerRoll);
  });

  it('worked example locks SEO literals', () => {
    const input = createEmptyInput();
    input.mode = WORKED_EXAMPLE.inputs.mode;
    input.people = WORKED_EXAMPLE.inputs.people;
    input.usageLevel = WORKED_EXAMPLE.inputs.usageLevel;
    input.customUsageKind = WORKED_EXAMPLE.inputs.customUsageKind;
    input.customSheetsPerPersonPerDay = WORKED_EXAMPLE.inputs.customSheetsPerPersonPerDay;
    input.daysToCalculate = WORKED_EXAMPLE.inputs.daysToCalculate;
    input.sheetsPerRoll = WORKED_EXAMPLE.inputs.sheetsPerRoll;
    input.rollsPerPack = WORKED_EXAMPLE.inputs.rollsPerPack;
    input.includeTariff = WORKED_EXAMPLE.inputs.includeTariff;
    input.baselinePricePerPack = WORKED_EXAMPLE.inputs.baselinePricePerPack;
    input.customsValuePerPack = WORKED_EXAMPLE.inputs.customsValuePerPack;
    input.tariffRatePercent = WORKED_EXAMPLE.inputs.tariffRatePercent;
    input.tariffPassThroughPercent = WORKED_EXAMPLE.inputs.tariffPassThroughPercent;
    const { result } = evaluateToiletPaperTariff(input);
    assert.ok(result);
    assert.equal(result.rollsRequired, WORKED_EXAMPLE.outputs.rollsRequired);
    assert.equal(result.packsRequired, WORKED_EXAMPLE.outputs.packsRequired);
    assert.ok(
      Math.abs((result.tariffAmountPerPack ?? 0) - WORKED_EXAMPLE.outputs.tariffAmountPerPack) < 1e-6,
    );
    assert.ok(
      Math.abs(
        (result.estimatedConsumerIncreasePerPack ?? 0) -
          WORKED_EXAMPLE.outputs.estimatedConsumerIncreasePerPack,
      ) < 1e-6,
    );
    assert.ok(
      Math.abs((result.adjustedPricePerPack ?? 0) - WORKED_EXAMPLE.outputs.adjustedPricePerPack) < 1e-6,
    );
    assert.equal(result.totalCostBeforeTariff, WORKED_EXAMPLE.outputs.totalCostBeforeTariff);
    assert.ok(
      Math.abs((result.totalCostAfterTariff ?? 0) - WORKED_EXAMPLE.outputs.totalCostAfterTariff) < 1e-6,
    );
    assert.ok(
      Math.abs(
        (result.additionalHouseholdCost ?? 0) - WORKED_EXAMPLE.outputs.additionalHouseholdCost,
      ) < 1e-6,
    );
  });
});

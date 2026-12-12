import assert from 'node:assert/strict';
import { describe, it } from 'node:test';

import {
  calculateAvailableSheets,
  calculateDepletionDate,
  calculateHouseholdDailyConsumption,
  calculatePricePer100Sheets,
  calculatePricePerRoll,
  calculatePurchaseCost,
  calculateRequiredPacks,
  calculateRequiredRolls,
  calculateRequiredSheets,
  calculateSafetyStock,
  calculateSheetsPerPersonPerDay,
  calculateSupplyDuration,
  calculateToiletPaper,
  compareToiletPaperProducts,
  sheetsPerPersonPerDayFromPreset,
} from './calculation';
import { evaluateToiletPaper } from './validation';
import { createEmptyInput } from './types';
import { WORKED_EXAMPLE } from './worked-example';

describe('toilet-paper', () => {
  it('average preset ≈ 13.333 sheets/person/day (2×200/30)', () => {
    assert.ok(
      Math.abs(sheetsPerPersonPerDayFromPreset('average') - 400 / 30) < 1e-9
    );
  });

  it('low / high presets normalize to sheets', () => {
    assert.equal(sheetsPerPersonPerDayFromPreset('low'), 200 / 30);
    assert.equal(sheetsPerPersonPerDayFromPreset('high'), 800 / 30);
  });

  it('custom sheets/day and rolls/month', () => {
    assert.equal(
      calculateSheetsPerPersonPerDay('custom', 'sheets-per-day', 20, 0),
      20
    );
    assert.equal(
      calculateSheetsPerPersonPerDay('custom', 'rolls-per-month', 0, 3),
      600 / 30
    );
  });

  it('daily / weekly / monthly / yearly household', () => {
    const daily = calculateHouseholdDailyConsumption(4, 20);
    assert.equal(daily, 80);
    const input = createEmptyInput();
    input.people = '4';
    input.usageLevel = 'custom';
    input.customUsageKind = 'sheets-per-day';
    input.customSheetsPerPersonPerDay = '20';
    const { result } = evaluateToiletPaper(input);
    assert.ok(result);
    assert.equal(result.householdSheetsPerDay, 80);
    assert.equal(result.sheetsPerWeek, 560);
    assert.equal(result.sheetsPerMonth, 2400);
    assert.equal(result.sheetsPerYear, 80 * 365);
  });

  it('rolls needed: 4×20×14 / 200 → ceil 6', () => {
    const sheets = calculateRequiredSheets(4, 20, 14);
    assert.equal(sheets, 1120);
    const rolls = calculateRequiredRolls(1120, 200);
    assert.equal(rolls.whole, 6);
  });

  it('packs ceil(25/12) = 3', () => {
    assert.equal(calculateRequiredPacks(25, 12), 3);
  });

  it('supply duration: 12×200 / (4×20) = 30 days', () => {
    const available = calculateAvailableSheets({
      fullRolls: 12,
      partialRolls: 0,
      partialFraction: 0,
      unopenedPacks: 0,
      rollsPerPack: 12,
      sheetsPerRoll: 200,
    });
    assert.equal(available, 2400);
    assert.equal(calculateSupplyDuration(2400, 80), 30);
  });

  it('partial rolls + packs inventory', () => {
    const sheets = calculateAvailableSheets({
      fullRolls: 1,
      partialRolls: 2,
      partialFraction: 0.5,
      unopenedPacks: 1,
      rollsPerPack: 4,
      sheetsPerRoll: 100,
    });
    // 1*100 + 2*0.5*100 + 1*4*100 = 100+100+400 = 600
    assert.equal(sheets, 600);
  });

  it('safety stock 20% on 1000 → 1200', () => {
    const s = calculateSafetyStock(1000, 0.2);
    assert.equal(s.reserveSheets, 200);
    assert.equal(s.totalSheets, 1200);
  });

  it('price per roll / 100 sheets / purchase cost', () => {
    assert.equal(calculatePricePerRoll(12, 12), 1);
    assert.equal(calculatePricePer100Sheets(12, 12, 200), (12 / 2400) * 100);
    assert.equal(calculatePurchaseCost(3, 15), 45);
  });

  it('product comparison savings', () => {
    const c = compareToiletPaperProducts({
      sheetsNeeded: 2400,
      a: { sheetsPerRoll: 200, rollsPerPack: 12, pricePerPack: 12 },
      b: { sheetsPerRoll: 200, rollsPerPack: 12, pricePerPack: 18 },
    });
    assert.equal(c.rows[0].packsNeeded, 1);
    assert.equal(c.rows[1].totalCost, 18);
    assert.equal(c.savings, 6);
  });

  it('depletion date from start', () => {
    assert.equal(calculateDepletionDate('2026-01-01', 30), '2026-01-31');
  });

  it('evaluate rolls-needed example: 4 people avg 14 days', () => {
    const input = createEmptyInput();
    input.mode = 'rolls-needed';
    input.people = '4';
    input.usageLevel = 'average';
    input.daysToCalculate = '14';
    input.sheetsPerRoll = '200';
    input.rollsPerPack = '12';
    const { result, errors } = evaluateToiletPaper(input);
    assert.deepEqual(errors, {});
    assert.ok(result);
    // 4 * (400/30) * 14 = 746.666… → ceil rolls = 4
    assert.ok(Math.abs((result.estimatedSheetsRequired ?? 0) - 746.666666) < 0.01);
    assert.equal(result.rollsRequired, 4);
    assert.equal(result.packsRequired, 1);
  });

  it('roll size change increases rolls for same sheet demand', () => {
    const small = calculateToiletPaper({
      mode: 'rolls-needed',
      people: 4,
      usageLevel: 'custom',
      customUsageKind: 'sheets-per-day',
      customSheetsPerPersonPerDay: 20,
      customRollsPerPersonPerMonth: 0,
      daysToCalculate: 14,
      sheetsPerRoll: 100,
      rollsPerPack: 12,
      availableFullRolls: 0,
      availablePartialRolls: 0,
      partialRollRemainingFraction: 0,
      availableUnopenedPacks: 0,
      safetyStockFraction: 0,
      startDate: '',
      includeCost: false,
      pricePerPack: 0,
      currency: 'USD',
      includeCompare: false,
      productA: { sheetsPerRoll: 200, rollsPerPack: 12, pricePerPack: 15 },
      productB: { sheetsPerRoll: 200, rollsPerPack: 12, pricePerPack: 15 },
      includeEnvironment: false,
      massPerSheetGrams: 0,
      waterLitersPerGramPaper: 0,
      woodKgPerGramPaper: 0,
    });
    assert.equal(small.rollsRequired, 12);
  });

  it('rejects zero people', () => {
    const input = createEmptyInput();
    input.people = '0';
    const { result, errors } = evaluateToiletPaper(input);
    assert.equal(result, null);
    assert.ok(errors.people);
  });

  it('rejects decimal people', () => {
    const input = createEmptyInput();
    input.people = '2.5';
    const { result, errors } = evaluateToiletPaper(input);
    assert.equal(result, null);
    assert.ok(errors.people);
  });

  it('rejects zero sheets per roll', () => {
    const input = createEmptyInput();
    input.sheetsPerRoll = '0';
    const { result, errors } = evaluateToiletPaper(input);
    assert.equal(result, null);
    assert.ok(errors.sheetsPerRoll);
  });

  it('rejects negative days', () => {
    const input = createEmptyInput();
    input.daysToCalculate = '-3';
    const { result, errors } = evaluateToiletPaper(input);
    assert.equal(result, null);
    assert.ok(errors.daysToCalculate);
  });

  it('worked example locks SEO literals', () => {
    const input = createEmptyInput();
    input.mode = WORKED_EXAMPLE.inputs.mode;
    input.people = WORKED_EXAMPLE.inputs.people;
    input.usageLevel = WORKED_EXAMPLE.inputs.usageLevel;
    input.daysToCalculate = WORKED_EXAMPLE.inputs.daysToCalculate;
    input.sheetsPerRoll = WORKED_EXAMPLE.inputs.sheetsPerRoll;
    input.rollsPerPack = WORKED_EXAMPLE.inputs.rollsPerPack;
    const { result } = evaluateToiletPaper(input);
    assert.ok(result);
    assert.ok(
      Math.abs(result.sheetsPerPersonPerDay - WORKED_EXAMPLE.outputs.sheetsPerPersonPerDay) < 1e-6,
    );
    assert.ok(
      Math.abs((result.estimatedSheetsRequired ?? 0) - WORKED_EXAMPLE.outputs.estimatedSheetsRequired) < 1e-6,
    );
    assert.equal(result.rollsRequired, WORKED_EXAMPLE.outputs.rollsRequired);
    assert.equal(result.packsRequired, WORKED_EXAMPLE.outputs.packsRequired);
  });
});

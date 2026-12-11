import assert from 'node:assert/strict';
import {
  calculateCostPerServing,
  calculateCupsCost,
  calculateIngredientsCost,
  calculateTotalCost,
  calculateTotalProfit,
  formatResultSummary,
} from './calculation';
import { createDefaultDraft } from './types';
import { validateLemonadeStandDraft } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

{
  assert.equal(calculateCupsCost(10, 2, false, Number.NaN), 20);
  assert.equal(calculateCupsCost(10, 2, true, 15), 15);
  assert.equal(calculateIngredientsCost('known', 30, 0, 0, 0), 30);
  assert.equal(calculateIngredientsCost('recipe', 0, 10, 5, 5), 20);
  assert.equal(calculateTotalCost(20, 30, 0, 0), 50);
  assert.equal(calculateCostPerServing(50, 10), 5);
  assert.equal(calculateTotalProfit(8, 10, 50), 30);
}

{
  const d = createDefaultDraft();
  assert.equal(d.hasTargetGoal, 'no');
  assert.equal(d.servings, '1');
  assert.equal(d.otherOpen, false);
}

{
  const v = validateLemonadeStandDraft({
    ...createDefaultDraft(),
    costPerCup: '2',
    ingredientsCost: '30',
    sellingPrice: '8',
    servings: '10',
  });
  assert.equal(v.isValid, true);
  assert.equal(v.result!.totalCost, 50);
  assert.equal(v.result!.totalProfit, 30);
  const draft = {
    ...createDefaultDraft(),
    costPerCup: '2',
    ingredientsCost: '30',
    sellingPrice: '8',
    servings: '10',
  };
  const summary = formatResultSummary(
    'Lemonade Stand Calculator',
    draft,
    v.result,
    'https://example.com/tools/lemonade-stand-calculator',
  );
  assert.ok(summary.startsWith('Lemonade Stand Calculator | Omega Calculators'));
  assert.ok(summary.includes('Total profit:'));
}

{
  const v = validateLemonadeStandDraft({
    ...createDefaultDraft(),
    costPerCup: '5',
    ingredientsCost: '0',
    sellingPrice: '1',
    servings: '1',
  });
  assert.equal(v.isValid, true);
  assert.ok(v.result!.totalProfit < 0);
}

{
  const cupsCost = calculateCupsCost(
    WORKED_EXAMPLE.inputs.servings,
    WORKED_EXAMPLE.inputs.costPerCup,
    WORKED_EXAMPLE.inputs.buyCupsBulk,
    WORKED_EXAMPLE.inputs.bulkCupsCost,
  );
  const ingredientsCost = calculateIngredientsCost(
    WORKED_EXAMPLE.inputs.ingredientsMode,
    WORKED_EXAMPLE.inputs.ingredientsCost,
    WORKED_EXAMPLE.inputs.lemonCost,
    WORKED_EXAMPLE.inputs.sugarCost,
    WORKED_EXAMPLE.inputs.waterCost,
  );
  const totalCost = calculateTotalCost(
    cupsCost,
    ingredientsCost,
    WORKED_EXAMPLE.inputs.otherCost,
    WORKED_EXAMPLE.inputs.advertisingCost,
  );
  const costPerServing = calculateCostPerServing(
    totalCost,
    WORKED_EXAMPLE.inputs.servings,
  );
  const totalProfit = calculateTotalProfit(
    WORKED_EXAMPLE.inputs.sellingPrice,
    WORKED_EXAMPLE.inputs.servings,
    totalCost,
  );
  assert.equal(cupsCost, WORKED_EXAMPLE.outputs.cupsCost);
  assert.equal(ingredientsCost, WORKED_EXAMPLE.outputs.ingredientsCost);
  assert.equal(totalCost, WORKED_EXAMPLE.outputs.totalCost);
  assert.equal(costPerServing, WORKED_EXAMPLE.outputs.costPerServing);
  assert.equal(totalProfit, WORKED_EXAMPLE.outputs.totalProfit);
}

console.log('lemonade-stand calculation.test.ts: ok');

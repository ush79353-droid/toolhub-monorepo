import assert from 'node:assert/strict';
import {
  buildGmroiResult,
  calculateAverageInventory,
  calculateGmroi,
} from './calculation';
import { createDefaultDraft } from './types';
import { validateGmroiDraft, withAutoAverage } from './validation';

// Reference: (50000+30000)/2 = 40000; 60000/40000 = 1.5 → 150%
{
  assert.equal(calculateAverageInventory(50_000, 30_000), 40_000);
  assert.equal(calculateGmroi(60_000, 40_000), 1.5);
  const result = buildGmroiResult({
    startingInventory: 50_000,
    finalInventory: 30_000,
    averageInventory: 40_000,
    grossProfit: 60_000,
    currency: 'PKR',
  });
  assert.ok(result);
  assert.equal(result!.gmroi, 1.5);
  assert.equal(result!.gmroiPercent, 150);
}

// Negative profit allowed
{
  assert.equal(calculateGmroi(-10_000, 40_000), -0.25);
}

// Average <= 0 rejected
{
  assert.ok(Number.isNaN(calculateGmroi(10_000, 0)));
  assert.ok(Number.isNaN(calculateGmroi(10_000, -1)));
}

// Auto average fills when not manual
{
  const auto = withAutoAverage({
    ...createDefaultDraft(),
    startingInventory: '50000',
    finalInventory: '30000',
  });
  assert.equal(auto.averageInventory, '40000');
}

// Manual average preserved
{
  const manual = withAutoAverage({
    ...createDefaultDraft(),
    startingInventory: '50000',
    finalInventory: '30000',
    averageInventory: '45000',
    averageManual: true,
  });
  assert.equal(manual.averageInventory, '45000');
}

// Draft validation
{
  const v = validateGmroiDraft({
    startingInventory: '50000',
    finalInventory: '30000',
    averageInventory: '',
    grossProfit: '60000',
    currency: 'PKR',
    averageManual: false,
  });
  assert.equal(v.isValid, true);
  assert.equal(v.result!.gmroi, 1.5);
}

import { WORKED_EXAMPLE } from './worked-example';

{
  const worked = buildGmroiResult({
    startingInventory: WORKED_EXAMPLE.inputs.startingInventory,
    finalInventory: WORKED_EXAMPLE.inputs.finalInventory,
    averageInventory: WORKED_EXAMPLE.inputs.averageInventory,
    grossProfit: WORKED_EXAMPLE.inputs.grossProfit,
    currency: WORKED_EXAMPLE.inputs.currency,
  });
  assert.ok(worked);
  assert.ok(Math.abs(worked!.gmroi - WORKED_EXAMPLE.outputs.gmroi) < 1e-6);
  assert.equal(worked!.gmroiPercent, WORKED_EXAMPLE.outputs.gmroiPercent);
  assert.equal(worked!.averageDisplay, WORKED_EXAMPLE.outputs.averageDisplay);
  assert.equal(worked!.gmroiDisplay, WORKED_EXAMPLE.outputs.gmroiDisplay);
  assert.equal(
    worked!.gmroiPercentDisplay,
    WORKED_EXAMPLE.outputs.gmroiPercentDisplay,
  );
}

console.log('gmroi calculation.test.ts: ok');

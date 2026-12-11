import assert from 'node:assert/strict';
import { calculateFifoCogs, calculateFifoInventory, formatResultSummary } from './calculation';
import { createDefaultInput } from './types';
import { validateFifoInventory } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

// Reference: 100@50 + 100@60, sell 150 @ 80 → rev 12000, COGS 8000, profit 4000, margin 33.33
{
  assert.equal(calculateFifoCogs(150, 100, 50, 100, 60), 8_000);
  const result = calculateFifoInventory({
    batch1Price: 50,
    batch1Qty: 100,
    batch2Price: 60,
    batch2Qty: 100,
    unitsSold: 150,
    sellingPrice: 80,
    currency: 'PKR',
  });
  assert.ok(result);
  assert.equal(result!.revenue, 12_000);
  assert.equal(result!.fifoCogs, 8_000);
  assert.equal(result!.grossProfit, 4_000);
  assert.ok(result!.grossMarginPercent !== null);
  assert.ok(Math.abs(result!.grossMarginPercent! - 33.3333) < 0.01);
}

// Oversell rejected
{
  assert.ok(Number.isNaN(calculateFifoCogs(250, 100, 50, 100, 60)));
  assert.equal(
    calculateFifoInventory({
      ...createDefaultInput(),
      batch1Price: 50,
      batch1Qty: 100,
      batch2Price: 60,
      batch2Qty: 100,
      unitsSold: 250,
      sellingPrice: 80,
    }),
    null
  );
}

// Zero revenue → margin null
{
  const result = calculateFifoInventory({
    batch1Price: 10,
    batch1Qty: 5,
    batch2Price: 10,
    batch2Qty: 5,
    unitsSold: 0,
    sellingPrice: 0,
    currency: 'PKR',
  });
  assert.ok(result);
  assert.equal(result!.revenue, 0);
  assert.equal(result!.grossMarginPercent, null);
}

// Defaults blank
{
  const d = createDefaultInput();
  assert.ok(Number.isNaN(d.batch1Price));
  assert.ok(Number.isNaN(d.unitsSold));
}

// Validation path
{
  const v = validateFifoInventory({
    batch1Price: 50,
    batch1Qty: 100,
    batch2Price: 60,
    batch2Qty: 100,
    unitsSold: 150,
    sellingPrice: 80,
    currency: 'PKR',
  });
  assert.equal(v.isValid, true);
  assert.equal(v.result!.fifoCogs, 8_000);
}

// formatResultSummary
{
  assert.equal(formatResultSummary('FIFO Inventory Calculator', null, 'https://example.com'), '');
  const result = calculateFifoInventory({
    batch1Price: 50,
    batch1Qty: 100,
    batch2Price: 60,
    batch2Qty: 100,
    unitsSold: 150,
    sellingPrice: 80,
    currency: 'PKR',
  });
  const summary = formatResultSummary(
    'FIFO Inventory Calculator',
    result,
    '/tools/fifo-inventory-calculator',
  );
  assert.equal(summary.split('\n')[0], 'FIFO Inventory Calculator | Omega Calculators');
  assert.ok(summary.includes('Revenues: PKR'));
  assert.ok(summary.includes('FIFO COGS: PKR'));
}

{
  const example = calculateFifoInventory({ ...WORKED_EXAMPLE.inputs });
  assert.ok(example);
  assert.equal(example.revenue, WORKED_EXAMPLE.outputs.revenue);
  assert.equal(example.fifoCogs, WORKED_EXAMPLE.outputs.fifoCogs);
  assert.equal(example.grossProfit, WORKED_EXAMPLE.outputs.grossProfit);
  assert.ok(example.grossMarginPercent != null);
  assert.ok(
    Math.abs(
      example.grossMarginPercent - WORKED_EXAMPLE.outputs.grossMarginPercent,
    ) < 1e-6,
  );
  assert.equal(example.revenueDisplay, WORKED_EXAMPLE.outputs.revenueDisplay);
  assert.equal(example.cogsDisplay, WORKED_EXAMPLE.outputs.cogsDisplay);
  assert.equal(example.profitDisplay, WORKED_EXAMPLE.outputs.profitDisplay);
  assert.equal(example.marginDisplay, WORKED_EXAMPLE.outputs.marginDisplay);
}

console.log('fifo-inventory calculation.test.ts: ok');

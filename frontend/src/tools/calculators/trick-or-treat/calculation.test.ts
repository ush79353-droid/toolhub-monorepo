import assert from 'node:assert/strict';
import {
  calculateCandyRequirement,
  calculateChildrenServed,
  calculateCylindricalContainerVolume,
  calculateFinalCandyQuantity,
  calculatePurchasedCandy,
  calculateRectangularContainerVolume,
  calculateRemainingCandy,
  calculateRequiredPacks,
  estimateCandyCount,
  generateNeedResult,
  generateTrickOrTreatResult,
} from './calculation';
import { createEmptyInput } from './types';
import { evaluateTrickOrTreat } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

{
  assert.equal(calculateCandyRequirement(100, 2), 200);
  const { reservePieces, finalPieces } = calculateFinalCandyQuantity(200, 10);
  assert.equal(reservePieces, 20);
  assert.equal(finalPieces, 220);
  assert.equal(calculateRequiredPacks(220, 40), 6);
  assert.equal(calculatePurchasedCandy(6, 40), 240);
  assert.equal(calculateRemainingCandy(240, 220), 20);
}

{
  assert.equal(
    calculateRectangularContainerVolume(10, 10, 10),
    1000
  );
  assert.ok(
    Math.abs(calculateCylindricalContainerVolume(1, 10) - Math.PI * 10) < 1e-12
  );
  assert.equal(estimateCandyCount(1000, 50, 10), 50);
  const served = calculateChildrenServed(101, 2);
  assert.equal(served.children, 50);
  assert.equal(served.leftover, 1);
}

{
  const need = generateNeedResult({
    visitors: 100,
    decoration: 'generally',
    weather: 'pleasant',
    piecesPerChild: 2,
    candyType: 'mixed',
    reservePercent: 10,
    budgetPerChild: 1.5,
    packPrice: 8,
    piecesPerPack: 40,
    currency: 'USD',
  });
  assert.equal(need.finalPieces, 220);
  assert.equal(need.requiredPacks, 6);
  assert.equal(need.totalPurchaseCost, 48);
  const r = generateTrickOrTreatResult({
    mode: 'need',
    need,
    container: null,
  });
  assert.ok(r.summaryText.includes('220'));
}

{
  const ok = evaluateTrickOrTreat(createEmptyInput());
  assert.equal(Object.keys(ok.errors).length, 0);
  assert.ok(ok.result?.need);
  assert.equal(ok.result!.need!.visitors, 100);

  const container = evaluateTrickOrTreat({
    ...createEmptyInput(),
    mode: 'container',
  });
  assert.equal(Object.keys(container.errors).length, 0);
  assert.ok(container.result?.container);
  assert.ok(container.result!.container!.estimatedCount >= 0);

  const bad = evaluateTrickOrTreat({
    ...createEmptyInput(),
    visitors: '-1',
  });
  assert.ok(bad.errors.visitors);
}

{
  const need = generateNeedResult({ ...WORKED_EXAMPLE.inputs });
  assert.equal(need.basePieces, WORKED_EXAMPLE.outputs.basePieces);
  assert.equal(need.reservePieces, WORKED_EXAMPLE.outputs.reservePieces);
  assert.equal(need.finalPieces, WORKED_EXAMPLE.outputs.finalPieces);
  assert.equal(need.requiredPacks, WORKED_EXAMPLE.outputs.requiredPacks);
  assert.equal(need.purchasedPieces, WORKED_EXAMPLE.outputs.purchasedPieces);
  assert.equal(need.remainingPieces, WORKED_EXAMPLE.outputs.remainingPieces);
  assert.equal(need.totalPurchaseCost, WORKED_EXAMPLE.outputs.totalPurchaseCost);
  assert.ok(
    Math.abs(need.costPerVisitor! - WORKED_EXAMPLE.outputs.costPerVisitor) <
      1e-6,
  );
  const r = generateTrickOrTreatResult({
    mode: 'need',
    need,
    container: null,
  });
  assert.equal(r.summaryText, WORKED_EXAMPLE.outputs.summaryText);
}

console.log('trick-or-treat calculation.test.ts: ok');

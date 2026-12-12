/**
 * Focused self-check for Sperm Analysis educational arithmetic.
 * Run: npx tsx src/tools/calculators/sperm-analysis/calculation.test.ts
 */

import assert from 'node:assert/strict';
import {
  computeSpermCounts,
  concentrationToMlnPerMl,
  volumeToMl,
  calculateSpermAnalysis,
} from './calculation';
import { validateSpermAnalysisInput } from './validation';
import { createDefaultInput } from './types';
import { WORKED_EXAMPLE } from './worked-example';

function approx(a: number, b: number, eps = 1e-9) {
  assert.ok(Math.abs(a - b) <= eps, `expected ${b}, got ${a}`);
}

// Prompt fixture: 3 mL × 20 million/mL = 60 million
{
  const { totalSpermMillion, functionalSpermMillion } = computeSpermCounts(
    3,
    20,
    null,
    null,
    null,
  );
  approx(totalSpermMillion, 60);
  assert.equal(functionalSpermMillion, null);
}

// Product functional estimate (Omni-style independence assumption)
{
  const { totalSpermMillion, functionalSpermMillion } = computeSpermCounts(
    3,
    50,
    60,
    70,
    4,
  );
  approx(totalSpermMillion, 150);
  assert.ok(functionalSpermMillion !== null, 'functional expected');
  approx(functionalSpermMillion!, 2.52);
}

// µL volume + mln/µL concentration normalize
{
  approx(volumeToMl(3000, 'uL'), 3);
  approx(concentrationToMlnPerMl(0.02, 'mln_per_uL'), 20);
  const r = calculateSpermAnalysis({
    ...createDefaultInput(),
    volumeText: '3000',
    volumeUnit: 'uL',
    concentrationText: '0.02',
    concentrationUnit: 'mln_per_uL',
  });
  approx(r.totalSpermMillion!, 60);
}

// Percent bounds
{
  const bad = validateSpermAnalysisInput({
    ...createDefaultInput(),
    volumeText: '3',
    concentrationText: '20',
    morphologyText: '101',
  });
  assert.ok(Boolean(bad.errors.morphologyText), 'morphology >100 rejected');
}

// Missing optional percentages → total only
{
  const v = validateSpermAnalysisInput({
    ...createDefaultInput(),
    volumeText: '3',
    concentrationText: '20',
    motilityText: '50',
  });
  assert.ok(v.result !== null, 'result expected');
  approx(v.result!.totalSpermMillion!, 60);
  assert.equal(v.result!.functionalSpermMillion, null);
}

{
  const example = computeSpermCounts(
    WORKED_EXAMPLE.inputs.volumeMl,
    WORKED_EXAMPLE.inputs.concentrationMlnPerMl,
    WORKED_EXAMPLE.inputs.motilityPct,
    WORKED_EXAMPLE.inputs.vitalityPct,
    WORKED_EXAMPLE.inputs.morphologyPct,
  );
  assert.equal(example.totalSpermMillion, WORKED_EXAMPLE.outputs.totalSpermMillion);
  assert.ok(example.functionalSpermMillion !== null);
  assert.ok(
    Math.abs(example.functionalSpermMillion! - WORKED_EXAMPLE.outputs.functionalSpermMillion) < 1e-6,
  );
}

console.log('sperm-analysis calculation.test.ts: ok');

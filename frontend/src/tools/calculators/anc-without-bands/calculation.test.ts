/**
 * ANC without Bands — assert-based engine check.
 * Run: npx tsx src/tools/calculators/anc-without-bands/calculation.test.ts
 */
import assert from 'node:assert/strict';
import {
  absoluteNeutrophilCountCellsPerMicroliter,
  calculateAncWithoutBands,
  combinedNeutrophilPercent,
} from './calculation';
import { createDefaultInput } from './types';
import { validateAncWithoutBandsInput } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

function ok(cond: unknown, msg: string): asserts cond {
  if (!cond) throw new Error(msg);
}

// Authoritative: WBC 5 ×10³/µL, NEUT 40% → 2,000 cells/µL
{
  const anc = absoluteNeutrophilCountCellsPerMicroliter(5, 40);
  ok(anc === 2000, `fixture ${anc}`);
}

{
  const combined = combinedNeutrophilPercent('segs_plus_bands', 35, 5);
  ok(combined === 40, 'segs+bands');
}

{
  let threw = false;
  try {
    combinedNeutrophilPercent('poly_plus_bands', 70, 40);
  } catch {
    threw = true;
  }
  ok(threw, 'sum > 100 throws');
}

{
  const r = calculateAncWithoutBands({
    wbcText: '5',
    labReportMode: 'neut',
    primaryPercentText: '40',
    bandsPercentText: '',
  });
  ok(r.ancCellsPerMicroliter === 2000, 'neut path');
}

{
  const v = validateAncWithoutBandsInput(createDefaultInput());
  ok(v.result != null && v.result.ancCellsPerMicroliter == null, 'blank');
}

{
  const next = {
    wbcText: '5',
    labReportMode: 'neut' as const,
    primaryPercentText: '40',
    bandsPercentText: '',
  };
  const switched = {
    ...next,
    labReportMode: 'segs_plus_bands' as const,
    bandsPercentText: '',
  };
  const partial = validateAncWithoutBandsInput(switched);
  ok(
    partial.result != null && partial.result.ancCellsPerMicroliter == null,
    'bands required in segs mode',
  );
}

{
  const example = calculateAncWithoutBands(WORKED_EXAMPLE.inputs);
  assert.equal(example.ancCellsPerMicroliter, WORKED_EXAMPLE.outputs.ancCellsPerMicroliter);
  assert.equal(
    example.combinedNeutrophilPercent,
    WORKED_EXAMPLE.outputs.combinedNeutrophilPercent,
  );
  assert.equal(example.statusHeadline, WORKED_EXAMPLE.outputs.statusHeadline);
  assert.equal(example.statusDetail, WORKED_EXAMPLE.outputs.statusDetail);
}

console.log('anc-without-bands calculation.test.ts: ok');
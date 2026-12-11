/**
 * Independent fixtures for ACT Score Calculator.
 * Run: npx tsx src/tools/calculators/act-score/calculation.test.ts
 */

import {
  buildActScoreResult,
  compositeFromScaled,
  convertRawToScaled,
} from './calculation';
import { SECTION_MAX } from './conversion-tables';
import { applyActScoreEdit, evaluateActScore } from './validation';
import { createDefaultInput } from './types';
import { WORKED_EXAMPLE } from './worked-example';

function assert(cond: boolean, msg: string): void {
  if (!cond) throw new Error(msg);
}

// TEST 1 — valid section inputs
{
  assert(convertRawToScaled('english', 40) != null, 'E40');
  assert(convertRawToScaled('math', 30) != null, 'M30');
  assert(convertRawToScaled('reading', 20) != null, 'R20');
  assert(convertRawToScaled('science', 20) != null, 'S20');
}

// TEST 2 — section maxima
{
  assert(SECTION_MAX.english === 75, 'E max');
  assert(SECTION_MAX.math === 60, 'M max');
  assert(SECTION_MAX.reading === 40, 'R max');
  assert(SECTION_MAX.science === 40, 'S max');
  assert(convertRawToScaled('english', 75) === 36, 'E75→36');
  assert(convertRawToScaled('math', 60) === 36, 'M60→36');
  assert(convertRawToScaled('reading', 40) === 36, 'R40→36');
  assert(convertRawToScaled('science', 40) === 36, 'S40→36');
}

// TEST 3 — invalid raw
{
  assert(convertRawToScaled('english', -1) == null, 'neg');
  assert(convertRawToScaled('english', 76) == null, 'over');
  assert(convertRawToScaled('math', 60.5) == null, 'decimal');
  assert(convertRawToScaled('reading', Number.NaN) == null, 'nan');
  assert(convertRawToScaled('science', Number.POSITIVE_INFINITY) == null, 'inf');
}

// TEST 4 — Omni FAQ fixture English 45 → 21
{
  assert(convertRawToScaled('english', 45) === 21, 'E45→21');
  assert(convertRawToScaled('english', 0) === 1, 'E0→1');
}

// TEST 5 — composite known scaled
{
  assert(compositeFromScaled(30, 28, 32, 30) === 30, 'composite 30');
}

// TEST 6 — rounding
{
  assert(compositeFromScaled(27, 24, 25, 25) === 25, '25.25→25');
  // 27+25+25+26 = 103 / 4 = 25.75 → 26
  assert(compositeFromScaled(27, 25, 25, 26) === 26, '25.75→26');
  // .5 rounds up via Math.round
  assert(compositeFromScaled(30, 30, 30, 32) === 31, '30.5→31');
}

// TEST 7 — incomplete inputs
{
  const partial = evaluateActScore(
    applyActScoreEdit(createDefaultInput(), { englishRaw: '45' }),
  );
  assert(partial.result == null && partial.incomplete, 'incomplete');
}

// TEST 8 — dynamic recalc
{
  const full = evaluateActScore(
    applyActScoreEdit(createDefaultInput(), {
      englishRaw: '45',
      mathRaw: '40',
      readingRaw: '30',
      scienceRaw: '30',
    }),
  );
  assert(full.result != null, 'full');
  assert(full.result!.english.scaled === 21, 'scaled E');
  const next = evaluateActScore(
    applyActScoreEdit(createDefaultInput(), {
      englishRaw: '75',
      mathRaw: '60',
      readingRaw: '40',
      scienceRaw: '40',
    }),
  );
  assert(next.result!.composite === 36, 'perfect 36');
  assert(next.result!.composite !== full.result!.composite, 'changed');
}

// TEST 9 — reset shape
{
  const blank = evaluateActScore(createDefaultInput());
  assert(blank.result == null && blank.incomplete, 'blank');
}

// TEST 10 — share fields present
{
  const full = evaluateActScore(
    applyActScoreEdit(createDefaultInput(), {
      englishRaw: '50',
      mathRaw: '45',
      readingRaw: '32',
      scienceRaw: '32',
    }),
  );
  assert(full.result != null, 'shareable');
  assert(full.result!.summaryText.includes('Composite'), 'summary');
  assert(full.result!.composite >= 1 && full.result!.composite <= 36, 'range');
}

{
  const result = buildActScoreResult({
    englishRaw: WORKED_EXAMPLE.inputs.englishRaw,
    mathRaw: WORKED_EXAMPLE.inputs.mathRaw,
    readingRaw: WORKED_EXAMPLE.inputs.readingRaw,
    scienceRaw: WORKED_EXAMPLE.inputs.scienceRaw,
  });
  assert(result != null, 'worked example result');
  assert(result!.english.scaled === WORKED_EXAMPLE.outputs.englishScaled, 'worked E');
  assert(result!.math.scaled === WORKED_EXAMPLE.outputs.mathScaled, 'worked M');
  assert(result!.reading.scaled === WORKED_EXAMPLE.outputs.readingScaled, 'worked R');
  assert(result!.science.scaled === WORKED_EXAMPLE.outputs.scienceScaled, 'worked S');
  assert(
    Math.abs(result!.averageExact - WORKED_EXAMPLE.outputs.averageExact) < 1e-6,
    'worked avg',
  );
  assert(result!.composite === WORKED_EXAMPLE.outputs.composite, 'worked composite');
  assert(result!.summaryText === WORKED_EXAMPLE.outputs.summaryText, 'worked summary');
}

console.log('act-score calculation.test.ts: all fixtures passed');

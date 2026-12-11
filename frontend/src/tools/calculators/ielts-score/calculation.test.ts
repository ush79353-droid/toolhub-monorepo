/**
 * IELTS Score Calculator fixtures.
 * Run: npx tsx src/tools/calculators/ielts-score/calculation.test.ts
 */

import assert from 'node:assert/strict';
import {
  buildIeltsScoreResult,
  calculateSpeakingAssessment,
  calculateWritingAssessment,
  calculateWritingFromTasks,
  formatBand,
  getAcademicReadingBandScore,
  getGeneralTrainingReadingBandScore,
  getListeningBandScore,
  getReadingBandScore,
  roundIELTSOverallBand,
} from './calculation';
import { createBlankInput, createDefaultInput } from './types';
import { evaluateIeltsScore, resetIELTSCalculator } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

// TEST 1 — overall 7.0 from 7.5/7.0/6.5/7.0
{
  const result = buildIeltsScoreResult({
    testType: 'academic',
    listeningCorrect: 32, // → 7.5
    readingCorrect: 30, // → 7.0 academic
    writingBand: 6.5,
    speakingBand: 7.0,
  });
  assert.ok(result);
  assert.equal(result!.listeningBand, 7.5);
  assert.equal(result!.readingBand, 7.0);
  assert.equal(result!.overallBand, 7.0);
  assert.equal(formatBand(result!.overallBand), '7.0');
}

// TEST 2 — rounding down 6.125 → 6.0
{
  assert.equal(roundIELTSOverallBand(6.125), 6.0);
}

// TEST 3 — rounding to half 6.25 → 6.5
{
  assert.equal(roundIELTSOverallBand(6.25), 6.5);
  assert.equal(roundIELTSOverallBand(6.5), 6.5);
  assert.equal(roundIELTSOverallBand(6.625), 6.5);
}

// TEST 4 — rounding up 6.75 → 7.0
{
  assert.equal(roundIELTSOverallBand(6.75), 7.0);
  assert.equal(roundIELTSOverallBand(7.0), 7.0);
  assert.equal(roundIELTSOverallBand(6.0), 6.0);
}

// TEST 5 — listening conversion samples
{
  assert.equal(getListeningBandScore(40), 9.0);
  assert.equal(getListeningBandScore(39), 9.0);
  assert.equal(getListeningBandScore(32), 7.5);
  assert.equal(getListeningBandScore(30), 7.0);
  assert.equal(getListeningBandScore(23), 6.0);
  assert.equal(getListeningBandScore(0), 0.0);
  assert.equal(getListeningBandScore(41), null);
  assert.equal(getListeningBandScore(-1), null);
}

// TEST 6 — academic reading
{
  assert.equal(getAcademicReadingBandScore(40), 9.0);
  assert.equal(getAcademicReadingBandScore(33), 7.5);
  assert.equal(getAcademicReadingBandScore(30), 7.0);
  assert.equal(getAcademicReadingBandScore(23), 6.0);
}

// TEST 7 — general training reading
{
  assert.equal(getGeneralTrainingReadingBandScore(40), 9.0);
  assert.equal(getGeneralTrainingReadingBandScore(39), 8.5);
  assert.equal(getGeneralTrainingReadingBandScore(34), 7.0);
  assert.equal(getGeneralTrainingReadingBandScore(30), 6.0);
  assert.equal(getGeneralTrainingReadingBandScore(0), 0.0);
}

// TEST 8 — test type switching changes reading band
{
  assert.equal(getReadingBandScore(30, 'academic'), 7.0);
  assert.equal(getReadingBandScore(30, 'general'), 6.0);
  const acad = evaluateIeltsScore({
    ...createDefaultInput(),
    testType: 'academic',
    readingCorrect: '30',
  });
  const gen = evaluateIeltsScore({
    ...createDefaultInput(),
    testType: 'general',
    readingCorrect: '30',
  });
  assert.ok(acad.result && gen.result);
  assert.equal(acad.result!.readingBand, 7.0);
  assert.equal(gen.result!.readingBand, 6.0);
}

// TEST 9 — writing assessment & Task 2 weighting
{
  assert.equal(calculateWritingAssessment(7, 7, 6.5, 6.5), 7.0);
  assert.equal(calculateWritingFromTasks(6.0, 7.5), 7.0); // (6+15)/3=7
  const criteria = evaluateIeltsScore({
    ...createDefaultInput(),
    writingMode: 'criteria',
    writingDirect: '',
    writingTa: '7.0',
    writingCc: '7.0',
    writingLr: '6.5',
    writingGra: '6.5',
  });
  assert.ok(criteria.result);
  assert.equal(criteria.writingBand, 7.0);
}

// TEST 10 — speaking assessment
{
  assert.equal(calculateSpeakingAssessment(7, 7, 6.5, 7.5), 7.0);
  const speaking = evaluateIeltsScore({
    ...createDefaultInput(),
    speakingMode: 'criteria',
    speakingDirect: '',
    speakingFc: '7.0',
    speakingLr: '7.0',
    speakingGra: '6.5',
    speakingPron: '7.5',
  });
  assert.ok(speaking.result);
  assert.equal(speaking.speakingBand, 7.0);
}

// TEST 11 — invalid inputs
{
  const bad = evaluateIeltsScore({
    ...createDefaultInput(),
    listeningCorrect: '41',
    writingDirect: '7.25',
  });
  assert.equal(bad.result, null);
  assert.ok(bad.errors.listeningCorrect || bad.errors.writingDirect);
}

// TEST 12 — incomplete modules
{
  const partial = evaluateIeltsScore({
    ...createBlankInput(),
    listeningCorrect: '30',
    readingCorrect: '30',
  });
  assert.equal(partial.result, null);
  assert.equal(partial.incomplete, true);
  assert.ok(partial.listeningBand != null);
}

// TEST 13 — reset
{
  const reset = resetIELTSCalculator('general');
  assert.equal(reset.testType, 'general');
  assert.equal(reset.listeningCorrect, '');
  assert.equal(reset.writingDirect, '');
}

// TEST 14 — share summary fields
{
  const result = buildIeltsScoreResult({
    testType: 'academic',
    listeningCorrect: 32,
    readingCorrect: 30,
    writingBand: 6.5,
    speakingBand: 7.0,
  });
  assert.ok(result);
  assert.match(result!.summaryText, /7\.0/);
  assert.match(result!.breakdownText, /Final overall band/);
}

// Default sample evaluates cleanly
{
  const def = evaluateIeltsScore(createDefaultInput());
  assert.ok(def.result);
  assert.equal(def.result!.overallBand, 7.0);
}

{
  const example = buildIeltsScoreResult(WORKED_EXAMPLE.inputs);
  assert.ok(example);
  assert.equal(example.listeningBand, WORKED_EXAMPLE.outputs.listeningBand);
  assert.equal(example.readingBand, WORKED_EXAMPLE.outputs.readingBand);
  assert.equal(example.writingBand, WORKED_EXAMPLE.outputs.writingBand);
  assert.equal(example.speakingBand, WORKED_EXAMPLE.outputs.speakingBand);
  assert.ok(
    Math.abs(example.averageExact - WORKED_EXAMPLE.outputs.averageExact) < 1e-6,
  );
  assert.equal(example.overallBand, WORKED_EXAMPLE.outputs.overallBand);
  assert.equal(
    example.descriptorLabel,
    WORKED_EXAMPLE.outputs.descriptorLabel,
  );
  assert.equal(example.summaryText, WORKED_EXAMPLE.outputs.summaryText);
}

console.log('ielts-score calculation.test.ts: all fixtures passed');

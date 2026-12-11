import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  calculateAiJobRisk,
  calculateOverallScore,
  classifyExposure,
  clampScore,
  uniqueResponsibilities,
} from './calculation';
import { createBlankInput, createEmptyInput } from './types';
import { evaluateAiJobRisk } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

describe('ai-job-risk-calculator', () => {
  it('classifies exposure bands', () => {
    assert.equal(classifyExposure(0).band, 'very-low');
    assert.equal(classifyExposure(20).band, 'very-low');
    assert.equal(classifyExposure(21).band, 'low');
    assert.equal(classifyExposure(40).band, 'low');
    assert.equal(classifyExposure(41).band, 'moderate');
    assert.equal(classifyExposure(60).band, 'moderate');
    assert.equal(classifyExposure(61).band, 'high');
    assert.equal(classifyExposure(80).band, 'high');
    assert.equal(classifyExposure(81).band, 'very-high');
    assert.equal(classifyExposure(100).band, 'very-high');
  });

  it('clamps scores to 0–100', () => {
    assert.equal(clampScore(-5), 0);
    assert.equal(clampScore(150), 100);
    assert.equal(clampScore(64.4), 64);
  });

  it('deduplicates responsibilities', () => {
    assert.deepEqual(
      uniqueResponsibilities(['data-entry', 'data-entry', 'writing']),
      ['data-entry', 'writing']
    );
  });

  it('is deterministic for identical inputs', () => {
    const input = createEmptyInput();
    const a = calculateAiJobRisk(input);
    const b = calculateAiJobRisk(input);
    assert.equal(a.overallScore, b.overallScore);
    assert.equal(a.band, b.band);
    assert.equal(a.explanation, b.explanation);
  });

  it('routine data-entry scores higher than managing people', () => {
    const high = calculateOverallScore({
      occupation: 'Clerk',
      industry: 'Retail',
      responsibilities: ['data-entry', 'administrative'],
      otherResponsibility: '',
      workCharacteristic: 'repetitive',
      aiUsage: 'not-used',
    });
    const low = calculateOverallScore({
      occupation: 'Manager',
      industry: 'Healthcare',
      responsibilities: ['managing-people', 'healthcare'],
      otherResponsibility: '',
      workCharacteristic: 'interpersonal',
      aiUsage: 'regular',
    });
    assert.ok(high > low, `expected ${high} > ${low}`);
    assert.ok(high >= 61, `routine path should be high-ish, got ${high}`);
    assert.ok(low <= 55, `people-care path should be lower, got ${low}`);
  });

  it('default Software Developer example produces finite mid/high score', () => {
    const r = calculateAiJobRisk(createEmptyInput());
    assert.ok(r.overallScore >= 0 && r.overallScore <= 100);
    assert.equal(r.tasks.length, 2);
    assert.ok(r.explanation.includes('Software Developer'));
    assert.ok(r.recommendations.length >= 3);
    assert.equal(r.dimensions.length, 7);
  });

  it('physical-only path trends lower than digital routine path', () => {
    const physical = calculateOverallScore({
      occupation: 'Technician',
      industry: 'Construction',
      responsibilities: ['physical-manual', 'equipment'],
      otherResponsibility: '',
      workCharacteristic: 'physical',
      aiUsage: 'occasional',
    });
    const digital = calculateOverallScore({
      occupation: 'Analyst',
      industry: 'Finance',
      responsibilities: ['data-entry', 'financial-analysis'],
      otherResponsibility: '',
      workCharacteristic: 'repetitive',
      aiUsage: 'not-used',
    });
    assert.ok(digital > physical);
  });

  it('validation requires occupation, industry, responsibilities, work, AI usage', () => {
    const blank = evaluateAiJobRisk(createBlankInput());
    assert.equal(blank.result, null);
    assert.ok(blank.errors.occupation);
    assert.ok(blank.errors.industry);
    assert.ok(blank.errors.responsibilities);
    assert.ok(blank.errors.workCharacteristic);
    assert.ok(blank.errors.aiUsage);
  });

  it('other responsibility requires description when selected', () => {
    const r = evaluateAiJobRisk({
      ...createEmptyInput(),
      responsibilities: ['other'],
      otherResponsibility: '',
    });
    assert.equal(r.result, null);
    assert.ok(r.errors.otherResponsibility);
  });

  it('explanations differ when responsibilities change', () => {
    const a = calculateAiJobRisk({
      ...createEmptyInput(),
      responsibilities: ['data-entry'],
      workCharacteristic: 'repetitive',
    });
    const b = calculateAiJobRisk({
      ...createEmptyInput(),
      responsibilities: ['managing-people'],
      workCharacteristic: 'interpersonal',
      industry: 'Education',
    });
    assert.notEqual(a.explanation, b.explanation);
    assert.notEqual(a.overallScore, b.overallScore);
  });
});

const worked = calculateAiJobRisk({
  occupation: WORKED_EXAMPLE.inputs.occupation,
  industry: WORKED_EXAMPLE.inputs.industry,
  responsibilities: [...WORKED_EXAMPLE.inputs.responsibilities],
  otherResponsibility: WORKED_EXAMPLE.inputs.otherResponsibility,
  workCharacteristic: WORKED_EXAMPLE.inputs.workCharacteristic,
  aiUsage: WORKED_EXAMPLE.inputs.aiUsage,
});
assert.equal(worked.overallScore, WORKED_EXAMPLE.outputs.overallScore);
assert.equal(worked.band, WORKED_EXAMPLE.outputs.band);
assert.equal(worked.bandLabel, WORKED_EXAMPLE.outputs.bandLabel);

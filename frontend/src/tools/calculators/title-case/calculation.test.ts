import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  convertText,
  convertToCapitalizeEachWord,
  convertToStyledTitleCase,
  generateTitleCaseResult,
} from './calculation';
import { evaluateTitleCase } from './validation';
import { createEmptyInput } from './types';
import { WORKED_EXAMPLE } from './worked-example';

const RUNNING = 'working to walk with data in the modern world';

describe('title case styles', () => {
  it('TEST 1 — basic custom title case (fox)', () => {
    const out = convertToStyledTitleCase(
      'the quick brown fox jumps over the lazy dog',
      'custom'
    );
    assert.equal(out, 'The Quick Brown Fox Jumps Over the Lazy Dog');
  });

  it('running example — AP', () => {
    assert.equal(
      convertToStyledTitleCase(RUNNING, 'ap'),
      'Working to Walk with Data in the Modern World'
    );
  });

  it('running example — APA (With capitalized)', () => {
    assert.equal(
      convertToStyledTitleCase(RUNNING, 'apa'),
      'Working to Walk With Data in the Modern World'
    );
  });

  it('running example — Chicago / MLA', () => {
    const expected = 'Working to Walk with Data in the Modern World';
    assert.equal(convertToStyledTitleCase(RUNNING, 'chicago'), expected);
    assert.equal(convertToStyledTitleCase(RUNNING, 'mla'), expected);
  });

  it('first and last words always capital', () => {
    assert.equal(
      convertToStyledTitleCase('the end of the road for the', 'chicago'),
      'The End of the Road for The'
    );
  });

  it('subtitle after colon', () => {
    assert.equal(
      convertToStyledTitleCase('data science: an overview of methods', 'apa'),
      'Data Science: An Overview of Methods'
    );
  });

  it('hyphenated major words', () => {
    assert.equal(
      convertToStyledTitleCase('decision-making in modern teams', 'chicago'),
      'Decision-Making in Modern Teams'
    );
  });
});

describe('other case types', () => {
  it('TEST 2 — sentence case', () => {
    assert.equal(
      convertText(
        'HELLO WORLD. THIS IS A TITLE CASE CONVERTER.',
        'sentence',
        'ap'
      ),
      'Hello world. This is a title case converter.'
    );
  });

  it('TEST 3 — lowercase', () => {
    assert.equal(convertText('HELLO WORLD', 'lower', 'ap'), 'hello world');
  });

  it('TEST 4 — uppercase', () => {
    assert.equal(convertText('hello world', 'upper', 'ap'), 'HELLO WORLD');
  });

  it('TEST 5 — capitalize each word', () => {
    assert.equal(
      convertToCapitalizeEachWord('hello world from omega calculators'),
      'Hello World From Omega Calculators'
    );
  });

  it('preserves newlines', () => {
    assert.equal(
      convertText('hello\nworld', 'upper', 'ap'),
      'HELLO\nWORLD'
    );
  });
});

describe('evaluate / empty', () => {
  it('empty → null result', () => {
    assert.equal(evaluateTitleCase(createEmptyInput()).result, null);
  });

  it('generate includes counts', () => {
    const r = generateTitleCaseResult('Hello world', 'upper', 'ap');
    assert.equal(r.output, 'HELLO WORLD');
    assert.equal(r.wordCount, 2);
    assert.ok(r.charCount >= 11);
  });

  it('worked example locks SEO literals', () => {
    const r = generateTitleCaseResult(
      WORKED_EXAMPLE.inputs.text,
      WORKED_EXAMPLE.inputs.caseType,
      WORKED_EXAMPLE.inputs.titleStyle,
    );
    assert.equal(r.output, WORKED_EXAMPLE.outputs.output);
    assert.equal(r.caseTypeLabel, WORKED_EXAMPLE.outputs.caseTypeLabel);
    assert.equal(r.titleStyleLabel, WORKED_EXAMPLE.outputs.titleStyleLabel);
    assert.equal(r.charCount, WORKED_EXAMPLE.outputs.charCount);
    assert.equal(r.wordCount, WORKED_EXAMPLE.outputs.wordCount);
  });
});

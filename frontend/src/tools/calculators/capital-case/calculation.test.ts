import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  convertToAlternatingCase,
  convertToCamelCase,
  convertToCapitalCase,
  convertToConstantCase,
  convertToKebabCase,
  convertToLowerCase,
  convertToPascalCase,
  convertToSentenceCase,
  convertToSnakeCase,
  convertToUpperCase,
} from './calculation';
import { evaluateCapitalCase } from './validation';
import { createEmptyInput } from './types';
import { WORKED_EXAMPLE } from './worked-example';

describe('capital case', () => {
  it('TEST 1 — welcome to omega calculators', () => {
    assert.equal(
      convertToCapitalCase('welcome to omega calculators'),
      'Welcome To Omega Calculators'
    );
  });

  it('TEST 2 — the quick brown fox…', () => {
    assert.equal(
      convertToCapitalCase(
        'the quick brown fox jumps over the lazy dog'
      ),
      'The Quick Brown Fox Jumps Over The Lazy Dog'
    );
  });

  it('TEST 3 — punctuation', () => {
    assert.equal(
      convertToCapitalCase('hello, world! welcome to omega.'),
      'Hello, World! Welcome To Omega.'
    );
  });

  it('TEST 4 — multiline', () => {
    assert.equal(
      convertToCapitalCase(
        'welcome to omega calculators\n\nbuild your own calculator'
      ),
      'Welcome To Omega Calculators\n\nBuild Your Own Calculator'
    );
  });

  it('hyphen and apostrophe', () => {
    assert.equal(convertToCapitalCase("it's well-known"), "It's Well-Known");
  });

  it('Unicode', () => {
    assert.equal(convertToCapitalCase('café résumé'), 'Café Résumé');
  });
});

describe('other styles', () => {
  it('TEST 5 — UPPERCASE', () => {
    assert.equal(convertToUpperCase('omega calculator'), 'OMEGA CALCULATOR');
  });

  it('TEST 6 — lowercase', () => {
    assert.equal(convertToLowerCase('OMEGA CALCULATOR'), 'omega calculator');
  });

  it('TEST 7 — camelCase', () => {
    assert.equal(
      convertToCamelCase('omega calculator tool'),
      'omegaCalculatorTool'
    );
  });

  it('PascalCase', () => {
    assert.equal(
      convertToPascalCase('omega calculator tool'),
      'OmegaCalculatorTool'
    );
  });

  it('TEST 8 — snake_case', () => {
    assert.equal(
      convertToSnakeCase('omega calculator tool'),
      'omega_calculator_tool'
    );
  });

  it('TEST 9 — kebab-case', () => {
    assert.equal(
      convertToKebabCase('omega calculator tool'),
      'omega-calculator-tool'
    );
  });

  it('CONSTANT_CASE', () => {
    assert.equal(
      convertToConstantCase('Omega Calculator Tool'),
      'OMEGA_CALCULATOR_TOOL'
    );
  });

  it('sentence case', () => {
    assert.equal(
      convertToSentenceCase(
        'welcome to omega calculators. build your own calculator.'
      ),
      'Welcome to omega calculators. Build your own calculator.'
    );
  });

  it('alternating case', () => {
    assert.equal(
      convertToAlternatingCase('omega calculators'),
      'oMeGa cAlCuLaToRs'
    );
  });
});

describe('evaluateCapitalCase', () => {
  it('TEST 10 — empty input', () => {
    const { result, errors } = evaluateCapitalCase(createEmptyInput());
    assert.equal(result, null);
    assert.equal(errors.form, undefined);
  });

  it('checkbox off forces capital', () => {
    const { result } = evaluateCapitalCase({
      text: 'hello world',
      chooseDifferent: false,
      caseStyle: 'upper',
    });
    assert.equal(result?.output, 'Hello World');
    assert.equal(result?.style, 'capital');
  });

  it('checkbox on uses selected style', () => {
    const { result } = evaluateCapitalCase({
      text: 'omega calculator tool',
      chooseDifferent: true,
      caseStyle: 'camel',
    });
    assert.equal(result?.output, 'omegaCalculatorTool');
  });

  it('FAQ — I live in the US', () => {
    assert.equal(
      convertToCapitalCase('I live in the US'),
      'I Live In The Us'
    );
  });
});

assert.equal(
  convertToCapitalCase(WORKED_EXAMPLE.inputs.text),
  WORKED_EXAMPLE.outputs.result
);

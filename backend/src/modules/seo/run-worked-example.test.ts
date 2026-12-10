import assert from 'node:assert/strict';
import test from 'node:test';
import {
  applyCalculatorWorkedExample,
  formatExampleValue,
  replaceWorkedExample,
} from './run-worked-example';

test('formats a calculator object without inventing fields', () => {
  assert.deepEqual(formatExampleValue(9556.520843303564), ['9,556.52']);
  assert.deepEqual(formatExampleValue({ emi: 9556.52, note: 'ok' }), ['emi: 9,556.52', 'note: ok']);
});

test('replaces only the worked example section', () => {
  const next = replaceWorkedExample(
    '## Short introduction\n\nHello.\n\n## Worked example\n\nWrong 9,044.\n\n## Assumptions\n\nFixed rate.\n',
    '- EMI: 9,556.52',
  );
  assert.match(next, /## Worked example\n\n- EMI: 9,556\.52/);
  assert.doesNotMatch(next, /9,044/);
  assert.match(next, /## Assumptions/);
});

test('runs Home Loan EMI through calculation.ts', () => {
  const run = applyCalculatorWorkedExample({
    componentKey: 'HomeLoanEmiCalculator',
    call: {
      exportName: 'calculateEmi',
      argsJson: JSON.stringify({
        principal: 1_000_000,
        annualRatePercent: 8,
        paymentCount: 180,
      }),
      setup: 'Principal PKR 1,000,000, 8% annual interest, 15 years.',
    },
    markdown: '## Short introduction\n\nAn EMI estimate.\n\n## Worked example\n\nEMI is about 9,044.\n',
  });
  assert.equal(run.error, null);
  assert.match(run.markdown, /9,556\.52/);
  assert.doesNotMatch(run.markdown, /9,044/);
});

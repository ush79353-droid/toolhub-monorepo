import assert from 'node:assert/strict';
import test from 'node:test';
import {
  SECTION_PARAGRAPH_MAX,
  clipSeoRaw,
  clipStringList,
  fitMetaTitle,
  seoContentSchema,
  stripArticleFaqSection,
  toPublicGuide,
} from './content';
import { separateVerifiedFormula } from './verified-formula';

test('drops the brand suffix when the title would pass 70 characters', () => {
  const over =
    'BMI Calculator for Teens with Healthy Weight Results | Omega Calculators';
  assert.ok(over.length > 70);
  assert.equal(
    fitMetaTitle(over),
    'BMI Calculator for Teens with Healthy Weight Results'
  );
  assert.equal(
    fitMetaTitle('Loan Calculator with Payment | Omega Calculators'),
    'Loan Calculator with Payment | Omega Calculators'
  );
});

test('clipStringList merges overflow paragraphs into the last slot', () => {
  const paragraphs = Array.from({ length: 18 }, (_, index) => `P${index + 1}`);
  const clipped = clipStringList(paragraphs, SECTION_PARAGRAPH_MAX, 5000, {
    mergeExtra: true,
  });
  assert.ok(Array.isArray(clipped));
  assert.equal(clipped.length, SECTION_PARAGRAPH_MAX);
  assert.equal(clipped[0], 'P1');
  assert.equal(clipped[14], 'P15');
  assert.equal(clipped[15], 'P16\n\nP17\n\nP18');
});

test('clipStringList truncates bullets without merging', () => {
  const bullets = Array.from({ length: 15 }, (_, index) => `B${index + 1}`);
  assert.deepEqual(clipStringList(bullets, 12, 500), bullets.slice(0, 12));
});

test('clipSeoRaw keeps over-split sections inside the Zod limit', () => {
  const paragraphs = Array.from({ length: 20 }, (_, index) => `Paragraph ${index + 1}.`);
  const raw = {
    metaTitle: 'Mortgage Comparison Calculator',
    metaDescription: 'Compare two mortgage options side by side.',
    keywords: 'mortgage comparison calculator',
    primaryKeyword: 'mortgage comparison calculator',
    disclaimer: 'Educational only. Not financial advice.',
    sections: [
      {
        id: 'what-this-covers',
        title: 'What this covers',
        paragraphs: ['Intro about mortgage comparison.'],
        bullets: [],
        formula: '',
        formulaNote: '',
      },
      {
        id: 'how-to-use',
        title: 'How to use',
        paragraphs,
        bullets: Array.from({ length: 20 }, (_, index) => `Step ${index + 1}`),
        formula: '',
        formulaNote: '',
      },
      {
        id: 'how-it-works',
        title: 'How it works',
        paragraphs: ['Rates and terms drive the comparison.'],
        bullets: [],
        formula: '',
        formulaNote: '',
      },
      {
        id: 'worked-example',
        title: 'Example',
        paragraphs: ['This example is illustrative only.'],
        bullets: [],
        formula: '',
        formulaNote: '',
      },
      {
        id: 'how-to-read',
        title: 'How to read',
        paragraphs: ['Read the monthly figure first.'],
        bullets: [],
        formula: '',
        formulaNote: '',
      },
      {
        id: 'mistakes',
        title: 'Mistakes',
        paragraphs: ['Do not mix monthly and yearly rates.'],
        bullets: [],
        formula: '',
        formulaNote: '',
      },
    ],
    faqs: [
      { question: 'What does it compare?', answer: 'Two loan options.' },
      { question: 'Is it advice?', answer: 'No.' },
      { question: 'Can rates change?', answer: 'Yes.' },
    ],
    links: [
      { slug: 'loan-calculator', anchor: 'Loan calculator' },
      { slug: 'mortgage-calculator', anchor: 'Mortgage calculator' },
      { slug: 'refinance-calculator', anchor: 'Refinance calculator' },
    ],
  };

  const clipped = clipSeoRaw(raw);
  const parsed = seoContentSchema.parse(clipped);
  assert.equal(parsed.sections[1]?.paragraphs.length, SECTION_PARAGRAPH_MAX);
  assert.equal(parsed.sections[1]?.bullets.length, 12);
  assert.match(parsed.sections[1]?.paragraphs[15] ?? '', /Paragraph 20\./);
});

test('legacy drafts without markdown fields still parse', () => {
  const legacy = {
    metaTitle: 'Mortgage Comparison Calculator',
    metaDescription: 'Compare two mortgage options side by side.',
    keywords: 'mortgage comparison calculator',
    primaryKeyword: 'mortgage comparison calculator',
    disclaimer: 'Educational only. Not financial advice.',
    sections: [
      {
        id: 'what-this-covers',
        title: 'What this covers',
        paragraphs: ['Intro about mortgage comparison.'],
        bullets: [],
        formula: '',
        formulaNote: '',
      },
    ],
    faqs: [{ question: 'What does it compare?', answer: 'Two loan options.' }],
    links: [{ slug: 'loan-calculator', anchor: 'Loan calculator' }],
  };
  const parsed = seoContentSchema.parse(legacy);
  assert.equal(parsed.articleMarkdown, '');
  assert.equal(parsed.verifiedFormula, '');
  assert.equal(parsed.verifiedFormulaNote, '');
  assert.equal(parsed.links[0]?.proposed, false);
  assert.equal(parsed.sections[0]?.markdown, '');
});

test('drops an FAQ section from article markdown and keeps the faqs array', () => {
  const markdown = stripArticleFaqSection(`## Worked example

A $25,000 car.

## FAQs

1. What is an EMI?

A fixed payment.

## Related notes

Still here.
`);
  assert.match(markdown, /Worked example/);
  assert.match(markdown, /Related notes/);
  assert.doesNotMatch(markdown, /What is an EMI/);
});

test('lifts a TeX payment formula out of Verified method', () => {
  const article = [
    '## Short introduction',
    '',
    'Estimate the payment.',
    '',
    '## Verified method',
    '',
    'The loan payment calculations use the following formulas:',
    '',
    '- **Monthly Payment (Amortizing Loans):** ( M = P \\frac{r(1 + r)^n}{(1 + r)^n - 1} )',
    '',
    'where: ( M ) = total monthly payment ( P ) = principal',
    '',
    '## How to use the tool',
    '',
    'Enter the amount.',
  ].join('\n');
  const split = separateVerifiedFormula(article);
  assert.equal(split.formula, 'M = P \\frac{r(1 + r)^n}{(1 + r)^n - 1}');
  assert.match(split.note, /total monthly payment/);
  assert.doesNotMatch(split.markdown, /\\frac/);
  assert.match(split.markdown, /Monthly Payment/);
  assert.match(split.markdown, /How to use the tool/);

  const clipped = clipSeoRaw({
    metaTitle: 'Loan Calculator with Payment | Omega Calculators',
    metaDescription: 'Enter amount, rate, and term. See the monthly payment.',
    keywords: 'loan calculator',
    primaryKeyword: 'loan calculator',
    disclaimer: 'Educational only.',
    articleMarkdown: article,
    faqs: [],
    links: [],
  });
  const parsed = seoContentSchema.parse(clipped);
  assert.equal(parsed.verifiedFormula, split.formula);
  const guide = toPublicGuide(parsed);
  assert.equal(guide.verifiedFormula, split.formula);
  assert.doesNotMatch(guide.articleMarkdown, /\\frac/);
});

import assert from 'node:assert/strict';
import test from 'node:test';
import type { SeoContent } from './content';
import { sameKeywordMeaning, validateDraft } from './validate-draft';

function words(count: number): string {
  return Array.from({ length: count }, () => 'payment').join(' ');
}

function content(overrides: Partial<SeoContent> = {}): SeoContent {
  const base: SeoContent = {
    metaTitle: 'Auto Loan Calculator — Monthly Payment',
    metaDescription: 'Estimate an auto loan payment from price, rate, term, and down payment.',
    keywords: 'auto loan calculator, car payment calculator',
    primaryKeyword: 'auto loan calculator',
    h1: 'Auto loan calculator',
    searchIntent: 'Calculate a car payment.',
    keywordMap: 'Primary: auto loan calculator',
    topicalNote: '',
    editorialNote: '',
    articleMarkdown: '',
    disclaimer: 'This calculator is educational and is not financial, tax, or investment advice.',
    sections: [
      { id: 'what-this-covers', title: 'What this covers', paragraphs: [words(40)], bullets: [], formula: '', formulaNote: '', markdown: '' },
      { id: 'how-to-use', title: 'How to use', paragraphs: ['Enter the price.'], bullets: [], formula: '', formulaNote: '', markdown: '' },
      { id: 'how-it-works', title: 'How it works', paragraphs: ['The term changes the payment.'], bullets: [], formula: '', formulaNote: '', markdown: '' },
      { id: 'worked-example', title: 'Example', paragraphs: ['This example is illustrative only.'], bullets: [], formula: '', formulaNote: '', markdown: '' },
      { id: 'how-to-read', title: 'How to read', paragraphs: ['Read the monthly figure first.'], bullets: [], formula: '', formulaNote: '', markdown: '' },
      { id: 'mistakes', title: 'Mistakes', paragraphs: ['Do not mix monthly and yearly rates.'], bullets: [], formula: '', formulaNote: '', markdown: '' },
    ],
    faqs: [
      { question: 'What is the payment?', answer: 'The payment is the amount due each month on the loan.' },
      { question: 'Does the rate change?', answer: 'This example uses one fixed rate for the whole term.' },
      { question: 'Is this an offer?', answer: 'No. It is an estimate for education, not a loan offer.' },
      { question: 'What is left out?', answer: 'Taxes, fees, and insurance are not part of this estimate.' },
    ],
    links: [
      { slug: 'loan-calculator', anchor: 'Loan Calculator', proposed: false },
      { slug: 'mortgage-calculator', anchor: 'Mortgage Calculator', proposed: false },
      { slug: 'interest-calculator', anchor: 'Interest Calculator', proposed: false },
    ],
    sources: [],
  };
  return { ...base, ...overrides };
}

const allowed = new Map([
  ['loan-calculator', 'Loan Calculator'],
  ['mortgage-calculator', 'Mortgage Calculator'],
  ['interest-calculator', 'Interest Calculator'],
]);

function check(overrides: Partial<SeoContent> = {}, extra: { keywords?: string[]; locked?: string; duplicate?: boolean; slugs?: Map<string, string> } = {}) {
  const body = content(overrides);
  return validateDraft({
    content: body,
    allowedKeywords: extra.keywords ?? ['auto loan calculator', 'car payment calculator'],
    lockedPrimary: extra.locked ?? body.primaryKeyword,
    allowedSlugs: extra.slugs ?? allowed,
    duplicatePrimary: extra.duplicate ?? false,
  });
}

test('accepts a draft whose only issue is an unverified formula', () => {
  const report = check({
    sections: content().sections.map((section, index) =>
      index === 2 ? { ...section, formula: 'M = P * r' } : section
    ),
  });
  assert.equal(report.ok, true);
  assert.ok(report.issues.some((issue) => issue.code === 'formula_unverified' && issue.severity === 'flag'));
});

test('does not block a short guide', () => {
  const sections = content().sections.map((section, index) =>
    index === 0 ? { ...section, paragraphs: ['A short explanation of the payment.'] } : section
  );
  const report = check({ sections, articleMarkdown: '## How to use\n\nEnter the price.' });
  assert.equal(report.ok, true);
  assert.equal(report.issues.some((issue) => issue.code === 'word_count'), false);
});

test('rejects an over-long title', () => {
  const report = check({ metaTitle: 'T'.repeat(71) });
  assert.equal(report.ok, false);
  assert.ok(report.issues.some((issue) => issue.code === 'title_length'));
});

test('rejects a primary keyword that DataForSEO did not return', () => {
  const report = check({ primaryKeyword: 'invented keyword' }, { locked: 'invented keyword' });
  assert.equal(report.ok, false);
  assert.ok(report.issues.some((issue) => issue.code === 'primary_not_in_research'));
});

test('rejects a slug that is not a live sibling calculator', () => {
  const report = check({
    links: [
      { slug: 'loan-calculator', anchor: 'Loan Calculator', proposed: false },
      { slug: 'missing-calculator', anchor: 'Missing', proposed: false },
      { slug: 'interest-calculator', anchor: 'Interest Calculator', proposed: false },
    ],
  });
  assert.equal(report.ok, false);
  assert.ok(report.issues.some((issue) => issue.code === 'dead_slug'));
});

test('rejects a missing disclaimer', () => {
  const report = check({ disclaimer: '   ' });
  assert.equal(report.ok, false);
  assert.ok(report.issues.some((issue) => issue.code === 'disclaimer_missing'));
});

test('allows a short FAQ list and a proposed topic without a slug', () => {
  const report = check({
    faqs: content().faqs.slice(0, 2),
    links: [{ slug: '', anchor: 'Car affordability calculator', proposed: true }],
  });
  assert.equal(report.ok, true);
  assert.equal(report.issues.some((issue) => issue.code === 'faq_count' || issue.code === 'link_count'), false);
});

test('accepts a grammatical primary-keyword variation', () => {
  assert.equal(sameKeywordMeaning('Auto Loan Calculator', 'the auto loan calculator'), true);
  const report = check(
    { primaryKeyword: 'The Auto Loan Calculator' },
    { locked: 'auto loan calculator', keywords: ['auto loan calculator'] }
  );
  assert.equal(report.ok, true);
});

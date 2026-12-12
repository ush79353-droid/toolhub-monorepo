import assert from 'node:assert/strict';
import test from 'node:test';
import type { SeoContent } from './content';
import { buildRevisionBrief } from './openai.prompt';
import { sameKeywordMeaning, validateDraft } from './validate-draft';

function words(count: number): string {
  return Array.from({ length: count }, () => 'payment').join(' ');
}

function content(overrides: Partial<SeoContent> = {}): SeoContent {
  const base: SeoContent = {
    metaTitle: 'Auto Loan Calculator | Omega Calculators',
    metaDescription: 'Estimate an auto loan payment from price, rate, term, and down payment.',
    keywords: 'auto loan calculator, car payment calculator',
    primaryKeyword: 'auto loan calculator',
    h1: 'Auto loan calculator',
    searchIntent: 'Calculate a car payment.',
    keywordMap: 'Primary: auto loan calculator',
    topicalNote: '',
    editorialNote: '',
    articleMarkdown: '',
    verifiedFormula: '',
    verifiedFormulaNote: '',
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
  const report = check({
    sections,
    articleMarkdown: '## Short introduction\n\nA short explanation.\n\n## How to use\n\nEnter the price.',
  });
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

test('does not warn when the brand suffix would exceed 70 characters', () => {
  const report = check({
    metaTitle: 'BMI Calculator for Teens with Healthy Weight Results',
  });
  assert.equal(report.ok, true);
  assert.equal(report.issues.some((issue) => issue.code === 'title_brand'), false);
});

test('warns when a meta title omits the brand suffix', () => {
  const report = check({ metaTitle: 'Auto Loan Calculator' });
  assert.equal(report.ok, true);
  const issue = report.issues.find((item) => item.code === 'title_brand');
  assert.equal(issue?.severity, 'flag');
});

test('rejects an article that does not open with a level-2 heading', () => {
  const report = check({
    articleMarkdown: '**Short introduction** The tool estimates a payment.\n\n## How to use\n\nEnter the price.',
  });
  assert.equal(report.ok, false);
  assert.ok(report.issues.some((issue) => issue.code === 'markdown_opening_heading' || issue.code === 'bold_section_title'));
});

test('rejects a combined size-chart heading and a one-row table', () => {
  const report = check({
    articleMarkdown: [
      '## Short introduction',
      '',
      'This estimates a payment.',
      '',
      '## Size chart or reference table',
      '',
      '| Description | Value |',
      '| --- | --- |',
      '| PMI cancellation LTV | 80% |',
    ].join('\n'),
  });
  assert.equal(report.ok, false);
  assert.ok(report.issues.some((issue) => issue.code === 'ambiguous_table_heading'));
  assert.ok(report.issues.some((issue) => issue.code === 'single_row_table'));
});

test('rejects a table that has no heading of its own', () => {
  const report = check({
    articleMarkdown: [
      '## Short introduction',
      '',
      'A short explanation.',
      '',
      '## Common mistakes',
      '',
      '- Mixing the rate period.',
      '',
      '| Result | Amount |',
      '| --- | --- |',
      '| EMI | 27221 |',
      '| Total paid | 4483747 |',
    ].join('\n'),
  });
  assert.equal(report.ok, false);
  assert.ok(report.issues.some((issue) => issue.code === 'table_missing_heading'));
});

test('rejects a calculation-results table that has only one result', () => {
  const report = check({
    articleMarkdown: [
      '## Short introduction',
      '',
      'This converts feet to inches.',
      '',
      '## Worked example',
      '',
      '### Calculation results',
      '',
      'The result of the example calculation is:',
      '',
      '| Feet | Inches |',
      '| --- | --- |',
      '| 8 | 0 |',
    ].join('\n'),
  });
  assert.equal(report.ok, false);
  assert.ok(report.issues.some((issue) => issue.code === 'single_row_table'));
});

test('allows a sentence between a reference-table heading and the table', () => {
  const report = check({
    articleMarkdown: [
      '## Short introduction',
      '',
      'This estimates a payment.',
      '',
      '## Reference table',
      '',
      'The table below represents common compounding options and their frequencies:',
      '',
      '| Compounding Frequency | Periods per Year |',
      '| --- | --- |',
      '| Daily | 365 |',
      '| Weekly | 52 |',
    ].join('\n'),
  });
  assert.equal(report.ok, true);
});

test('rejects a numbered list that turns into bullets', () => {
  const report = check({
    articleMarkdown: [
      '## Short introduction',
      '',
      'A short explanation.',
      '',
      '## How to use the tool',
      '',
      '1. Enter the price.',
      '2. Enter the rate.',
      '- Loan amount: amount financed.',
    ].join('\n'),
  });
  assert.equal(report.ok, false);
  assert.ok(report.issues.some((issue) => issue.code === 'mixed_list'));
});

test('rejects a size-chart heading on payment rows', () => {
  const report = check({
    articleMarkdown: [
      '## Short introduction',
      '',
      'A short explanation.',
      '',
      '## Size chart',
      '',
      '| Loan term | Monthly payment |',
      '| --- | --- |',
      '| 1 year | $2,200 |',
      '| 2 years | $1,150 |',
    ].join('\n'),
  });
  assert.equal(report.ok, false);
  assert.ok(report.issues.some((issue) => issue.code === 'wrong_table_heading'));
});

test('rejects a table that was started and left unfinished', () => {
  const report = check({
    articleMarkdown: [
      '## Short introduction',
      '',
      'This estimates a payment.',
      '',
      '## Worked example',
      '',
      '### Calculation results',
      '',
      '| Loan Term | Monthly Payment | Total Interest | Total Loan Payments |',
      '| --- | --- | --- | --- |',
      '| months () | | | |',
      '| 12 months | 500 | 200 | 6200 |',
    ].join('\n'),
  });
  assert.equal(report.ok, false);
  assert.ok(report.issues.some((issue) => issue.code === 'incomplete_table'));
});

test('allows an ellipsis row when a schedule continues', () => {
  const report = check({
    articleMarkdown: [
      '## Short introduction',
      '',
      'This estimates a payment.',
      '',
      '## Worked example',
      '',
      '### Calculation results',
      '',
      '| Month | EMI Amount | Total Payable | Total Interest |',
      '| --- | --- | --- | --- |',
      '| 1 | $322.67 | $11,999.99 | $1,999.99 |',
      '| 2 | $322.67 | $11,999.99 | $1,999.99 |',
      '| ... | ... | ... | ... |',
    ].join('\n'),
  });
  assert.equal(report.ok, true);
});

test('rejects a reference table heading that only says N/A', () => {
  const report = check({
    articleMarkdown: [
      '## Short introduction',
      '',
      'This estimates a payment.',
      '',
      '## Reference table',
      '',
      'N/A',
    ].join('\n'),
  });
  assert.equal(report.ok, false);
  assert.ok(report.issues.some((issue) => issue.code === 'empty_table_section'));
});

test('accepts a reference table with two data rows', () => {
  const report = check({
    articleMarkdown: [
      '## Short introduction',
      '',
      'This estimates a payment.',
      '',
      '## Reference table',
      '',
      '| Frequency | Periods per year |',
      '| --- | --- |',
      '| Monthly | 12 |',
      '| Weekly | 52 |',
    ].join('\n'),
  });
  assert.equal(report.ok, true);
});

test('blocks TeX left inside the article', () => {
  const report = check({
    articleMarkdown: '## Verified method\n\nM = P \\frac{r}{1}.\n\n## How to use\n\nEnter the price.',
    verifiedFormula: '',
  });
  assert.equal(report.ok, false);
  assert.ok(report.issues.some((issue) => issue.code === 'formula_in_article'));
});

test('flags a formula stored in verifiedFormula', () => {
  const report = check({
    articleMarkdown: '## Verified method\n\nThe payment uses the standard formula.\n\n## How to use\n\nEnter the price.',
    verifiedFormula: 'M = P \\frac{r(1+r)^n}{(1+r)^n-1}',
    verifiedFormulaNote: 'M = payment, P = principal.',
  });
  assert.equal(report.ok, true);
  assert.ok(report.issues.some((issue) => issue.code === 'formula_unverified'));
});

test('accepts a grammatical primary-keyword variation', () => {
  assert.equal(sameKeywordMeaning('Auto Loan Calculator', 'the auto loan calculator'), true);
  const report = check(
    { primaryKeyword: 'The Auto Loan Calculator' },
    { locked: 'auto loan calculator', keywords: ['auto loan calculator'] }
  );
  assert.equal(report.ok, true);
});

test('packs blocking checks and editor edits into the regenerate brief', () => {
  const brief = buildRevisionBrief({
    issues: [
      {
        severity: 'block',
        message: 'A table needs at least two data rows, including Calculation results. State one scenario in sentences.',
      },
      { severity: 'flag', message: 'A formula is present.' },
    ],
    editorNote: 'Write the $25,000 loan as sentences.',
    previousMarkdown: '## Worked example\n\n| Loan Amount | Total Paid |\n| --- | --- |\n| $25,000 | $28,875 |',
  });
  assert.match(brief, /at least two data rows/);
  assert.match(brief, /Editor edits:\nWrite the \$25,000 loan as sentences\./);
  assert.match(brief, /Previous articleMarkdown:/);
  assert.equal(brief.includes('A formula is present'), false);
  assert.equal(buildRevisionBrief({ issues: [] }), '');
});

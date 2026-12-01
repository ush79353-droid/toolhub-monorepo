import assert from 'node:assert/strict';
import test from 'node:test';
import { buildLlmsTxt } from './llms-txt';

test('llms.txt follows the llmstxt.org section order', () => {
  const text = buildLlmsTxt({
    origin: 'https://omegacalculators.com/',
    siteName: 'Omega Calculators',
    summary: 'Free calculators and converters, with the formula and a worked example on each tool page.',
    categories: [
      {
        name: 'Finance',
        slug: 'finance',
        description: 'Money and loan calculators.',
        toolCount: 12,
      },
    ],
  });

  assert.match(text, /^# Omega Calculators\n\n> Free calculators and converters/);
  assert.match(text, /not a full URL list/);
  const h1 = text.indexOf('# Omega Calculators');
  const quote = text.indexOf('> Free calculators');
  const main = text.indexOf('## Main pages');
  const categories = text.indexOf('## Categories');
  const policies = text.indexOf('## Policies');
  const optional = text.indexOf('## Optional');
  assert.ok(h1 === 0 && quote > h1 && main > quote && categories > main && policies > categories && optional > policies);
  assert.match(text, /- \[Home\]\(https:\/\/omegacalculators\.com\/\): Search calculators/);
  assert.match(
    text,
    /- \[Finance\]\(https:\/\/omegacalculators\.com\/categories\/finance\): 12 calculators\. Money and loan calculators\./
  );
  assert.match(text, /## Optional\n\n- \[XML sitemap\]\(https:\/\/omegacalculators\.com\/sitemap\.xml\):/);
  assert.doesNotMatch(text, /^### /m);
  assert.doesNotMatch(text, /\n\n\n/);
});

test('an empty category list still links to the category directory', () => {
  const text = buildLlmsTxt({
    origin: '',
    siteName: 'Omega Calculators',
    summary: '',
    categories: [],
  });

  assert.match(text, /^# Omega Calculators\n\n> Omega Calculators publishes free online calculators/);
  assert.match(text, /- \[Categories\]\(\/categories\): Calculator topics on this site\.\n/);
});

import assert from 'node:assert/strict';
import { buildToolBreadcrumbs } from './tool-breadcrumbs';

const loan = buildToolBreadcrumbs({
  category: { name: 'Finance & Business', slug: 'finance-business' },
  pillar: { name: 'Loan Calculator', slug: 'loan-calculator' },
  subPillar: null,
  tool: { name: 'Loan Calculator', slug: 'loan-calculator' },
});
assert.deepEqual(
  loan.items.map((item) => item.label),
  ['All Tools', 'Finance & Business', 'Loan Calculator'],
);
assert.equal(loan.items.filter((item) => item.label === 'Loan Calculator').length, 1);
assert.equal(loan.jsonLd.at(-1)?.path, '/tools/loan-calculator');

const bmi = buildToolBreadcrumbs({
  category: { name: 'Health & Fitness', slug: 'health-fitness' },
  pillar: { name: 'BMI Calculator', slug: 'bmi-calculator' },
  subPillar: null,
  tool: { name: 'BMI Calculator for Women', slug: 'bmi-calculator-for-women' },
});
assert.equal(bmi.items[2]?.href, '/categories/health-fitness#bmi-calculator');
assert.equal(bmi.items[3]?.label, 'BMI Calculator for Women');
assert.equal(bmi.items[3]?.href, undefined);

const feet = buildToolBreadcrumbs({
  category: { name: 'Conversion & Units', slug: 'conversion-units' },
  pillar: { name: 'Feet converter', slug: 'feet-converter' },
  subPillar: null,
  tool: { name: 'Feet Converter', slug: 'feet-converter' },
});
assert.deepEqual(
  feet.items.map((item) => item.label),
  ['All Tools', 'Conversion & Units', 'Feet Converter'],
);

const katha = buildToolBreadcrumbs({
  category: { name: 'Conversion & Units', slug: 'conversion-units' },
  pillar: { name: 'Feet converter', slug: 'feet-converter' },
  subPillar: { name: 'Square Feet Converter', slug: 'square-feet-converter' },
  tool: { name: 'Katha to Square Feet Converter', slug: 'katha-to-square-feet-converter' },
});
assert.equal(katha.items[2]?.href, '/categories/conversion-units#feet-converter');
assert.equal(katha.items[3]?.href, '/categories/conversion-units#square-feet-converter');
assert.equal(katha.items[4]?.label, 'Katha to Square Feet Converter');
assert.ok(katha.items.every((item) => item.href !== '/categories/conversion-units' || item.label === 'Conversion & Units'));

console.log('tool-breadcrumbs ok');

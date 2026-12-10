import assert from 'node:assert/strict';
import { normalizePagePath, pageSocialMetadata } from './page-social';

assert.equal(normalizePagePath('about'), '/about');
assert.equal(normalizePagePath('/categories/finance/'), '/categories/finance');
assert.equal(normalizePagePath('/'), '/');

const about = pageSocialMetadata({
  title: 'About Omega Calculators',
  description: 'Who runs the site.',
  path: '/about',
});
assert.equal(about.alternates?.canonical, '/about');
assert.equal(about.openGraph?.title, 'About Omega Calculators');
assert.equal(about.openGraph?.description, 'Who runs the site.');
assert.equal(about.openGraph && 'url' in about.openGraph ? about.openGraph.url : '', '/about');
assert.equal(about.twitter?.title, 'About Omega Calculators');
assert.notEqual(about.openGraph?.title, 'Free Online Calculators – Loan, BMI & Unit Converters');

console.log('page-social ok');

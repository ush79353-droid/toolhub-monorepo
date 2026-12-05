import assert from 'node:assert/strict';
import test from 'node:test';
import { prepareSitemapCategories, resolveSitemapPath, sitemapIndexFiles } from './sitemap-tree';
import { sitemapIndex, sitemapUrlset } from './sitemap-xml';

test('sitemap index lists child files and escapes urls', () => {
  const xml = sitemapIndex(['https://example.com/sitemap/static.xml', 'https://example.com/sitemap/a&b.xml']);
  assert.match(xml, /<sitemapindex/);
  assert.match(xml, /a&amp;b\.xml/);
  assert.doesNotMatch(xml, /<urlset/);
});

test('urlset keeps a stored lastmod and does not invent one', () => {
  const xml = sitemapUrlset([
    { url: 'https://example.com/about', lastModified: '2026-11-25' },
    { url: 'https://example.com/tools/loan-calculator' },
  ]);
  assert.match(xml, /<lastmod>2026-11-25<\/lastmod>/);
  assert.equal(xml.match(/<loc>/g)?.length, 2);
});

test('category file is one urlset of every eligible tool', () => {
  const loose = { slug: 'loose', componentKey: 'Loose', publishedAt: null };
  const categories = prepareSitemapCategories(
    [
      {
        slug: 'static',
        tools: [loose],
        pillars: [
          {
            slug: 'cards',
            tools: [{ slug: 'direct', componentKey: 'Direct', publishedAt: null }],
            subpillars: [
              {
                slug: 'rewards',
                tools: [{ slug: 'nested', componentKey: 'Nested', publishedAt: null }],
              },
            ],
          },
          {
            slug: 'loans',
            tools: [
              { slug: 'kept', componentKey: 'Kept', publishedAt: null },
              { slug: 'dropped', componentKey: 'Dropped', publishedAt: null },
            ],
            subpillars: [],
          },
        ],
      },
    ],
    (tool) => tool.componentKey !== 'Dropped'
  );
  assert.deepEqual(sitemapIndexFiles(categories), ['static.xml', 'section-static.xml']);
  const category = resolveSitemapPath(categories, ['section-static']);
  assert.equal(category.kind, 'tools');
  if (category.kind === 'tools') {
    assert.deepEqual(category.tools.map((tool) => tool.slug), ['loose', 'direct', 'nested', 'kept']);
  }
  assert.equal(resolveSitemapPath(categories, ['section-static', 'loans']).kind, 'missing');
});

test('category with only pillar tools stays a urlset, not a nested index', () => {
  const categories = prepareSitemapCategories(
    [
      {
        slug: 'finance-business',
        tools: [],
        pillars: [
          {
            slug: 'loan-calculator',
            tools: [{ slug: 'auto-loan-calculator', componentKey: 'Auto', publishedAt: null }],
            subpillars: [
              {
                slug: 'home-loan-calculator',
                tools: [{ slug: 'mortgage-calculator', componentKey: 'Mortgage', publishedAt: null }],
              },
            ],
          },
        ],
      },
    ],
    () => true
  );
  assert.deepEqual(sitemapIndexFiles(categories), ['static.xml', 'finance-business.xml']);
  const match = resolveSitemapPath(categories, ['finance-business']);
  assert.equal(match.kind, 'tools');
  if (match.kind === 'tools') {
    assert.deepEqual(match.tools.map((tool) => tool.slug), ['auto-loan-calculator', 'mortgage-calculator']);
  }
});

export interface LlmsCategory {
  name: string;
  slug: string;
  description: string;
  toolCount?: number;
}

export interface LlmsTxtInput {
  origin: string;
  siteName: string;
  summary: string;
  categories: LlmsCategory[];
}

function oneLine(value: string): string {
  return value.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
}

function linkLabel(value: string, fallback: string): string {
  const label = oneLine(value).replace(/[\[\]]/g, '').trim();
  return label || fallback;
}

function absoluteUrl(origin: string, path: string): string {
  const base = origin.replace(/\/+$/, '');
  if (!base) return path;
  return path === '/' ? `${base}/` : `${base}${path}`;
}

/** Spec list item: `- [name](url)` or `- [name](url): notes`. */
function linkLine(label: string, url: string, description?: string): string {
  const line = `- [${linkLabel(label, url)}](${url})`;
  const detail = description ? oneLine(description).replace(/:/g, ' -') : '';
  return detail ? `${line}: ${detail}` : line;
}

/**
 * /llms.txt per https://llmstxt.org/
 * H1, a blockquote summary, heading-free notes, then H2 file lists.
 * `## Optional` is last and may be skipped when context is short.
 */
export function buildLlmsTxt(input: LlmsTxtInput): string {
  const origin = input.origin.replace(/\/+$/, '');
  const siteName = linkLabel(input.siteName, 'Omega Calculators');
  const summary = oneLine(input.summary) || `${siteName} publishes free online calculators and converters.`;

  const lines: string[] = [
    `# ${siteName}`,
    '',
    `> ${summary}`,
    '',
    'Use this file to choose which pages to read. It is not a full URL list. Open a category page for the calculators in that topic, or open a tool page to use that calculator. Each tool page has the calculator, a plain-language explanation, the formula, a worked example, and common questions. Calculations run in the browser. Results are estimates for information, not professional, financial, tax, or medical advice.',
    '',
    '## Main pages',
    '',
    linkLine('Home', absoluteUrl(origin, '/'), 'Search calculators and start from a category.'),
    linkLine('All tools', absoluteUrl(origin, '/tools'), 'Searchable directory of every calculator.'),
    linkLine('Categories', absoluteUrl(origin, '/categories'), 'Every calculator category.'),
    linkLine('About', absoluteUrl(origin, '/about'), `What ${siteName} is and how the tools are written.`),
    linkLine('Contact', absoluteUrl(origin, '/contact'), 'How to reach the site.'),
    '',
    '## Categories',
    '',
  ];

  const seen = new Set<string>();
  for (const category of input.categories) {
    if (!category.slug || seen.has(category.slug)) continue;
    seen.add(category.slug);
    const count =
      typeof category.toolCount === 'number' && category.toolCount > 0
        ? `${category.toolCount} calculators. `
        : '';
    const description = `${count}${oneLine(category.description) || 'Calculators in this topic.'}`;
    lines.push(linkLine(category.name, absoluteUrl(origin, `/categories/${category.slug}`), description));
  }
  if (seen.size === 0) {
    lines.push(linkLine('Categories', absoluteUrl(origin, '/categories'), 'Calculator topics on this site.'));
  }

  lines.push(
    '',
    '## Policies',
    '',
    linkLine('Privacy policy', absoluteUrl(origin, '/privacy-policy'), 'What the site stores and how analytics work.'),
    linkLine('Terms of service', absoluteUrl(origin, '/terms-of-service'), 'Rules for using the site.'),
    linkLine('Disclaimer', absoluteUrl(origin, '/disclaimer'), 'Calculators are for information, not professional advice.'),
    linkLine('DMCA policy', absoluteUrl(origin, '/dmca-policy'), 'How to send a copyright notice.'),
    '',
    '## Optional',
    '',
    linkLine('XML sitemap', absoluteUrl(origin, '/sitemap.xml'), 'Every public URL. Use this only when the category pages are not enough.'),
    ''
  );

  return lines.join('\n');
}

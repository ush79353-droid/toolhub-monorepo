export interface SitemapToolRef {
  slug: string;
  componentKey: string;
  publishedAt: string | null;
}

export interface SitemapSubpillarNode {
  slug: string;
  segment: string;
  tools: SitemapToolRef[];
}

export interface SitemapPillarNode {
  slug: string;
  segment: string;
  tools: SitemapToolRef[];
  subpillars: SitemapSubpillarNode[];
}

export interface SitemapCategoryNode {
  slug: string;
  segment: string;
  tools: SitemapToolRef[];
  pillars: SitemapPillarNode[];
}

interface RawSubpillar {
  slug: string;
  tools: SitemapToolRef[];
}

interface RawPillar {
  slug: string;
  tools: SitemapToolRef[];
  subpillars: RawSubpillar[];
}

export interface RawSitemapCategory {
  slug: string;
  tools: SitemapToolRef[];
  pillars: RawPillar[];
}

export type SitemapMatch =
  | { kind: 'tools'; tools: SitemapToolRef[] }
  | { kind: 'missing' };

function segmentFor(slug: string, reserved: ReadonlySet<string>): string {
  return reserved.has(slug) ? `section-${slug}` : slug;
}

/** Drop unregistered tools and any branch that has nothing left to list. */
export function prepareSitemapCategories(
  categories: RawSitemapCategory[],
  keep: (tool: SitemapToolRef) => boolean
): SitemapCategoryNode[] {
  const categoryReserved = new Set(['static']);
  return categories.flatMap((category) => {
    if (!category.slug) return [];
    const tools = category.tools.filter((tool) => tool.slug && keep(tool));
    const pillars = (category.pillars ?? []).flatMap((pillar) => {
      if (!pillar.slug) return [];
      const direct = (pillar.tools ?? []).filter((tool) => tool.slug && keep(tool));
      const subpillars = (pillar.subpillars ?? []).flatMap((subpillar) => {
        if (!subpillar.slug) return [];
        const rows = (subpillar.tools ?? []).filter((tool) => tool.slug && keep(tool));
        if (rows.length === 0) return [];
        return [{ slug: subpillar.slug, segment: subpillar.slug, tools: rows }];
      });
      if (direct.length === 0 && subpillars.length === 0) return [];
      return [{ slug: pillar.slug, segment: pillar.slug, tools: direct, subpillars }];
    });
    if (tools.length === 0 && pillars.length === 0) return [];
    return [{ slug: category.slug, segment: segmentFor(category.slug, categoryReserved), tools, pillars }];
  });
}

/** Every eligible tool in the category, including pillar and subpillar rows. */
export function categoryToolRefs(category: SitemapCategoryNode): SitemapToolRef[] {
  const tools = [...category.tools];
  for (const pillar of category.pillars) {
    tools.push(...pillar.tools);
    for (const subpillar of pillar.subpillars) tools.push(...subpillar.tools);
  }
  return tools;
}

export function sitemapIndexFiles(categories: readonly SitemapCategoryNode[]): string[] {
  return ['static.xml', ...categories.map((category) => `${category.segment}.xml`)];
}

function findCategory(categories: readonly SitemapCategoryNode[], segment: string): SitemapCategoryNode | undefined {
  return categories.find((category) => category.segment === segment);
}

/**
 * One urlset per category. Google rejects a sitemap index that points at another index,
 * which is what a category file became when every tool sat under a pillar.
 */
export function resolveSitemapPath(categories: readonly SitemapCategoryNode[], parts: readonly string[]): SitemapMatch {
  if (parts.length !== 1) return { kind: 'missing' };
  const category = findCategory(categories, parts[0] ?? '');
  if (!category) return { kind: 'missing' };
  const tools = categoryToolRefs(category);
  return tools.length > 0 ? { kind: 'tools', tools } : { kind: 'missing' };
}

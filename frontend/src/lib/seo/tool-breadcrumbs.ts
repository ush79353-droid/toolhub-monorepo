export interface CrumbNode {
  name: string;
  slug: string;
}

export interface ToolBreadcrumbItem {
  label: string;
  href?: string;
}

export interface ToolBreadcrumbJsonLd {
  name: string;
  path: string;
}

function crumbKey(label: string): string {
  return label.toLowerCase().replace(/[^a-z0-9]+/g, '');
}

/**
 * Home → All Tools → Category → Pillar? → Subpillar? → Tool.
 * A pillar or subpillar is a section on the category page (`#slug`), not a second copy of the category URL.
 * Skip a node that is the current tool, the category, or the previous node.
 */
export function buildToolBreadcrumbs(input: {
  category: CrumbNode | null;
  pillar: CrumbNode | null;
  subPillar: CrumbNode | null;
  tool: CrumbNode;
}): { items: ToolBreadcrumbItem[]; jsonLd: ToolBreadcrumbJsonLd[] } {
  const categoryName = input.category?.name.trim() || 'Tools';
  const categorySlug = input.category?.slug.trim() || '';
  const categoryHref = categorySlug ? `/categories/${categorySlug}` : '/categories';
  const toolName = input.tool.name.trim();
  const toolKey = crumbKey(toolName);
  const categoryKey = crumbKey(categoryName);

  const parents: ToolBreadcrumbItem[] = [];
  const seen = new Set<string>([categoryKey, toolKey]);
  if (input.tool.slug) seen.add(`slug:${input.tool.slug}`);

  for (const node of [input.pillar, input.subPillar]) {
    if (!node) continue;
    const label = node.name.trim();
    const slug = node.slug.trim();
    if (!label || !slug || !categorySlug) continue;
    const key = crumbKey(label);
    if (seen.has(key) || seen.has(`slug:${slug}`)) continue;
    seen.add(key);
    seen.add(`slug:${slug}`);
    parents.push({ label, href: `${categoryHref}#${slug}` });
  }

  const items: ToolBreadcrumbItem[] = [
    { label: 'All Tools', href: '/tools' },
    { label: categoryName, href: categoryHref },
    ...parents,
    { label: toolName },
  ];

  const jsonLd: ToolBreadcrumbJsonLd[] = [
    { name: 'Home', path: '/' },
    ...items.slice(0, -1).map((item) => ({
      name: item.label,
      path: item.href || categoryHref,
    })),
    { name: toolName, path: `/tools/${input.tool.slug}` },
  ];

  return { items, jsonLd };
}

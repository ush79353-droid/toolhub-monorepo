import mongoose from 'mongoose';
import { AppError } from '../../middleware/error.middleware';
import type { ToolExecutionType } from '../../types/tool';
import { Category } from '../categories/category.model';
import { seoContentSchema, toPublicGuide, type PublicPublishedGuide } from '../seo/content';
import { SeoDraft } from '../seo/seo.model';
import { Tool } from '../tools/tool.model';
import { isToolSlug } from '../tools/tool.key';

export interface PublicCategory {
  id: string;
  name: string;
  slug: string;
  description: string;
  iconUrl: string;
  toolCount: number;
}

export interface PublicFeaturedTool {
  id: string;
  name: string;
  slug: string;
  shortDescription: string;
  iconUrl: string;
  categoryName: string;
  categorySlug: string;
}

export interface PublicToolRef {
  id: string;
  name: string;
  slug: string;
}

export interface PublicRelatedTool {
  id: string;
  name: string;
  slug: string;
  shortDescription: string;
  iconUrl: string;
  componentKey: string;
  isActive: boolean;
  isFeatured: boolean;
  categoryName: string;
  categorySlug: string;
  pillarName: string;
}

export interface PublicToolContributor {
  name: string;
  linkedInUrl: string;
  designation: string;
  about: string;
}

export interface PublicToolDetail {
  id: string;
  name: string;
  slug: string;
  shortDescription: string;
  creator: PublicToolContributor | null;
  reviewers: PublicToolContributor[];
  iconUrl: string;
  executionType: ToolExecutionType;
  componentKey: string;
  category: PublicToolRef | null;
  pillar: PublicToolRef | null;
  subPillar: PublicToolRef | null;
  relatedTools: PublicRelatedTool[];
  /** Random active tools from other categories (sidebar “More tools to try”). */
  discoverTools: PublicRelatedTool[];
  metaTitle: string;
  metaDescription: string;
  canonicalUrl: string;
  ogTitle: string;
  ogDescription: string;
  ogImageUrl: string;
  ogImageAlt: string;
  ogType: string;
  ogSiteName: string;
  keywords: string;
  indexable: boolean;
  robotsFollow: boolean;
  robotsNoArchive: boolean;
  robotsNoSnippet: boolean;
  robotsNoImageIndex: boolean;
  robotsMaxSnippet: number | null;
  robotsMaxImagePreview: string;
  robotsMaxVideoPreview: number | null;
  twitterCard: string;
  twitterTitle: string;
  twitterDescription: string;
  twitterImageUrl: string;
  twitterImageAlt: string;
  twitterSite: string;
  schemaType: string;
  includeFaqSchema: boolean;
  sitemapInclude: boolean;
  sitemapPriority: number | null;
  sitemapChangeFrequency: string;
  embedEnabled: boolean;
  embedDefaultHeight: number;
  embedPreferredLayout: string;
  embedAllowedDomains: string;
  isActive: boolean;
  isFeatured: boolean;
  updatedAt: string;
  publishedGuide: PublicPublishedGuide | null;
}

function asPublicRef(value: unknown): PublicToolRef | null {
  if (!value || typeof value !== 'object' || !('name' in value)) return null;
  const doc = value as { id?: string; _id?: { toString(): string }; name: string; slug: string };
  return { id: doc.id || String(doc._id), name: doc.name, slug: doc.slug };
}

interface PopulatedRelatedDoc {
  _id: { toString(): string };
  id?: string;
  name: string;
  slug: string;
  shortDescription?: string;
  iconUrl?: string;
  componentKey?: string;
  isActive?: boolean;
  isFeatured?: boolean;
  category?: { name?: string; slug?: string } | null;
  pillar?: { name?: string } | null;
}

function toPublicContributor(
  person: { name?: string; linkedInUrl?: string; designation?: string; about?: string } | null | undefined
): PublicToolContributor | null {
  const name = person?.name?.trim() ?? '';
  if (!name) return null;
  return {
    name,
    linkedInUrl: person?.linkedInUrl?.trim() ?? '',
    designation: person?.designation?.trim() ?? '',
    about: person?.about?.trim() ?? '',
  };
}

function toRelatedTool(doc: PopulatedRelatedDoc): PublicRelatedTool {
  return {
    id: doc.id || doc._id.toString(),
    name: doc.name,
    slug: doc.slug,
    shortDescription: doc.shortDescription ?? '',
    iconUrl: doc.iconUrl ?? '',
    componentKey: doc.componentKey ?? '',
    isActive: Boolean(doc.isActive),
    isFeatured: Boolean(doc.isFeatured),
    categoryName: doc.category?.name ?? '',
    categorySlug: doc.category?.slug ?? '',
    pillarName: doc.pillar?.name ?? '',
  };
}

/** Random active tools from other categories (changes each request via `$sample`). */
async function sampleRelatedFromOtherCategories(
  excludeToolId: mongoose.Types.ObjectId,
  excludeCategoryId: string | null,
  limit: number
): Promise<PopulatedRelatedDoc[]> {
  const match: Record<string, unknown> = {
    _id: { $ne: excludeToolId },
    isActive: true,
    componentKey: { $type: 'string', $ne: '' },
  };
  if (excludeCategoryId && mongoose.isValidObjectId(excludeCategoryId)) {
    match.category = { $ne: new mongoose.Types.ObjectId(excludeCategoryId) };
  }

  const sampled = await Tool.aggregate<{ _id: mongoose.Types.ObjectId }>([
    { $match: match },
    { $sample: { size: limit } },
    { $project: { _id: 1 } },
  ]);
  if (!sampled.length) return [];

  const ids = sampled.map((row) => row._id);
  const docs = await Tool.find({ _id: { $in: ids } })
    .select('name slug shortDescription iconUrl componentKey isActive isFeatured category pillar')
    .populate('category pillar', 'name slug')
    .lean<PopulatedRelatedDoc[]>();

  const byId = new Map(docs.map((d) => [String(d._id), d]));
  return ids.map((id) => byId.get(String(id))).filter((d): d is PopulatedRelatedDoc => Boolean(d));
}

export async function listPublicCategories(): Promise<PublicCategory[]> {
  const [categories, counts] = await Promise.all([
    Category.find({ kind: 'category', isActive: true }).sort({ sortOrder: 1, name: 1 }),
    Tool.aggregate<{ _id: unknown; count: number }>([
      { $match: { isActive: true } },
      { $group: { _id: '$category', count: { $sum: 1 } } },
    ]),
  ]);
  const countByCategory = new Map(counts.map((row) => [String(row._id), row.count]));
  return categories.map((doc) => ({
    id: doc.id,
    name: doc.name,
    slug: doc.slug,
    description: doc.description,
    iconUrl: doc.iconUrl ?? '',
    toolCount: countByCategory.get(doc.id) ?? 0,
  }));
}

export interface PublicCategoryTool {
  id: string;
  name: string;
  slug: string;
  shortDescription: string;
  componentKey: string;
  isActive: boolean;
}

export interface PublicSubPillarGroup {
  id: string;
  name: string;
  slug: string;
  description: string;
  tools: PublicCategoryTool[];
}

export interface PublicPillarGroup {
  id: string;
  name: string;
  slug: string;
  description: string;
  tools: PublicCategoryTool[];
  subPillars: PublicSubPillarGroup[];
}

export interface PublicCategoryDetail {
  id: string;
  name: string;
  slug: string;
  description: string;
  iconUrl: string;
  toolCount: number;
  pillars: PublicPillarGroup[];
  ungrouped: PublicCategoryTool[];
}

interface CategoryToolRow {
  _id: { toString(): string };
  name: string;
  slug: string;
  shortDescription?: string;
  componentKey?: string;
  isActive?: boolean;
  pillar?: { toString(): string } | null;
  subPillar?: { toString(): string } | null;
}

function toCategoryTool(row: CategoryToolRow): PublicCategoryTool {
  return {
    id: row._id.toString(),
    name: row.name,
    slug: row.slug,
    shortDescription: row.shortDescription ?? '',
    componentKey: row.componentKey ?? '',
    isActive: Boolean(row.isActive),
  };
}

export async function getPublicCategoryBySlug(rawSlug: string): Promise<PublicCategoryDetail> {
  const slug = rawSlug.trim().toLowerCase();
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) {
    throw new AppError('Category not found.', 404, 'NOT_FOUND');
  }

  const category = await Category.findOne({ slug, kind: 'category', isActive: true });
  if (!category) throw new AppError('Category not found.', 404, 'NOT_FOUND');

  const pillars = await Category.find({ parent: category._id, kind: 'pillar', isActive: true }).sort({
    sortOrder: 1,
    name: 1,
  });
  const subPillars = await Category.find({
    parent: { $in: pillars.map((pillar) => pillar._id) },
    kind: 'sub_pillar',
    isActive: true,
  }).sort({ sortOrder: 1, name: 1 });
  const tools = await Tool.find({ category: category._id, isActive: true })
    .select('name slug shortDescription componentKey isActive pillar subPillar')
    .sort({ name: 1 })
    .lean<CategoryToolRow[]>();

  const toolsBySubPillar = new Map<string, PublicCategoryTool[]>();
  const toolsByPillar = new Map<string, PublicCategoryTool[]>();
  const ungrouped: PublicCategoryTool[] = [];
  const pillarIds = new Set(pillars.map((pillar) => pillar.id));
  const subPillarIds = new Set(subPillars.map((subPillar) => subPillar.id));

  for (const row of tools) {
    const tool = toCategoryTool(row);
    const subPillarId = row.subPillar ? String(row.subPillar) : '';
    const pillarId = row.pillar ? String(row.pillar) : '';
    if (subPillarId && subPillarIds.has(subPillarId)) {
      const list = toolsBySubPillar.get(subPillarId) ?? [];
      list.push(tool);
      toolsBySubPillar.set(subPillarId, list);
    } else if (pillarId && pillarIds.has(pillarId)) {
      const list = toolsByPillar.get(pillarId) ?? [];
      list.push(tool);
      toolsByPillar.set(pillarId, list);
    } else {
      ungrouped.push(tool);
    }
  }

  const subPillarsByPillar = new Map<string, PublicSubPillarGroup[]>();
  for (const subPillar of subPillars) {
    const parentId = subPillar.parent ? String(subPillar.parent) : '';
    const group: PublicSubPillarGroup = {
      id: subPillar.id,
      name: subPillar.name,
      slug: subPillar.slug,
      description: subPillar.description,
      tools: toolsBySubPillar.get(subPillar.id) ?? [],
    };
    if (group.tools.length === 0) continue;
    const list = subPillarsByPillar.get(parentId) ?? [];
    list.push(group);
    subPillarsByPillar.set(parentId, list);
  }

  return {
    id: category.id,
    name: category.name,
    slug: category.slug,
    description: category.description,
    iconUrl: category.iconUrl ?? '',
    toolCount: tools.length,
    pillars: pillars
      .map((pillar) => ({
        id: pillar.id,
        name: pillar.name,
        slug: pillar.slug,
        description: pillar.description,
        tools: toolsByPillar.get(pillar.id) ?? [],
        subPillars: subPillarsByPillar.get(pillar.id) ?? [],
      }))
      .filter((pillar) => pillar.tools.length > 0 || pillar.subPillars.length > 0),
    ungrouped,
  };
}

function escapeRegex(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

export interface PublicToolSuggestion {
  id: string;
  name: string;
  slug: string;
  shortDescription: string;
  categoryName: string;
}

const SUGGEST_LIMIT = 10;

/** Active-tool typeahead. Prefix name matches sort first. Empty query returns nothing. */
export async function suggestPublicTools(rawQuery: unknown): Promise<{ items: PublicToolSuggestion[] }> {
  const q = typeof rawQuery === 'string' ? rawQuery.trim().slice(0, 80) : '';
  if (!q) return { items: [] };

  const escaped = escapeRegex(q);
  const contains = new RegExp(escaped, 'i');
  const prefix = new RegExp(`^${escaped}`, 'i');
  const select = 'name slug shortDescription category';
  const [prefixRows, containsRows] = await Promise.all([
    Tool.find({ isActive: true, name: prefix })
      .select(select)
      .sort({ name: 1 })
      .limit(SUGGEST_LIMIT)
      .populate('category', 'name')
      .lean<PublicToolListRow[]>(),
    Tool.find({
      isActive: true,
      $or: [{ name: contains }, { slug: contains }, { shortDescription: contains }],
    })
      .select(select)
      .sort({ name: 1 })
      .limit(SUGGEST_LIMIT)
      .populate('category', 'name')
      .lean<PublicToolListRow[]>(),
  ]);

  const seen = new Set<string>();
  const rows: PublicToolListRow[] = [];
  for (const row of [...prefixRows, ...containsRows]) {
    const id = row._id.toString();
    if (seen.has(id)) continue;
    seen.add(id);
    rows.push(row);
    if (rows.length === SUGGEST_LIMIT) break;
  }

  return {
    items: rows.map((row) => ({
      id: row._id.toString(),
      name: row.name,
      slug: row.slug,
      shortDescription: row.shortDescription ?? '',
      categoryName: row.category?.name ?? '',
    })),
  };
}

export interface PublicToolListItem {
  id: string;
  name: string;
  slug: string;
  shortDescription: string;
  categoryName: string;
  categorySlug: string;
}

export interface PublicToolListCategory {
  id: string;
  name: string;
  slug: string;
  toolCount: number;
}

export interface PublicToolList {
  items: PublicToolListItem[];
  page: number;
  limit: number;
  total: number;
  totalPages: number;
  categories: PublicToolListCategory[];
}

const PUBLIC_TOOL_PAGE_SIZE = 48;

interface PublicToolListRow {
  _id: { toString(): string };
  name: string;
  slug: string;
  shortDescription?: string;
  category?: { name?: string; slug?: string } | null;
}

export async function listPublicTools(query: {
  page?: unknown;
  q?: unknown;
  category?: unknown;
}): Promise<PublicToolList> {
  const page = Math.min(10_000, Math.max(1, Math.trunc(Number(query.page)) || 1));
  const q = typeof query.q === 'string' ? query.q.trim().slice(0, 120) : '';
  const categorySlug = typeof query.category === 'string' ? query.category.trim().toLowerCase() : '';
  const filter: Record<string, unknown> = { isActive: true };

  if (q) {
    const pattern = new RegExp(escapeRegex(q), 'i');
    filter.$or = [{ name: pattern }, { shortDescription: pattern }, { slug: pattern }];
  }

  const [activeCategories, counts] = await Promise.all([
    Category.find({ kind: 'category', isActive: true }).sort({ sortOrder: 1, name: 1 }).select('name slug'),
    Tool.aggregate<{ _id: unknown; count: number }>([
      { $match: { isActive: true } },
      { $group: { _id: '$category', count: { $sum: 1 } } },
    ]),
  ]);
  const countByCategory = new Map(counts.map((row) => [String(row._id), row.count]));
  const categories = activeCategories.map((category) => ({
    id: category.id,
    name: category.name,
    slug: category.slug,
    toolCount: countByCategory.get(category.id) ?? 0,
  }));

  if (categorySlug) {
    const category = activeCategories.find((item) => item.slug === categorySlug);
    if (!category) {
      return { items: [], page: 1, limit: PUBLIC_TOOL_PAGE_SIZE, total: 0, totalPages: 1, categories };
    }
    filter.category = category._id;
  }

  const total = await Tool.countDocuments(filter);
  const totalPages = Math.max(1, Math.ceil(total / PUBLIC_TOOL_PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const rows = await Tool.find(filter)
    .select('name slug shortDescription category')
    .sort({ name: 1 })
    .skip((safePage - 1) * PUBLIC_TOOL_PAGE_SIZE)
    .limit(PUBLIC_TOOL_PAGE_SIZE)
    .populate('category', 'name slug')
    .lean<PublicToolListRow[]>();

  return {
    items: rows.map((row) => ({
      id: row._id.toString(),
      name: row.name,
      slug: row.slug,
      shortDescription: row.shortDescription ?? '',
      categoryName: row.category?.name ?? '',
      categorySlug: row.category?.slug ?? '',
    })),
    page: safePage,
    limit: PUBLIC_TOOL_PAGE_SIZE,
    total,
    totalPages,
    categories,
  };
}

export async function listFeaturedTools(): Promise<PublicFeaturedTool[]> {
  const docs = await Tool.find({ isFeatured: true }).sort({ name: 1 }).limit(12).populate('category', 'name slug');
  return docs.map((doc) => {
    const category = doc.category as unknown as { name?: string; slug?: string } | null;
    return {
      id: doc.id,
      name: doc.name,
      slug: doc.slug,
      shortDescription: doc.shortDescription,
      iconUrl: doc.iconUrl,
      categoryName: category?.name ?? '',
      categorySlug: category?.slug ?? '',
    };
  });
}

export async function getPublicToolBySlug(rawSlug: string): Promise<PublicToolDetail> {
  const slug = rawSlug.trim().toLowerCase();
  if (!isToolSlug(slug)) {
    throw new AppError('Tool not found.', 404, 'NOT_FOUND');
  }

  const doc = await Tool.findOne({ slug, isActive: true }).populate(
    'category pillar subPillar',
    'name slug'
  );
  if (!doc) {
    throw new AppError('Tool not found.', 404, 'NOT_FOUND');
  }

  const categoryRef = asPublicRef(doc.category);
  const pillarRef = asPublicRef(doc.pillar);
  const subPillarRef = asPublicRef(doc.subPillar);

  const [sameCategoryDocs, discoverDocs] = await Promise.all([
    categoryRef
      ? Tool.find({
          category: categoryRef.id,
          _id: { $ne: doc._id },
          $or: [{ isActive: true }, { isFeatured: true }],
        })
          .select('name slug shortDescription iconUrl componentKey isActive isFeatured category pillar')
          .sort({ isActive: -1, isFeatured: -1, name: 1 })
          .limit(6)
          .populate('category pillar', 'name slug')
          .lean<PopulatedRelatedDoc[]>()
      : Promise.resolve([] as PopulatedRelatedDoc[]),
    sampleRelatedFromOtherCategories(
      doc._id as mongoose.Types.ObjectId,
      categoryRef?.id ?? null,
      6
    ),
  ]);

  const relatedTools: PublicRelatedTool[] = sameCategoryDocs.map(toRelatedTool);
  const discoverTools: PublicRelatedTool[] = discoverDocs.map(toRelatedTool);

  return {
    id: doc.id,
    name: doc.name,
    slug: doc.slug,
    shortDescription: doc.shortDescription,
    creator: toPublicContributor(doc.creator),
    reviewers: (doc.reviewers ?? []).flatMap((person) => {
      const mapped = toPublicContributor(person);
      return mapped ? [mapped] : [];
    }),
    iconUrl: doc.iconUrl,
    executionType: doc.executionType ?? 'client',
    componentKey: doc.componentKey ?? '',
    category: categoryRef,
    pillar: pillarRef,
    subPillar: subPillarRef,
    relatedTools,
    discoverTools,
    metaTitle: doc.metaTitle ?? '',
    metaDescription: doc.metaDescription ?? '',
    canonicalUrl: doc.canonicalUrl ?? '',
    ogTitle: doc.ogTitle ?? '',
    ogDescription: doc.ogDescription ?? '',
    ogImageUrl: doc.ogImageUrl ?? '',
    ogImageAlt: doc.ogImageAlt ?? '',
    ogType: doc.ogType ?? '',
    ogSiteName: doc.ogSiteName ?? '',
    keywords: doc.keywords ?? '',
    indexable: doc.indexable ?? true,
    robotsFollow: doc.robotsFollow ?? true,
    robotsNoArchive: doc.robotsNoArchive ?? false,
    robotsNoSnippet: doc.robotsNoSnippet ?? false,
    robotsNoImageIndex: doc.robotsNoImageIndex ?? false,
    robotsMaxSnippet: doc.robotsMaxSnippet ?? null,
    robotsMaxImagePreview: doc.robotsMaxImagePreview ?? '',
    robotsMaxVideoPreview: doc.robotsMaxVideoPreview ?? null,
    twitterCard: doc.twitterCard ?? '',
    twitterTitle: doc.twitterTitle ?? '',
    twitterDescription: doc.twitterDescription ?? '',
    twitterImageUrl: doc.twitterImageUrl ?? '',
    twitterImageAlt: doc.twitterImageAlt ?? '',
    twitterSite: doc.twitterSite ?? '',
    schemaType: doc.schemaType ?? '',
    includeFaqSchema: doc.includeFaqSchema !== false,
    sitemapInclude: doc.sitemapInclude ?? true,
    sitemapPriority: doc.sitemapPriority ?? null,
    sitemapChangeFrequency: doc.sitemapChangeFrequency ?? '',
    embedEnabled: doc.embedEnabled !== false,
    embedDefaultHeight: doc.embedDefaultHeight ?? 650,
    embedPreferredLayout: doc.embedPreferredLayout ?? 'responsive',
    embedAllowedDomains: doc.embedAllowedDomains ?? '',
    isActive: doc.isActive ?? true,
    isFeatured: doc.isFeatured,
    updatedAt: doc.updatedAt.toISOString(),
    publishedGuide: await publishedGuideFor(doc._id),
  };
}

async function publishedGuideFor(toolId: unknown): Promise<PublicPublishedGuide | null> {
  const draft = await SeoDraft.findOne({ toolId, status: 'published' })
    .sort({ publishedAt: -1 })
    .select('content')
    .lean<{ content?: unknown }>();
  const parsed = seoContentSchema.safeParse(draft?.content);
  return parsed.success ? toPublicGuide(parsed.data) : null;
}

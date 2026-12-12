import { z } from 'zod';
import { separateVerifiedFormula } from './verified-formula';

export const FINANCE_CATEGORY_SLUG = 'finance-business';
export const CAMPAIGN_MAX_TOOLS = 50;

export const SECTION_PARAGRAPH_MAX = 16;
export const SECTION_BULLET_MAX = 12;
export const SECTION_PARAGRAPH_LEN = 5000;
export const SECTION_BULLET_LEN = 500;

const sectionSchema = z.object({
  id: z.string().trim().min(1).max(80),
  title: z.string().trim().min(1).max(160),
  paragraphs: z
    .array(z.string().trim().min(1).max(SECTION_PARAGRAPH_LEN))
    .min(1)
    .max(SECTION_PARAGRAPH_MAX),
  bullets: z
    .array(z.string().trim().min(1).max(SECTION_BULLET_LEN))
    .max(SECTION_BULLET_MAX)
    .default([]),
  formula: z.string().trim().max(500).default(''),
  formulaNote: z.string().trim().max(500).default(''),
  markdown: z.string().trim().max(8000).default(''),
});

const linkSchema = z.object({
  slug: z.string().trim().max(160).default(''),
  anchor: z.string().trim().min(1).max(160),
  proposed: z.boolean().default(false),
});

const sourceSchema = z.object({
  label: z.string().trim().min(1).max(160),
  url: z.string().trim().max(500).default(''),
  fact: z.string().trim().min(1).max(400),
});

export const seoContentSchema = z.object({
  metaTitle: z.string().trim().min(1).max(70),
  metaDescription: z.string().trim().min(1).max(160),
  keywords: z.string().trim().min(1).max(200),
  primaryKeyword: z.string().trim().min(1).max(120),
  h1: z.string().trim().max(120).default(''),
  searchIntent: z.string().trim().max(800).default(''),
  keywordMap: z.string().trim().max(2500).default(''),
  topicalNote: z.string().trim().max(2000).default(''),
  editorialNote: z.string().trim().max(2500).default(''),
  articleMarkdown: z.string().trim().max(20000).default(''),
  verifiedFormula: z.string().trim().max(2000).default(''),
  verifiedFormulaNote: z.string().trim().max(800).default(''),
  sections: z.array(sectionSchema).max(12).default([]),
  faqs: z
    .array(
      z.object({
        question: z.string().trim().min(1).max(200),
        answer: z.string().trim().min(1).max(2000),
      })
    )
    .max(12)
    .default([]),
  links: z.array(linkSchema).max(8).default([]),
  sources: z.array(sourceSchema).max(8).default([]),
  disclaimer: z.string().trim().min(1).max(800),
});

export type SeoContent = z.infer<typeof seoContentSchema>;

export interface PublicPublishedGuide {
  metaTitle: string;
  metaDescription: string;
  keywords: string;
  primaryKeyword: string;
  h1: string;
  articleMarkdown: string;
  verifiedFormula: string;
  verifiedFormulaNote: string;
  disclaimer: string;
  sections: SeoContent['sections'];
  faqs: SeoContent['faqs'];
  links: SeoContent['links'];
  sources: SeoContent['sources'];
}

export function toPublicGuide(content: SeoContent): PublicPublishedGuide {
  const formula = separateVerifiedFormula(
    content.articleMarkdown,
    content.verifiedFormula,
    content.verifiedFormulaNote
  );
  return {
    metaTitle: content.metaTitle,
    metaDescription: content.metaDescription,
    keywords: content.keywords,
    primaryKeyword: content.primaryKeyword,
    h1: content.h1,
    articleMarkdown: formula.markdown,
    verifiedFormula: formula.formula,
    verifiedFormulaNote: formula.note,
    disclaimer: content.disclaimer,
    sections: content.sections,
    faqs: content.faqs,
    links: content.links,
    sources: content.sources,
  };
}

export function safeSectionId(id: string, index: number): string {
  const cleaned = id
    .toLowerCase()
    .replace(/[^a-z0-9-]+/g, '-')
    .replace(/^-+|-+$/g, '');
  return cleaned || `section-${index + 1}`;
}

const BRAND_SUFFIX = ' | Omega Calculators';

function clipString(value: unknown, max: number): unknown {
  return typeof value === 'string' ? value.trim().slice(0, max) : value;
}

/** Keep the brand suffix only when the whole title fits. Never slice through it. */
export function fitMetaTitle(value: string, max = 70): string {
  const title = value.trim();
  if (title.length <= max) return title;
  const brandAt = title.search(/\s*[|\uFF5C\u2502\u2223]\s*Omega Calculators\s*$/i);
  if (brandAt > 0) {
    const without = title.slice(0, brandAt).trim();
    if (without.length > 0) return without.length <= max ? without : without.slice(0, max).trim();
  }
  if (title.endsWith(BRAND_SUFFIX) && title.length > max) {
    const without = title.slice(0, -BRAND_SUFFIX.length).trim();
    if (without.length > 0) return without.length <= max ? without : without.slice(0, max).trim();
  }
  return title.slice(0, max).trim();
}

/**
 * Keep at most `maxItems` strings. Extra items merge into the last slot so word
 * count is not thrown away when the model over-splits a section.
 */
export function clipStringList(
  value: unknown,
  maxItems: number,
  maxLen: number,
  options: { mergeExtra?: boolean } = {}
): unknown {
  if (!Array.isArray(value)) return value;
  const cleaned = value
    .filter((item): item is string => typeof item === 'string')
    .map((item) => item.trim().slice(0, maxLen))
    .filter(Boolean);
  if (cleaned.length <= maxItems) return cleaned;
  if (!options.mergeExtra || maxItems < 1) return cleaned.slice(0, maxItems);
  const kept = cleaned.slice(0, maxItems - 1);
  const merged = cleaned.slice(maxItems - 1).join('\n\n').slice(0, maxLen);
  return [...kept, merged];
}

/** Trim model output to the Tool field limits before schema validation. */
export function clipSeoRaw(value: unknown): unknown {
  if (!value || typeof value !== 'object') return value;
  const row = value as Record<string, unknown>;
  const sections = Array.isArray(row.sections)
    ? row.sections.slice(0, 12).map((section, index) => {
        if (!section || typeof section !== 'object') return section;
        const item = section as Record<string, unknown>;
        const next: Record<string, unknown> = {
          ...item,
          id: safeSectionId(typeof item.id === 'string' ? item.id : '', index),
          title: clipString(item.title, 160),
          paragraphs: clipStringList(item.paragraphs, SECTION_PARAGRAPH_MAX, SECTION_PARAGRAPH_LEN, {
            mergeExtra: true,
          }),
          bullets: clipStringList(item.bullets, SECTION_BULLET_MAX, SECTION_BULLET_LEN),
          formula: clipString(item.formula, 500),
          formulaNote: clipString(item.formulaNote, 500),
        };
        if (typeof item.markdown === 'string') next.markdown = item.markdown.trim().slice(0, 8000);
        else delete next.markdown;
        return next;
      })
    : row.sections;
  const faqs = Array.isArray(row.faqs)
    ? row.faqs.slice(0, 12).map((faq) => {
        if (!faq || typeof faq !== 'object') return faq;
        const item = faq as Record<string, unknown>;
        return {
          ...item,
          question: clipString(item.question, 200),
          answer: clipString(item.answer, 2000),
        };
      })
    : row.faqs;
  const links = Array.isArray(row.links)
    ? row.links.slice(0, 8).map((link) => {
        if (!link || typeof link !== 'object') return link;
        const item = link as Record<string, unknown>;
        return {
          ...item,
          slug: clipString(item.slug, 160),
          anchor: clipString(item.anchor, 160),
          proposed: item.proposed === true,
        };
      })
    : row.links;
  const sources = Array.isArray(row.sources)
    ? row.sources.slice(0, 8).map((source) => {
        if (!source || typeof source !== 'object') return source;
        const item = source as Record<string, unknown>;
        return {
          ...item,
          label: clipString(item.label, 160),
          url: clipString(item.url, 500),
          fact: clipString(item.fact, 400),
        };
      })
    : row.sources;
  const clipped: Record<string, unknown> = {
    ...row,
    metaTitle: typeof row.metaTitle === 'string' ? fitMetaTitle(row.metaTitle) : row.metaTitle,
    metaDescription: clipString(row.metaDescription, 160),
    keywords: clipString(row.keywords, 200),
    primaryKeyword: clipString(row.primaryKeyword, 120),
    disclaimer: clipString(row.disclaimer, 800),
    sections,
    faqs,
    links,
    sources,
  };
  const optionalText: Array<[string, number]> = [
    ['h1', 120],
    ['searchIntent', 800],
    ['keywordMap', 2500],
    ['topicalNote', 2000],
    ['editorialNote', 2500],
    ['articleMarkdown', 20000],
    ['verifiedFormula', 2000],
    ['verifiedFormulaNote', 800],
  ];
  for (const [key, max] of optionalText) {
    if (typeof row[key] === 'string') clipped[key] = (row[key] as string).trim().slice(0, max);
    else delete clipped[key];
  }
  if (typeof clipped.articleMarkdown === 'string') {
    const split = separateVerifiedFormula(
      stripArticleFaqSection(clipped.articleMarkdown),
      typeof clipped.verifiedFormula === 'string' ? clipped.verifiedFormula : '',
      typeof clipped.verifiedFormulaNote === 'string' ? clipped.verifiedFormulaNote : ''
    );
    clipped.articleMarkdown = split.markdown;
    clipped.verifiedFormula = split.formula.slice(0, 2000);
    clipped.verifiedFormulaNote = split.note.slice(0, 800);
  }
  if (!Array.isArray(row.sources)) delete clipped.sources;
  return clipped;
}

const FAQ_SECTION = /^#{2,3}\s+(faqs?|frequently asked questions)\s*$/i;

/** FAQs render from the faqs array. Drop a duplicate FAQ section from the article. */
export function stripArticleFaqSection(markdown: string): string {
  const lines = markdown.split(/\r?\n/);
  const start = lines.findIndex((line) => FAQ_SECTION.test(line.trim()));
  if (start < 0) return markdown.trim();
  let end = lines.length;
  for (let index = start + 1; index < lines.length; index += 1) {
    const line = lines[index]?.trim() ?? '';
    if (/^##\s+/.test(line) && !line.startsWith('###') && !FAQ_SECTION.test(line)) {
      end = index;
      break;
    }
  }
  return [...lines.slice(0, start), ...lines.slice(end)].join('\n').replace(/\n{3,}/g, '\n\n').trim();
}

export function alignDraftContent(
  content: SeoContent,
  allowedKeywords: readonly string[],
  slugNames: ReadonlyMap<string, string>
): SeoContent {
  const match = allowedKeywords.find(
    (keyword) => keyword.toLowerCase() === content.primaryKeyword.toLowerCase()
  );
  const formula = separateVerifiedFormula(
    content.articleMarkdown,
    content.verifiedFormula,
    content.verifiedFormulaNote
  );
  return {
    ...content,
    articleMarkdown: formula.markdown,
    verifiedFormula: formula.formula,
    verifiedFormulaNote: formula.note,
    primaryKeyword: match ?? content.primaryKeyword,
    sections: content.sections.map((section, index) => ({
      ...section,
      id: safeSectionId(section.id, index),
    })),
    links: content.links.map((link) => ({
      ...link,
      slug: link.slug,
      anchor: !link.proposed && link.slug && slugNames.get(link.slug) ? slugNames.get(link.slug)! : link.anchor,
    })),
  };
}

export function countDraftWords(
  content: Pick<
    SeoContent,
    'sections' | 'faqs' | 'disclaimer' | 'articleMarkdown' | 'verifiedFormula' | 'verifiedFormulaNote'
  >
): number {
  const parts = [
    content.disclaimer,
    content.articleMarkdown ?? '',
    content.verifiedFormula ?? '',
    content.verifiedFormulaNote ?? '',
    ...content.sections.flatMap((section) => [
      section.title,
      section.markdown ?? '',
      ...section.paragraphs,
      ...(section.bullets ?? []),
      section.formula ?? '',
      section.formulaNote ?? '',
    ]),
    ...content.faqs.flatMap((faq) => [faq.question, faq.answer]),
  ];
  return parts
    .join(' ')
    .trim()
    .split(/\s+/)
    .filter(Boolean).length;
}

import type { SeoContent } from './content';

const KEYWORD_STOP = new Set([
  'a',
  'an',
  'the',
  'of',
  'for',
  'to',
  'and',
  'calculator',
  'calculators',
  'converter',
  'converters',
]);

/** Same topic after dropping articles and the words calculator/converter. */
export function sameKeywordMeaning(left: string, right: string): boolean {
  const tokens = (value: string) =>
    value
      .toLowerCase()
      .split(/[^a-z0-9]+/)
      .filter((token) => token.length > 0 && !KEYWORD_STOP.has(token));
  const a = tokens(left);
  const b = tokens(right);
  if (a.length === 0 || b.length === 0) return false;
  const leftSet = new Set(a);
  const rightSet = new Set(b);
  if (leftSet.size !== rightSet.size) return false;
  for (const token of leftSet) {
    if (!rightSet.has(token)) return false;
  }
  return true;
}

export interface DraftIssue {
  code: string;
  message: string;
  severity: 'block' | 'flag';
}

export interface DraftValidation {
  ok: boolean;
  issues: DraftIssue[];
}

export interface ValidateDraftInput {
  content: SeoContent;
  allowedKeywords: readonly string[];
  lockedPrimary: string;
  allowedSlugs: ReadonlyMap<string, string>;
  duplicatePrimary: boolean;
}

function block(issues: DraftIssue[], code: string, message: string) {
  issues.push({ code, message, severity: 'block' });
}

export function validateDraft(input: ValidateDraftInput): DraftValidation {
  const issues: DraftIssue[] = [];
  const { content } = input;
  const allowed = new Set(input.allowedKeywords.map((keyword) => keyword.toLowerCase()));

  if (content.metaTitle.trim().length === 0 || content.metaTitle.length > 70) {
    block(issues, 'title_length', 'Meta title must be 1–70 characters.');
  }
  if (content.metaDescription.trim().length === 0 || content.metaDescription.length > 160) {
    block(issues, 'description_length', 'Meta description must be 1–160 characters.');
  }
  if (content.keywords.trim().length === 0 || content.keywords.length > 200) {
    block(issues, 'keywords_length', 'Keywords must be 1–200 characters.');
  }
  const locked = input.lockedPrimary.trim();
  const primary = content.primaryKeyword.trim();
  const inResearch = allowed.has(primary.toLowerCase());
  const lockedInResearch = locked.length > 0 && allowed.has(locked.toLowerCase());
  const sameAsLocked = locked.length > 0 && sameKeywordMeaning(primary, locked);
  if (!inResearch && !(sameAsLocked && lockedInResearch)) {
    block(issues, 'primary_not_in_research', 'Primary keyword was not returned by DataForSEO.');
  } else if (locked && lockedInResearch && !sameAsLocked && primary.toLowerCase() !== locked.toLowerCase()) {
    block(
      issues,
      'primary_mismatch',
      `Primary keyword must keep the meaning of ${locked}, the keyword the SERP was fetched for.`
    );
  }
  if (!content.articleMarkdown.trim() && content.sections.length === 0) {
    block(issues, 'content_empty', 'The draft needs markdown page content or guide sections.');
  }
  if (content.disclaimer.trim().length === 0) {
    block(issues, 'disclaimer_missing', 'A short disclaimer matched to this tool is required.');
  }
  for (const link of content.links) {
    if (link.proposed || !link.slug.trim()) continue;
    if (!input.allowedSlugs.has(link.slug)) {
      block(issues, 'dead_slug', `Link slug “${link.slug}” is not a live calculator on this site.`);
    }
  }
  if (input.duplicatePrimary) {
    block(issues, 'duplicate_primary', 'Another draft in this campaign already uses this primary keyword.');
  }

  if (content.sections.some((section) => section.formula.trim().length > 0)) {
    issues.push({
      code: 'formula_unverified',
      message: 'A formula is present. Confirm it against the calculator before publishing.',
      severity: 'flag',
    });
  }

  return { ok: !issues.some((issue) => issue.severity === 'block'), issues };
}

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

const BRAND_SUFFIX = ' | Omega Calculators';

function block(issues: DraftIssue[], code: string, message: string) {
  issues.push({ code, message, severity: 'block' });
}

function flag(issues: DraftIssue[], code: string, message: string) {
  issues.push({ code, message, severity: 'flag' });
}

/** Accept a normal or lookalike pipe and trailing space so a real brand suffix is not flagged. */
function hasBrandSuffix(title: string): boolean {
  const normalized = title
    .replace(/\u00a0/g, ' ')
    .replace(/[\uFF5C\u2502\u2223]/g, '|')
    .trimEnd();
  return normalized.endsWith(BRAND_SUFFIX);
}

function level2Headings(markdown: string): string[] {
  return markdown
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter((line) => line.startsWith('## ') && !line.startsWith('### '))
    .map((line) => line.slice(3).trim());
}

function isSeparatorRow(line: string): boolean {
  const cells = line
    .split('|')
    .map((cell) => cell.trim())
    .filter((cell) => cell.length > 0);
  return cells.length > 0 && cells.every((cell) => /^:?-{3,}:?$/.test(cell));
}

/** Data rows in each Markdown table, not counting the header or the dash row. */
function tableDataRowCounts(markdown: string): number[] {
  const lines = markdown.split(/\r?\n/);
  const counts: number[] = [];
  let index = 0;
  while (index < lines.length) {
    if (!lines[index].trim().startsWith('|')) {
      index += 1;
      continue;
    }
    const blockLines: string[] = [];
    while (index < lines.length && lines[index].trim().startsWith('|')) {
      blockLines.push(lines[index].trim());
      index += 1;
    }
    const dataRows = blockLines.filter((line, row) => row > 0 && !isSeparatorRow(line));
    counts.push(dataRows.length);
  }
  return counts;
}

const PLACEHOLDER_CELL = /^(?:n\/a|na|tbd|tba|todo|xxx|—|–|-|\?+)$/i;

function cellsOf(line: string): string[] {
  return line
    .trim()
    .replace(/^\|/, '')
    .replace(/\|$/, '')
    .split('|')
    .map((cell) => cell.trim());
}

/** A started table with a blank cell, empty parentheses, or a placeholder. */
function hasIncompleteTable(markdown: string): boolean {
  const lines = markdown.split(/\r?\n/);
  let index = 0;
  while (index < lines.length) {
    if (!lines[index].trim().startsWith('|')) {
      index += 1;
      continue;
    }
    while (index < lines.length && lines[index].trim().startsWith('|')) {
      const line = lines[index].trim();
      index += 1;
      if (isSeparatorRow(line)) continue;
      if (
        cellsOf(line).some(
          (cell) => cell.length === 0 || /\(\s*\)/.test(cell) || PLACEHOLDER_CELL.test(cell)
        )
      ) {
        return true;
      }
    }
  }
  return false;
}

function isHeading(line: string): boolean {
  return /^#{2,3}\s+\S/.test(line) && !line.startsWith('####');
}

function headingText(line: string): string {
  return line.replace(/^#{2,3}\s+/, '').trim().toLowerCase();
}

const RESULT_TABLE = /\b(emi|interest|payable|payment|pkr|total paid|amount due)\b|\$\s?\d/i;

const NAMED_TABLE_HEADING = new Set(['reference table', 'size chart', 'calculation results']);

const EMPTY_SECTION = /^(?:n\/a|na|none|not applicable|no reference table|no size chart|—|–|-)\.?$/i;

/** A named table heading whose section has no table, or is only a placeholder such as N/A. */
function hasEmptyTableSection(lines: string[]): boolean {
  for (let index = 0; index < lines.length; index += 1) {
    const line = lines[index].trim();
    if (!isHeading(line) || !NAMED_TABLE_HEADING.has(headingText(line))) continue;
    let hasTable = false;
    let placeholder = false;
    for (let cursor = index + 1; cursor < lines.length; cursor += 1) {
      const next = lines[cursor].trim();
      if (isHeading(next)) break;
      if (next.startsWith('|')) hasTable = true;
      if (EMPTY_SECTION.test(next)) placeholder = true;
    }
    if (!hasTable || placeholder) return true;
  }
  const hasTable = lines.some((line) => line.trim().startsWith('|') && !isSeparatorRow(line));
  return !hasTable && /\b(reference table|size chart)\b/i.test(lines.join('\n'));
}

function checkArticleMarkdown(issues: DraftIssue[], markdown: string) {
  const trimmed = markdown.trim();
  if (!trimmed) return;
  const firstLine = trimmed.split(/\r?\n/).find((line) => line.trim().length > 0)?.trim() ?? '';
  if (!firstLine.startsWith('## ') || firstLine.startsWith('### ')) {
    block(
      issues,
      'markdown_opening_heading',
      'The article must open with a level-2 heading, such as "## Short introduction".'
    );
  }
  const headings = level2Headings(trimmed);
  if (headings.length < 2) {
    block(
      issues,
      'markdown_headings',
      'The article needs at least two level-2 headings so the table of contents is not only Related calculators.'
    );
  }
  const lines = trimmed.split(/\r?\n/);
  for (const line of lines) {
    const label = line.trim().replace(/^#{2,3}\s+/, '');
    if (!isHeading(line.trim())) continue;
    const normalized = label.toLowerCase();
    if (normalized.includes('size chart') && normalized.includes('reference')) {
      block(
        issues,
        'ambiguous_table_heading',
        `Use "## Size chart", "## Reference table", or "### Calculation results", not "${label}".`
      );
    }
  }
  let sawOrdered = false;
  let sawUnordered = false;
  for (const line of lines) {
    const trimmedLine = line.trim();
    if (isHeading(trimmedLine)) {
      sawOrdered = false;
      sawUnordered = false;
      continue;
    }
    if (/^\d+\.\s+\S/.test(trimmedLine)) sawOrdered = true;
    if (/^[-*]\s+\S/.test(trimmedLine)) sawUnordered = true;
    if (sawOrdered && sawUnordered) {
      block(
        issues,
        'mixed_list',
        'Do not switch between a numbered list and a bullet list in the same section. Start a new heading first.'
      );
      break;
    }
  }
  for (let index = 0; index < lines.length; index += 1) {
    if (!lines[index].trim().startsWith('|')) continue;
    let previous = index - 1;
    while (previous >= 0 && !isHeading(lines[previous].trim())) previous -= 1;
    const previousLine = previous >= 0 ? lines[previous].trim() : '';
    const title = headingText(previousLine);
    if (!NAMED_TABLE_HEADING.has(title)) {
      block(
        issues,
        'table_missing_heading',
        'Every table needs a Size chart, Reference table, or Calculation results heading in its section.'
      );
      break;
    }
    const tableLines: string[] = [];
    let cursor = index;
    while (cursor < lines.length && lines[cursor].trim().startsWith('|')) {
      tableLines.push(lines[cursor]);
      cursor += 1;
    }
    const tableText = tableLines.join(' ');
    const exampleResults = /\b(emi|total interest|total amount payable|total paid)\b/i.test(tableText);
    if (title === 'size chart' && (exampleResults || RESULT_TABLE.test(tableText))) {
      block(
        issues,
        'wrong_table_heading',
        'These rows are not sizes. Use "## Reference table" or "### Calculation results".'
      );
      break;
    }
    if (title === 'reference table' && exampleResults) {
      block(
        issues,
        'wrong_table_heading',
        'These rows are the worked example. Title the table "### Calculation results".'
      );
      break;
    }
    index = cursor - 1;
  }
  const boldTitle = trimmed
    .split(/\r?\n/)
    .map((line) => line.trim())
    .find((line) => (line === firstLine && /^\*\*[^*]+\*\*/.test(line)) || /^\*\*[^*]+\*\*\s+\S/.test(line));
  if (boldTitle) {
    const shown = boldTitle.length > 120 ? `${boldTitle.slice(0, 117)}...` : boldTitle;
    block(
      issues,
      'bold_section_title',
      `Replace "${shown}" with a level-2 heading on its own line, a blank line, then the sentence. Never start a line with **bold words** and then the sentence.`
    );
  }
  if (tableDataRowCounts(trimmed).some((count) => count < 2)) {
    block(
      issues,
      'single_row_table',
      'Do not show Calculation results unless the table has more than one data row. One row means delete the heading and the table, and write the result as a sentence.'
    );
  }
  if (hasIncompleteTable(trimmed)) {
    block(
      issues,
      'incomplete_table',
      'Finish every cell. Do not leave a blank, "months ()", or another placeholder in a table.'
    );
  }
  if (hasEmptyTableSection(lines)) {
    block(
      issues,
      'empty_table_section',
      'Omit Reference table, Size chart, and Calculation results when there is no table. Do not write N/A.'
    );
  }
}

export function validateDraft(input: ValidateDraftInput): DraftValidation {
  const issues: DraftIssue[] = [];
  const { content } = input;
  const allowed = new Set(input.allowedKeywords.map((keyword) => keyword.toLowerCase()));

  if (content.metaTitle.trim().length === 0 || content.metaTitle.length > 70) {
    block(issues, 'title_length', 'Meta title must be 1–70 characters.');
  }
  if (!hasBrandSuffix(content.metaTitle) && `${content.metaTitle.trim()}${BRAND_SUFFIX}`.length <= 70) {
    flag(issues, 'title_brand', `Meta title should end with "${BRAND_SUFFIX}" when that still fits in 70 characters.`);
  }
  checkArticleMarkdown(issues, content.articleMarkdown);
  if (/\\[a-zA-Z]+/.test(content.articleMarkdown)) {
    block(
      issues,
      'formula_in_article',
      'Put the formula in verifiedFormula. The article must not contain TeX commands such as \\frac.'
    );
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

  if (
    content.verifiedFormula.trim().length > 0 ||
    content.sections.some((section) => section.formula.trim().length > 0)
  ) {
    issues.push({
      code: 'formula_unverified',
      message: 'A formula is present. Confirm it against the calculator before publishing.',
      severity: 'flag',
    });
  }

  return { ok: !issues.some((issue) => issue.severity === 'block'), issues };
}

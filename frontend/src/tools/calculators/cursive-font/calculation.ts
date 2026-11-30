import { mapCodePoint } from './unicode-mappings';
import {
  MAX_INPUT_CHARS,
  MODEL_NOTE,
  SAMPLE_TEXT,
  STYLE_META,
  type CursiveFontResult,
  type CursiveStyleId,
  type GeneratedStyleRow,
  type StyleCategory,
} from './types';

export function splitCodePoints(text: string): string[] {
  return Array.from(text);
}

export function transformText(
  input: string,
  styleId: CursiveStyleId
): string {
  if (input === '') return '';
  let out = '';
  for (const ch of splitCodePoints(input)) {
    out += mapCodePoint(ch, styleId);
  }
  return out;
}

export function generateAllStyles(input: string): GeneratedStyleRow[] {
  return STYLE_META.map((meta) => ({
    id: meta.id,
    label: meta.label,
    description: meta.description,
    category: meta.category,
    value: transformText(input, meta.id),
  }));
}

export function filterStyles(
  rows: GeneratedStyleRow[],
  opts: {
    search: string;
    filter: StyleCategory;
    favoriteIds: CursiveStyleId[];
  }
): GeneratedStyleRow[] {
  const q = opts.search.trim().toLowerCase();
  let list = rows;

  if (opts.filter === 'favorites') {
    list = list.filter((r) => opts.favoriteIds.includes(r.id));
  } else if (opts.filter !== 'all') {
    list = list.filter((r) => r.category === opts.filter);
  }

  if (q) {
    list = list.filter((r) => {
      const meta = STYLE_META.find((m) => m.id === r.id);
      const hay =
        `${r.label} ${r.description} ${meta?.keywords ?? ''}`.toLowerCase();
      return hay.includes(q);
    });
  }

  if (opts.filter !== 'favorites' && opts.favoriteIds.length > 0) {
    const favSet = new Set(opts.favoriteIds);
    list = [
      ...list.filter((r) => favSet.has(r.id)),
      ...list.filter((r) => !favSet.has(r.id)),
    ];
  }

  return list;
}

export function calculateCursiveFont(args: {
  text: string;
  search: string;
  filter: StyleCategory;
  favoriteIds: CursiveStyleId[];
}): CursiveFontResult {
  const codePointCount = [...args.text].length;
  const truncatedRejected = codePointCount > MAX_INPUT_CHARS;
  const isSample = !truncatedRejected && codePointCount === 0;
  const source = truncatedRejected
    ? ''
    : isSample
      ? SAMPLE_TEXT
      : args.text;

  if (truncatedRejected) {
    return {
      rows: [],
      allRows: [],
      charCount: args.text.length,
      codePointCount,
      truncatedRejected: true,
      isSample: false,
      modelNote: MODEL_NOTE,
    };
  }

  const allRows = generateAllStyles(source);
  const rows = filterStyles(allRows, {
    search: args.search,
    filter: args.filter,
    favoriteIds: args.favoriteIds,
  });

  return {
    rows,
    allRows,
    charCount: args.text.length,
    codePointCount,
    truncatedRejected: false,
    isSample,
    modelNote: MODEL_NOTE,
  };
}

export function formatResultSummary(
  result: CursiveFontResult,
  original: string,
  pageUrl: string
): string {
  const lines = [
    'Cursive Font Generator',
    'Omega Calculators',
    '',
    `Original: ${original || SAMPLE_TEXT}`,
    '',
  ];
  const rows = result.allRows.length > 0 ? result.allRows : result.rows;
  for (const row of rows) {
    lines.push(`${row.label}: ${row.value}`);
  }
  lines.push('', result.modelNote, '', pageUrl);
  return lines.join('\n');
}

export function formatCopyAllStyles(
  result: CursiveFontResult,
  original: string
): string {
  const lines = [
    'Cursive Font Generator',
    '',
    `Original: ${original || SAMPLE_TEXT}`,
    '',
  ];
  const rows = result.allRows.length > 0 ? result.allRows : result.rows;
  for (const row of rows) {
    lines.push(`${row.label}: ${row.value}`);
  }
  return lines.join('\n');
}

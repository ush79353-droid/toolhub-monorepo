import { mapCodePoint } from './unicode-mappings';
import {
  MAX_INPUT_CHARS,
  MODEL_NOTE,
  STYLE_META,
  type GeneratedStyleRow,
  type ItalicStyleId,
  type ItalicTextResult,
} from './types';

export function splitCodePoints(text: string): string[] {
  return Array.from(text);
}

export function transformText(input: string, styleId: ItalicStyleId): string {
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
    value: transformText(input, meta.id),
  }));
}

export function filterStyles(
  rows: GeneratedStyleRow[],
  opts: {
    search: string;
    favoritesOnly: boolean;
    favoriteIds: ItalicStyleId[];
  }
): GeneratedStyleRow[] {
  const q = opts.search.trim().toLowerCase();
  let list = rows;

  if (q) {
    list = list.filter((r) => {
      const meta = STYLE_META.find((m) => m.id === r.id);
      const hay =
        `${r.label} ${r.description} ${meta?.keywords ?? ''}`.toLowerCase();
      return hay.includes(q);
    });
  }

  if (opts.favoritesOnly) {
    list = list.filter((r) => opts.favoriteIds.includes(r.id));
  }

  if (!opts.favoritesOnly && opts.favoriteIds.length > 0) {
    const favSet = new Set(opts.favoriteIds);
    list = [
      ...list.filter((r) => favSet.has(r.id)),
      ...list.filter((r) => !favSet.has(r.id)),
    ];
  }

  return list;
}

export function calculateItalicText(args: {
  text: string;
  search: string;
  favoritesOnly: boolean;
  favoriteIds: ItalicStyleId[];
}): ItalicTextResult {
  const codePointCount = [...args.text].length;
  const truncatedRejected = codePointCount > MAX_INPUT_CHARS;
  if (truncatedRejected || codePointCount === 0) {
    return {
      rows: [],
      charCount: args.text.length,
      codePointCount,
      truncatedRejected,
      modelNote: MODEL_NOTE,
    };
  }

  const all = generateAllStyles(args.text);
  const rows = filterStyles(all, {
    search: args.search,
    favoritesOnly: args.favoritesOnly,
    favoriteIds: args.favoriteIds,
  });

  return {
    rows,
    charCount: args.text.length,
    codePointCount,
    truncatedRejected: false,
    modelNote: MODEL_NOTE,
  };
}

export function formatCopyAll(rows: GeneratedStyleRow[]): string {
  return rows.map((r) => `${r.label}:\n${r.value}`).join('\n\n');
}

export function formatResultSummary(
  result: ItalicTextResult,
  original: string,
  pageUrl: string
): string {
  const lines = [
    'Italic Text Generator',
    'Omega Calculators',
    '',
    `Original: ${original}`,
    '',
  ];
  for (const row of result.rows) {
    lines.push(`${row.label}: ${row.value}`);
  }
  lines.push('', result.modelNote, '', pageUrl);
  return lines.join('\n');
}

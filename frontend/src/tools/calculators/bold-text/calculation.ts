import { mapCodePoint } from './unicode-mappings';
import {
  MAX_INPUT_CHARS,
  MODEL_NOTE,
  STYLE_META,
  type BoldTextResult,
  type BoldTextStyleId,
  type GeneratedStyleRow,
  type StyleCategory,
} from './types';

/**
 * Split into code points (not UTF-16 units).
 * Emoji ZWJ sequences stay as multiple code points but each unmapped → preserved.
 */
export function splitCodePoints(text: string): string[] {
  return Array.from(text);
}

export function transformText(
  input: string,
  styleId: BoldTextStyleId
): string {
  if (input === '') return '';
  const parts = splitCodePoints(input);
  let out = '';
  for (const ch of parts) {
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
    favoritesOnly: boolean;
    favoriteIds: BoldTextStyleId[];
  }
): GeneratedStyleRow[] {
  const q = opts.search.trim().toLowerCase();
  let list = rows;

  if (opts.filter !== 'all') {
    list = list.filter((r) => r.category === opts.filter);
  }

  if (q) {
    list = list.filter((r) => {
      const meta = STYLE_META.find((m) => m.id === r.id);
      const hay = `${r.label} ${r.description} ${meta?.keywords ?? ''}`.toLowerCase();
      return hay.includes(q);
    });
  }

  if (opts.favoritesOnly) {
    list = list.filter((r) => opts.favoriteIds.includes(r.id));
  }

  // Favorites first when not filtering favorites-only
  if (!opts.favoritesOnly && opts.favoriteIds.length > 0) {
    const favSet = new Set(opts.favoriteIds);
    list = [
      ...list.filter((r) => favSet.has(r.id)),
      ...list.filter((r) => !favSet.has(r.id)),
    ];
  }

  return list;
}

export function calculateBoldText(args: {
  text: string;
  search: string;
  filter: StyleCategory;
  favoritesOnly: boolean;
  favoriteIds: BoldTextStyleId[];
}): BoldTextResult {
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
    filter: args.filter,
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

export function formatResultSummary(
  result: BoldTextResult,
  original: string,
  pageUrl: string
): string {
  const lines = [
    'Bold Text Generator',
    'Omega Calculators',
    '',
    `Original: ${original}`,
    '',
  ];
  for (const row of result.rows.slice(0, 8)) {
    lines.push(`${row.label}: ${row.value}`);
  }
  if (result.rows.length > 8) {
    lines.push(`…and ${result.rows.length - 8} more styles`);
  }
  lines.push('', result.modelNote, '', pageUrl);
  return lines.join('\n');
}

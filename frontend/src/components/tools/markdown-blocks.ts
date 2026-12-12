export interface MdHeading {
  type: 'heading';
  level: 2 | 3;
  text: string;
  id: string;
}

export interface MdParagraph {
  type: 'paragraph';
  text: string;
}

export interface MdList {
  type: 'list';
  ordered: boolean;
  items: string[];
}

export interface MdTable {
  type: 'table';
  headers: string[];
  rows: string[][];
}

export type MdBlock = MdHeading | MdParagraph | MdList | MdTable;

export function headingId(text: string, used: Map<string, number>): string {
  const base = text.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '') || 'section';
  const seen = used.get(base) ?? 0;
  used.set(base, seen + 1);
  return seen === 0 ? base : `${base}-${seen + 1}`;
}

function isTableSeparator(line: string): boolean {
  return /^\s*\|?\s*:?-{3,}:?\s*(\|\s*:?-{3,}:?\s*)+\|?\s*$/.test(line);
}

function splitRow(line: string): string[] {
  return line
    .trim()
    .replace(/^\|/, '')
    .replace(/\|$/, '')
    .split('|')
    .map((cell) => cell.trim());
}

/** Headings, paragraphs, lists, and GitHub-style tables. HTML is left as text. */
export function parseMarkdownBlocks(source: string): MdBlock[] {
  const lines = source.replace(/\r\n/g, '\n').split('\n');
  const blocks: MdBlock[] = [];
  const used = new Map<string, number>();
  const paragraph: string[] = [];
  let index = 0;

  const flushParagraph = () => {
    const text = paragraph.join(' ').trim();
    paragraph.length = 0;
    if (text) blocks.push({ type: 'paragraph', text });
  };

  while (index < lines.length) {
    const line = lines[index] ?? '';
    if (!line.trim()) {
      flushParagraph();
      index += 1;
      continue;
    }

    const heading = /^(#{2,3})\s+(\S.*?)\s*$/.exec(line);
    if (heading) {
      flushParagraph();
      const marks = heading[1] ?? '##';
      const text = (heading[2] ?? '').replace(/\s+#+\s*$/, '');
      blocks.push({
        type: 'heading',
        level: marks.length === 2 ? 2 : 3,
        text,
        id: headingId(text, used),
      });
      index += 1;
      continue;
    }

    if (line.includes('|') && isTableSeparator(lines[index + 1] ?? '')) {
      flushParagraph();
      const headers = splitRow(line);
      index += 2;
      const rows: string[][] = [];
      while (index < lines.length && (lines[index] ?? '').includes('|') && (lines[index] ?? '').trim()) {
        rows.push(splitRow(lines[index] ?? ''));
        index += 1;
      }
      blocks.push({ type: 'table', headers, rows });
      continue;
    }

    const unordered = /^\s*[-*]\s+(.+)$/.exec(line);
    const ordered = /^\s*\d+\.\s+(.+)$/.exec(line);
    if (unordered || ordered) {
      flushParagraph();
      const isOrdered = Boolean(ordered);
      const items: string[] = [];
      while (index < lines.length) {
        const item = isOrdered
          ? /^\s*\d+\.\s+(.+)$/.exec(lines[index] ?? '')
          : /^\s*[-*]\s+(.+)$/.exec(lines[index] ?? '');
        if (!item) break;
        items.push(item[1] ?? '');
        index += 1;
      }
      blocks.push({ type: 'list', ordered: isOrdered, items });
      continue;
    }

    paragraph.push(line.trim());
    index += 1;
  }

  flushParagraph();
  return blocks;
}

export function markdownHeadingToc(source: string): { id: string; label: string }[] {
  return parseMarkdownBlocks(source)
    .filter((block): block is MdHeading => block.type === 'heading' && block.level === 2)
    .map((block) => ({ id: block.id, label: block.text }));
}

const FAQ_SECTION = /^#{2,3}\s+(faqs?|frequently asked questions)\s*$/i;

/** The page FAQ block is separate. Drop a duplicate FAQ section from article markdown. */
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

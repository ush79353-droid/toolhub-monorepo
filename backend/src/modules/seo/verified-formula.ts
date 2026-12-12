/**
 * Pull a TeX formula out of `## Verified method` so the article stays prose
 * and the equation renders on its own. Keep in sync with
 * `frontend/src/components/tools/verified-formula.ts`.
 */

const VERIFIED_HEADING = /^##\s+verified method\s*$/i;
const NEXT_H2 = /^##\s+\S/;
const TEX_COMMAND = /\\[a-zA-Z]+/;
const WHERE_LINE = /^(?:[-*]\s+)?where\b/i;

export interface SplitVerifiedFormula {
  markdown: string;
  formula: string;
  note: string;
}

export function separateVerifiedFormula(
  markdown: string,
  formula = '',
  note = ''
): SplitVerifiedFormula {
  const lines = markdown.replace(/\r\n/g, '\n').split('\n');
  const start = lines.findIndex((line) => VERIFIED_HEADING.test(line.trim()));
  if (start < 0) {
    return { markdown: markdown.trim(), formula: formula.trim(), note: note.trim() };
  }
  let end = lines.length;
  for (let index = start + 1; index < lines.length; index += 1) {
    if (NEXT_H2.test(lines[index]?.trim() ?? '')) {
      end = index;
      break;
    }
  }

  const kept: string[] = [];
  const lifted: string[] = [];
  const where: string[] = [];
  for (const line of lines.slice(start + 1, end)) {
    const { math, rest } = extractMath(line);
    if (math) lifted.push(math);
    const trimmed = rest.trim();
    if (!trimmed) continue;
    if (!note.trim() && WHERE_LINE.test(trimmed)) where.push(trimmed.replace(/^[-*]\s+/, ''));
    else kept.push(rest);
  }

  const nextLines = [...lines.slice(0, start + 1), ...kept, ...lines.slice(end)];
  return {
    markdown: nextLines.join('\n').replace(/\n{3,}/g, '\n\n').trim(),
    formula: formula.trim() || lifted.join('\n\n'),
    note: note.trim() || where.join(' '),
  };
}

function extractMath(line: string): { math: string; rest: string } {
  const commandAt = line.search(TEX_COMMAND);
  if (commandAt < 0) return { math: '', rest: line };
  const start = consumeLeft(line, commandAt);
  let end = commandAt;
  while (end < line.length) {
    if (line[end] === '\\' && /[a-zA-Z]/.test(line[end + 1] ?? '')) {
      end = consumeCommand(line, end);
      continue;
    }
    const gap = line.slice(end);
    const next = gap.search(/\\[a-zA-Z]+/);
    if (next > 0 && next <= 24 && /^[\s0-9a-zA-Z=+\-*/^_().,]*$/.test(gap.slice(0, next))) {
      end += next;
      continue;
    }
    break;
  }
  const math = unwrapMath(line.slice(start, end));
  const rest = tidyRest(`${line.slice(0, start)}${line.slice(end)}`);
  if (!math) return { math: '', rest: line };
  const again = extractMath(rest);
  if (!again.math) return { math, rest };
  return { math: `${math}\n\n${again.math}`, rest: again.rest };
}

function consumeLeft(line: string, commandAt: number): number {
  let index = commandAt;
  while (index > 0 && /[\s0-9a-zA-Z=+\-/.,()]/.test(line[index - 1] ?? '')) index -= 1;
  return index;
}

function consumeCommand(line: string, commandAt: number): number {
  let index = commandAt + 1;
  while (index < line.length && /[a-zA-Z]/.test(line[index] ?? '')) index += 1;
  while (index < line.length) {
    const char = line[index] ?? '';
    if (char === '{') {
      const close = matchBrace(line, index);
      if (close < 0) break;
      index = close + 1;
      continue;
    }
    if (char === '^' || char === '_') {
      index += 1;
      if (line[index] === '{') {
        const close = matchBrace(line, index);
        if (close < 0) break;
        index = close + 1;
        continue;
      }
      if (line[index] === '\\') {
        index = consumeCommand(line, index);
        continue;
      }
      while (index < line.length && /[a-zA-Z0-9]/.test(line[index] ?? '')) index += 1;
      continue;
    }
    break;
  }
  return index;
}

function matchBrace(line: string, open: number): number {
  let depth = 0;
  for (let index = open; index < line.length; index += 1) {
    if (line[index] === '{') depth += 1;
    else if (line[index] === '}') {
      depth -= 1;
      if (depth === 0) return index;
    }
  }
  return -1;
}

function unwrapMath(value: string): string {
  let math = value.trim();
  if (math.startsWith('\\(') && math.endsWith('\\)')) math = math.slice(2, -2).trim();
  if (math.startsWith('$$') && math.endsWith('$$')) math = math.slice(2, -2).trim();
  else if (math.startsWith('$') && math.endsWith('$')) math = math.slice(1, -1).trim();
  if (wrapsInParens(math)) math = math.slice(1, -1).trim();
  else if (math.startsWith('(') && parenDepth(math) > 0) math = math.replace(/^\(\s*/, '').trim();
  return math;
}

function parenDepth(value: string): number {
  let depth = 0;
  for (const char of value) {
    if (char === '(') depth += 1;
    else if (char === ')') depth -= 1;
  }
  return depth;
}

function wrapsInParens(value: string): boolean {
  if (!value.startsWith('(') || !value.endsWith(')')) return false;
  let depth = 0;
  for (let index = 0; index < value.length; index += 1) {
    if (value[index] === '(') depth += 1;
    else if (value[index] === ')') {
      depth -= 1;
      if (depth === 0) return index === value.length - 1;
    }
  }
  return false;
}

function tidyRest(value: string): string {
  const trimmed = value.replace(/[ \t]{2,}/g, ' ').replace(/\s+\)/g, ')').replace(/\(\s*$/, '').replace(/\s*\)\s*$/, '').trim();
  if (!trimmed || /^[-*]\s*$/.test(trimmed)) return '';
  return trimmed;
}

/**
 * Chemical formula tokenizer + recursive descent parser.
 * Supports elements, subscripts, (), [], {}, hydrates (·), leading coefficients.
 */

import { ELEMENT_BY_SYMBOL } from './periodicTableData';

export type AtomMap = Record<string, number>;

export interface ParsedFormula {
  original: string;
  normalized: string;
  leadingCoefficient: number;
  atoms: AtomMap;
  totalAtoms: number;
  uniqueElements: number;
}

type Token =
  | { type: 'element'; value: string }
  | { type: 'number'; value: number }
  | { type: 'open'; value: '(' | '[' | '{' }
  | { type: 'close'; value: ')' | ']' | '}' }
  | { type: 'dot' };

const OPEN_CLOSE: Record<string, string> = {
  '(': ')',
  '[': ']',
  '{': '}',
};

function isUpper(ch: string): boolean {
  return ch >= 'A' && ch <= 'Z';
}

function isLower(ch: string): boolean {
  return ch >= 'a' && ch <= 'z';
}

function isDigit(ch: string): boolean {
  return ch >= '0' && ch <= '9';
}

export function tokenizeChemicalFormula(raw: string): Token[] {
  const s = raw
    .trim()
    .replace(/\s+/g, '')
    .replace(/[·•∙･]/g, '·')
    .replace(/\./g, '·');
  if (!s) throw new Error('Molecular formula is required.');

  const tokens: Token[] = [];
  let i = 0;
  while (i < s.length) {
    const ch = s[i]!;
    if (ch === '·') {
      tokens.push({ type: 'dot' });
      i += 1;
      continue;
    }
    if (ch === '(' || ch === '[' || ch === '{') {
      tokens.push({ type: 'open', value: ch });
      i += 1;
      continue;
    }
    if (ch === ')' || ch === ']' || ch === '}') {
      tokens.push({ type: 'close', value: ch });
      i += 1;
      continue;
    }
    if (isDigit(ch)) {
      let j = i + 1;
      while (j < s.length && isDigit(s[j]!)) j += 1;
      const n = Number(s.slice(i, j));
      if (!(n > 0) || !Number.isInteger(n)) {
        throw new Error('Invalid numeric subscript.');
      }
      tokens.push({ type: 'number', value: n });
      i = j;
      continue;
    }
    if (isUpper(ch)) {
      let j = i + 1;
      if (j < s.length && isLower(s[j]!)) j += 1;
      const sym = s.slice(i, j);
      if (!ELEMENT_BY_SYMBOL[sym]) {
        throw new Error(`Unknown chemical element symbol: ${sym}`);
      }
      tokens.push({ type: 'element', value: sym });
      i = j;
      continue;
    }
    throw new Error(`Invalid character in formula: ${ch}`);
  }
  return tokens;
}

function addAtoms(target: AtomMap, source: AtomMap, mult = 1): void {
  for (const [sym, count] of Object.entries(source)) {
    target[sym] = (target[sym] ?? 0) + count * mult;
  }
}

class Parser {
  private i = 0;
  constructor(private readonly tokens: Token[]) {}

  private peek(): Token | undefined {
    return this.tokens[this.i];
  }

  private next(): Token {
    const t = this.tokens[this.i];
    if (!t) throw new Error('Unexpected end of formula.');
    this.i += 1;
    return t;
  }

  parse(): { leading: number; atoms: AtomMap } {
    let leading = 1;
    if (
      this.peek()?.type === 'number' &&
      (this.tokens[1]?.type === 'element' || this.tokens[1]?.type === 'open')
    ) {
      leading = (this.next() as { type: 'number'; value: number }).value;
    }

    const atoms: AtomMap = {};
    this.parseSequence(atoms);
    if (this.peek()) {
      if (this.peek()?.type === 'close') {
        throw new Error('Unmatched closing parenthesis.');
      }
      throw new Error('Unexpected trailing tokens in formula.');
    }
    return { leading, atoms };
  }

  private parseSequence(into: AtomMap): void {
    while (this.peek()) {
      const t = this.peek()!;
      if (t.type === 'close') break;
      if (t.type === 'dot') {
        this.next();
        this.parseHydratePart(into);
        continue;
      }
      if (t.type === 'open') {
        this.parseGroup(into);
        continue;
      }
      if (t.type === 'element') {
        this.parseElement(into);
        continue;
      }
      if (t.type === 'number') {
        throw new Error('Unexpected number in formula.');
      }
      throw new Error('Invalid formula syntax.');
    }
  }

  private parseElement(into: AtomMap): void {
    const el = this.next();
    if (el.type !== 'element') throw new Error('Expected element symbol.');
    let count = 1;
    if (this.peek()?.type === 'number') {
      count = (this.next() as { type: 'number'; value: number }).value;
    }
    into[el.value] = (into[el.value] ?? 0) + count;
  }

  private parseGroup(into: AtomMap): void {
    const open = this.next();
    if (open.type !== 'open') throw new Error('Expected opening group.');
    const expected = OPEN_CLOSE[open.value];
    const inner: AtomMap = {};
    this.parseSequence(inner);
    if (!this.peek()) {
      throw new Error('Unclosed formula group.');
    }
    const close = this.next();
    if (close.type !== 'close' || close.value !== expected) {
      throw new Error(
        expected
          ? `Expected closing '${expected}'.`
          : 'Unmatched closing parenthesis.',
      );
    }
    if (Object.keys(inner).length === 0) {
      throw new Error('Empty formula group.');
    }
    let mult = 1;
    if (this.peek()?.type === 'number') {
      mult = (this.next() as { type: 'number'; value: number }).value;
    }
    addAtoms(into, inner, mult);
  }

  private parseHydratePart(into: AtomMap): void {
    // Optional coefficient before hydrate formula, e.g. ·5H2O
    let mult = 1;
    if (this.peek()?.type === 'number') {
      const n = this.peek() as { type: 'number'; value: number };
      const next = this.tokens[this.i + 1];
      if (next && (next.type === 'element' || next.type === 'open')) {
        mult = n.value;
        this.next();
      }
    }
    const part: AtomMap = {};
    if (!this.peek() || this.peek()?.type === 'dot' || this.peek()?.type === 'close') {
      throw new Error('Invalid hydrate notation.');
    }
    // Parse one unit (element or group) then continue same hydrate segment until next · or end
    while (
      this.peek() &&
      this.peek()!.type !== 'dot' &&
      this.peek()!.type !== 'close'
    ) {
      const t = this.peek()!;
      if (t.type === 'open') this.parseGroup(part);
      else if (t.type === 'element') this.parseElement(part);
      else if (t.type === 'number') {
        throw new Error('Invalid hydrate notation.');
      } else break;
    }
    if (Object.keys(part).length === 0) {
      throw new Error('Invalid hydrate notation.');
    }
    addAtoms(into, part, mult);
  }
}

export function parseChemicalFormula(formula: string): ParsedFormula {
  const original = formula.trim();
  const tokens = tokenizeChemicalFormula(original);
  const parser = new Parser(tokens);
  const { leading, atoms } = parser.parse();

  // Apply leading coefficient
  const scaled: AtomMap = {};
  for (const [sym, count] of Object.entries(atoms)) {
    scaled[sym] = count * leading;
  }

  const totalAtoms = Object.values(scaled).reduce((a, b) => a + b, 0);
  if (!(totalAtoms > 0)) {
    throw new Error('Formula contains no atoms.');
  }

  const normalized = Object.keys(scaled)
    .sort()
    .map((sym) => `${sym}${scaled[sym] === 1 ? '' : scaled[sym]}`)
    .join('');

  return {
    original,
    normalized,
    leadingCoefficient: leading,
    atoms: scaled,
    totalAtoms,
    uniqueElements: Object.keys(scaled).length,
  };
}

export function validateChemicalFormula(formula: string): string | null {
  try {
    parseChemicalFormula(formula);
    return null;
  } catch (err) {
    return err instanceof Error ? err.message : 'Invalid formula.';
  }
}

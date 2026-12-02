import fs from 'node:fs';
import zlib from 'node:zlib';
import type { IToolContributor } from '../modules/tools/tool.model';

export interface Person extends IToolContributor {}

export interface ToolRow {
  name: string;
  slug: string;
}

export interface Assignment {
  slug: string;
  name: string;
  topic: string;
  creator: Person;
  reviewers: Person[];
}

export interface TopicRule {
  id: string;
  tool: RegExp;
  person: RegExp;
}

function decodeXml(value: string): string {
  return value
    .replace(/<[^>]+>/g, '')
    .replace(/&amp;/g, '&')
    .replace(/&apos;/g, "'")
    .replace(/&#39;/g, "'")
    .replace(/&quot;/g, '"')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/\s+/g, ' ')
    .trim();
}

function readZipEntry(file: Buffer, name: string): Buffer {
  const eocd = file.lastIndexOf(Buffer.from([0x50, 0x4b, 0x05, 0x06]));
  if (eocd < 0) throw new Error('Spreadsheet is not a zip file.');
  let cursor = file.readUInt32LE(eocd + 16);
  const end = cursor + file.readUInt32LE(eocd + 12);
  while (cursor < end) {
    if (file.readUInt32LE(cursor) !== 0x02014b50) break;
    const method = file.readUInt16LE(cursor + 10);
    const compressedSize = file.readUInt32LE(cursor + 20);
    const nameLength = file.readUInt16LE(cursor + 28);
    const extraLength = file.readUInt16LE(cursor + 30);
    const commentLength = file.readUInt16LE(cursor + 32);
    const localOffset = file.readUInt32LE(cursor + 42);
    const entryName = file.subarray(cursor + 46, cursor + 46 + nameLength).toString('utf8');
    if (entryName === name) {
      const localNameLength = file.readUInt16LE(localOffset + 26);
      const localExtraLength = file.readUInt16LE(localOffset + 28);
      const start = localOffset + 30 + localNameLength + localExtraLength;
      const data = file.subarray(start, start + compressedSize);
      if (method === 0) return Buffer.from(data);
      if (method === 8) return zlib.inflateRawSync(data);
      throw new Error(`Unsupported zip method ${method} for ${name}.`);
    }
    cursor += 46 + nameLength + extraLength + commentLength;
  }
  throw new Error(`Missing ${name} in the spreadsheet.`);
}

function pushPerson(people: Person[], seen: Set<string>, columns: string[]): void {
  const name = columns[0] ?? '';
  const linkedInUrl = columns[1] ?? '';
  const designation = columns[2] ?? '';
  const about = (columns[3] ?? '').slice(0, 2000);
  if (!name || name === 'Full Name' || !linkedInUrl.startsWith('http')) return;
  if (seen.has(linkedInUrl)) return;
  seen.add(linkedInUrl);
  people.push({ name, linkedInUrl, designation, about });
}

function readOdsPeople(file: Buffer): Person[] {
  const xml = readZipEntry(file, 'content.xml').toString('utf8');
  const rows = xml.match(/<table:table-row[\s\S]*?<\/table:table-row>/g) ?? [];
  const people: Person[] = [];
  const seen = new Set<string>();

  for (const row of rows) {
    const columns: string[] = [];
    const cell = /<table:table-cell([^>]*)>([\s\S]*?)<\/table:table-cell>|<table:table-cell([^>]*)\/>/g;
    let match: RegExpExecArray | null;
    while ((match = cell.exec(row))) {
      const attrs = match[1] || match[3] || '';
      const repeat = Number((attrs.match(/table:number-columns-repeated="(\d+)"/) || [])[1] || 1);
      const text = [...(match[2] || '').matchAll(/<text:p[^>]*>([\s\S]*?)<\/text:p>/g)]
        .map((part) => decodeXml(part[1] ?? ''))
        .join(' ');
      const copies = Math.min(repeat, 4);
      for (let i = 0; i < copies; i += 1) columns.push(text);
      if (repeat > 4) break;
    }
    pushPerson(people, seen, columns);
  }

  if (people.length === 0) throw new Error('The spreadsheet has no contributor rows.');
  return people;
}

function readXlsxPeople(file: Buffer): Person[] {
  const xml = readZipEntry(file, 'xl/worksheets/sheet1.xml').toString('utf8');
  const rows = [...xml.matchAll(/<row\b[^>]*>([\s\S]*?)<\/row>/g)].map((row) => row[1] ?? '');
  const people: Person[] = [];
  const seen = new Set<string>();

  for (const row of rows) {
    const columns = ['', '', '', ''];
    const cell = /<c r="([A-D])\d+"[^>]*>([\s\S]*?)<\/c>/g;
    let match: RegExpExecArray | null;
    while ((match = cell.exec(row))) {
      const letter = match[1] ?? 'A';
      const text = [...(match[2] ?? '').matchAll(/<t[^>]*>([\s\S]*?)<\/t>/g)].map((part) => decodeXml(part[1] ?? '')).join(' ');
      columns[letter.charCodeAt(0) - 65] = text;
    }
    pushPerson(people, seen, columns);
  }

  if (people.length === 0) throw new Error('The spreadsheet has no contributor rows.');
  return people;
}

export function readPeople(filePath: string): Person[] {
  const file = fs.readFileSync(filePath);
  if (filePath.toLowerCase().endsWith('.xlsx')) return readXlsxPeople(file);
  return readOdsPeople(file);
}

function reviewerCount(slug: string): 1 | 2 {
  let hash = 0;
  for (const char of slug) hash = (hash * 33 + char.charCodeAt(0)) >>> 0;
  return (hash & 1) === 0 ? 1 : 2;
}

function textOf(person: Person): string {
  return `${person.designation} ${person.about}`;
}

function poolFor(toolName: string, people: Person[], topics: readonly TopicRule[], generalPattern: RegExp): { topic: string; pool: Person[] } {
  for (const topic of topics) {
    if (!topic.tool.test(toolName)) continue;
    const matched = people.filter((person) => topic.person.test(textOf(person))).sort((a, b) => a.name.localeCompare(b.name));
    if (matched.length > 0) return { topic: topic.id, pool: matched };
  }
  const general = people.filter((person) => generalPattern.test(textOf(person))).sort((a, b) => a.name.localeCompare(b.name));
  return { topic: 'general', pool: general.length > 0 ? general : [...people].sort((a, b) => a.name.localeCompare(b.name)) };
}

function take(pool: Person[], start: number, count: number, exclude: Set<string>): Person[] {
  const chosen: Person[] = [];
  if (pool.length === 0 || count === 0) return chosen;
  for (let step = 0; step < pool.length && chosen.length < count; step += 1) {
    const person = pool[(start + step) % pool.length];
    if (!person || exclude.has(person.linkedInUrl)) continue;
    exclude.add(person.linkedInUrl);
    chosen.push(person);
  }
  return chosen;
}

/** One creator, then one or two different reviewers, rotated inside the best designation pool. */
export function assignContributors(
  tools: readonly ToolRow[],
  people: readonly Person[],
  topics: readonly TopicRule[],
  generalPattern: RegExp
): Assignment[] {
  const cursors = new Map<string, number>();
  const general = poolFor(' ', [...people], [], generalPattern).pool;

  return tools.map((tool) => {
    const { topic, pool } = poolFor(tool.name, [...people], topics, generalPattern);
    const cursor = cursors.get(topic) ?? 0;
    const creator = pool[cursor % pool.length];
    if (!creator) throw new Error(`No creator available for ${tool.name}.`);
    const exclude = new Set<string>([creator.linkedInUrl]);
    const wanted = reviewerCount(tool.slug);
    let reviewers = take(pool, cursor + 1, wanted, exclude);
    if (reviewers.length < wanted) {
      reviewers = reviewers.concat(take(general, 0, wanted - reviewers.length, exclude));
    }
    cursors.set(topic, cursor + 1 + reviewers.length);
    return { slug: tool.slug, name: tool.name, topic, creator, reviewers };
  });
}

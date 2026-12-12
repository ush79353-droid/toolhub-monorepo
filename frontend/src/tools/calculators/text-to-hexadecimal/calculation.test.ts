/**
 * Text → hex fixtures.
 * Run: npx tsx src/tools/calculators/text-to-hexadecimal/calculation.test.ts
 */

import assert from 'node:assert/strict';
import {
  convertBytesToHex,
  convertTextToHex,
  encodeUtf16BE,
  encodeUtf16LE,
  encodeUtf8,
  encodeWindows1252,
  formatHexOutput,
  resolveSeparator,
} from './calculation';
import { ASCII_LOWER, ASCII_UPPER } from './content';
import { evaluateTextToHex } from './validation';
import { createDefaultInput } from './types';
import { WORKED_EXAMPLE } from './worked-example';

function hexOf(text: string, enc: Parameters<typeof convertTextToHex>[1] = 'utf-8') {
  const r = convertTextToHex(text, enc, 'space', '');
  assert.equal(r.ok, true);
  if (!r.ok) throw new Error('fail');
  return r.result.hex;
}

assert.equal(hexOf('Hello'), '48 65 6C 6C 6F');
assert.equal(hexOf('A'), '41');
assert.equal(hexOf('ABC'), '41 42 43');
assert.equal(hexOf('Hi!'), '48 69 21');
assert.equal(hexOf('é'), 'C3 A9');
assert.equal(hexOf('€'), 'E2 82 AC');
assert.equal(hexOf('😊'), 'F0 9F 98 8A');

// Preserve spaces / newlines
assert.equal(hexOf('A B'), '41 20 42');
assert.equal(hexOf('A\nB'), '41 0A 42');
assert.equal(hexOf('  '), '20 20');

// Separators
{
  const none = convertTextToHex('Hi', 'utf-8', 'none', '');
  assert.ok(none.ok);
  if (none.ok) assert.equal(none.result.hex, '4869');
  const comma = convertTextToHex('Hi', 'utf-8', 'comma', '');
  assert.ok(comma.ok);
  if (comma.ok) assert.equal(comma.result.hex, '48,69');
  const hyphen = convertTextToHex('Hi', 'utf-8', 'hyphen', '');
  assert.ok(hyphen.ok);
  if (hyphen.ok) assert.equal(hyphen.result.hex, '48-69');
  const colon = convertTextToHex('Hi', 'utf-8', 'colon', '');
  assert.ok(colon.ok);
  if (colon.ok) assert.equal(colon.result.hex, '48:69');
  const custom = convertTextToHex('Hi', 'utf-8', 'custom', '|');
  assert.ok(custom.ok);
  if (custom.ok) assert.equal(custom.result.hex, '48|69');
}

assert.equal(resolveSeparator('space', ''), ' ');
assert.equal(resolveSeparator('none', ''), '');
assert.equal(formatHexOutput(['48', '69'], ' '), '48 69');

// UTF-16 LE/BE "Hi" → H=0x0048, i=0x0069
{
  const le = convertBytesToHex(encodeUtf16LE('Hi'));
  assert.deepEqual(le, ['48', '00', '69', '00']);
  const be = convertBytesToHex(encodeUtf16BE('Hi'));
  assert.deepEqual(be, ['00', '48', '00', '69']);
  assert.equal(hexOf('Hi', 'utf-16le'), '48 00 69 00');
  assert.equal(hexOf('Hi', 'utf-16be'), '00 48 00 69');
  assert.equal(hexOf('Hi', 'utf-16'), '48 00 69 00'); // alias LE, no BOM
}

// Emoji UTF-16 surrogate pair (😊 U+1F60A)
{
  const le = encodeUtf16LE('😊');
  assert.equal(le.length, 4);
  // 0xD83D 0xDE0A
  assert.deepEqual(convertBytesToHex(le), ['3D', 'D8', '0A', 'DE']);
}

// Windows-1252
{
  const euro = encodeWindows1252('€');
  assert.equal(euro.ok, true);
  if (euro.ok) assert.deepEqual(Array.from(euro.bytes), [0x80]);
  const okAscii = encodeWindows1252('Hello');
  assert.equal(okAscii.ok, true);
  const smile = encodeWindows1252('😊');
  assert.equal(smile.ok, false);
}

// UTF-8 encoder matches TextEncoder
{
  const a = Array.from(encodeUtf8('café'));
  const b = Array.from(new TextEncoder().encode('café'));
  assert.deepEqual(a, b);
}

// Empty state
{
  const e = evaluateTextToHex(createDefaultInput());
  assert.ok(e.result?.empty);
  assert.equal(e.result?.hex, '');
}

// Reference table sanity
assert.equal(ASCII_UPPER[0]!.hex, '41');
assert.equal(ASCII_UPPER[25]!.hex, '5A');
assert.equal(ASCII_LOWER[0]!.hex, '61');
assert.equal(ASCII_LOWER[25]!.hex, '7A');

{
  const worked = convertTextToHex(
    WORKED_EXAMPLE.inputs.text,
    WORKED_EXAMPLE.inputs.encoding,
    WORKED_EXAMPLE.inputs.separatorPreset,
    WORKED_EXAMPLE.inputs.customSeparator,
  );
  assert.equal(worked.ok, true);
  if (!worked.ok) throw new Error('worked example failed');
  assert.equal(worked.result.hex, WORKED_EXAMPLE.outputs.hex);
  assert.deepEqual(worked.result.bytes, [...WORKED_EXAMPLE.outputs.bytes]);
  assert.equal(worked.result.byteCount, WORKED_EXAMPLE.outputs.byteCount);
  assert.equal(
    worked.result.characterCount,
    WORKED_EXAMPLE.outputs.characterCount,
  );
  assert.equal(
    worked.result.codePointCount,
    WORKED_EXAMPLE.outputs.codePointCount,
  );
  assert.equal(worked.result.encoding, WORKED_EXAMPLE.outputs.encoding);
  assert.equal(
    worked.result.separatorLabel,
    WORKED_EXAMPLE.outputs.separatorLabel,
  );
  assert.equal(worked.result.empty, WORKED_EXAMPLE.outputs.empty);
  assert.equal(worked.result.summaryText, WORKED_EXAMPLE.outputs.summaryText);
}

console.log('text-to-hexadecimal calculation.test.ts: ok');

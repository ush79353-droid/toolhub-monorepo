/**
 * Text → binary fixtures.
 * Run: npx tsx src/tools/calculators/text-to-binary/calculation.test.ts
 */

import assert from 'node:assert/strict';
import {
  convertByteToBinary,
  convertBytesToBinary,
  convertTextToBinary,
  formatBinaryOutput,
  resolveSeparator,
} from './calculation';
import { ASCII_BINARY_SAMPLES } from './content';
import { evaluateTextToBinary } from './validation';
import { createDefaultInput } from './types';
import {
  encodeTextToBytes,
  encodeUtf16BE,
  encodeUtf16LE,
} from '@/tools/calculators/text-to-hexadecimal/calculation';
import { WORKED_EXAMPLE } from './worked-example';

function binOf(
  text: string,
  enc: Parameters<typeof convertTextToBinary>[1] = 'utf-8',
) {
  const r = convertTextToBinary(text, enc, 'space', '');
  assert.equal(r.ok, true);
  if (!r.ok) throw new Error('fail');
  return r.result.binary;
}

assert.equal(convertByteToBinary(65), '01000001');
assert.equal(convertByteToBinary(97), '01100001');
assert.equal(binOf('A'), '01000001');
assert.equal(binOf('B'), '01000010');
assert.equal(binOf('C'), '01000011');
assert.equal(
  binOf('Hello'),
  '01001000 01100101 01101100 01101100 01101111',
);
assert.equal(binOf('é'), '11000011 10101001');
assert.equal(binOf('€'), '11100010 10000010 10101100');
assert.equal(binOf('😊'), '11110000 10011111 10011000 10001010');

// Preserve spaces / newlines
assert.equal(binOf('A B'), '01000001 00100000 01000010');
assert.equal(binOf('A\nB'), '01000001 00001010 01000010');

// Separators
{
  const none = convertTextToBinary('Hi', 'utf-8', 'none', '');
  assert.ok(none.ok);
  if (none.ok) assert.equal(none.result.binary, '0100100001101001');
  const comma = convertTextToBinary('A', 'utf-8', 'comma', '');
  assert.ok(comma.ok);
  if (comma.ok) assert.equal(comma.result.binary, '01000001');
  const hyphen = convertTextToBinary('AB', 'utf-8', 'hyphen', '');
  assert.ok(hyphen.ok);
  if (hyphen.ok) assert.equal(hyphen.result.binary, '01000001-01000010');
  const custom = convertTextToBinary('AB', 'utf-8', 'custom', '|');
  assert.ok(custom.ok);
  if (custom.ok) assert.equal(custom.result.binary, '01000001|01000010');
}

assert.equal(resolveSeparator('space', ''), ' ');
assert.equal(formatBinaryOutput(['01000001', '01000010'], ' '), '01000001 01000010');

// UTF-16 LE/BE "A" = 0x0041
{
  assert.deepEqual(convertBytesToBinary(encodeUtf16LE('A')), [
    '01000001',
    '00000000',
  ]);
  assert.deepEqual(convertBytesToBinary(encodeUtf16BE('A')), [
    '00000000',
    '01000001',
  ]);
  assert.equal(binOf('A', 'utf-16'), '01000001 00000000');
  assert.equal(binOf('A', 'utf-16le'), '01000001 00000000');
  assert.equal(binOf('A', 'utf-16be'), '00000000 01000001');
}

// Windows-1252
{
  const euro = encodeTextToBytes('€', 'windows-1252');
  assert.equal(euro.ok, true);
  if (euro.ok) {
    assert.deepEqual(convertBytesToBinary(euro.bytes), ['10000000']);
  }
  const bad = convertTextToBinary('😊', 'windows-1252', 'space', '');
  assert.equal(bad.ok, false);
}

// Empty
{
  const e = evaluateTextToBinary(createDefaultInput());
  assert.ok(e.result?.empty);
  assert.equal(e.result?.binary, '');
}

for (const row of ASCII_BINARY_SAMPLES) {
  assert.equal(binOf(row.ch), row.binary);
}

{
  const worked = convertTextToBinary(
    WORKED_EXAMPLE.inputs.text,
    WORKED_EXAMPLE.inputs.encoding,
    WORKED_EXAMPLE.inputs.separatorPreset,
    WORKED_EXAMPLE.inputs.customSeparator,
  );
  assert.equal(worked.ok, true);
  if (!worked.ok) throw new Error('worked example failed');
  assert.equal(worked.result.binary, WORKED_EXAMPLE.outputs.binary);
  assert.deepEqual(worked.result.bytes, [...WORKED_EXAMPLE.outputs.bytes]);
  assert.equal(worked.result.byteCount, WORKED_EXAMPLE.outputs.byteCount);
  assert.equal(worked.result.bitCount, WORKED_EXAMPLE.outputs.bitCount);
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

console.log('text-to-binary calculation.test.ts: ok');

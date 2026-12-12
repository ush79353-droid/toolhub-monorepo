import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  convertTextToWingdings,
  convertWingdingsToText,
  generateWingdingsResult,
  mappingReferenceRows,
  textCharToWingdings,
} from './calculation';
import { WINGDINGS_BYTE_TO_UNICODE } from './mappings';
import { evaluateWingdings } from './validation';
import { createEmptyInput } from './types';
import { WORKED_EXAMPLE } from './worked-example';

describe('Wingdings forward/reverse', () => {
  it('TEST 1 — HELLO uses verified mappings', () => {
    const { output, unsupportedCount } = convertTextToWingdings('HELLO');
    assert.equal(unsupportedCount, 0);
    assert.equal(output, '☟☜☹☹🏳');
    assert.deepEqual(
      [...output].map((c) => c.codePointAt(0)),
      [0x261f, 0x261c, 0x2639, 0x2639, 0x1f3f3]
    );
  });

  it('TEST 2/3 — mixed case round-trip', () => {
    const src = 'Hello';
    const fwd = convertTextToWingdings(src);
    assert.equal(fwd.unsupportedCount, 0);
    assert.equal(convertWingdingsToText(fwd.output).output, src);
  });

  it('TEST 4/5/6 — digits, spaces, punctuation when mapped', () => {
    const src = 'A 1!';
    const fwd = convertTextToWingdings(src);
    assert.ok(fwd.output.includes(' '));
    assert.equal(convertWingdingsToText(fwd.output).output, src);
  });

  it('TEST 7 — unsupported characters identified', () => {
    const r = textCharToWingdings('🙂');
    assert.equal(r.supported, false);
    assert.equal(r.output, '🙂');
  });

  it('TEST 8 — reverse restores supported text', () => {
    const fwd = convertTextToWingdings('Wingdings');
    assert.equal(convertWingdingsToText(fwd.output).output, 'Wingdings');
  });

  it('TEST 9 — empty input', () => {
    assert.equal(evaluateWingdings(createEmptyInput()).result, null);
  });

  it('TEST 10 — long text', () => {
    const src = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.repeat(3);
    const fwd = convertTextToWingdings(src);
    assert.equal(fwd.unsupportedCount, 0);
    assert.equal(convertWingdingsToText(fwd.output).output, src);
  });

  it('TEST 16 — reference table matches engine', () => {
    const rows = mappingReferenceRows();
    assert.equal(rows.length, WINGDINGS_BYTE_TO_UNICODE.size);
    for (const [b, u] of WINGDINGS_BYTE_TO_UNICODE) {
      const ch = String.fromCharCode(b);
      const mapped = textCharToWingdings(ch);
      assert.equal(mapped.supported, true);
      assert.equal(mapped.output.codePointAt(0), u);
    }
  });

  it('WORKED_EXAMPLE matches engine', () => {
    const worked = generateWingdingsResult(
      WORKED_EXAMPLE.inputs.text,
      WORKED_EXAMPLE.inputs.mode,
    );
    assert.equal(worked.output, WORKED_EXAMPLE.outputs.output);
    assert.equal(worked.unsupportedCount, WORKED_EXAMPLE.outputs.unsupportedCount);
  });
});

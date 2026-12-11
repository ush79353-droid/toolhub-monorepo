import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  binaryToDecimal,
  convertBinaryToText,
  decodeBinaryExample,
  normalizeBinaryInput,
} from './calculation';
import { createEmptyInput } from './types';
import { evaluateBinaryToText } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

describe('binary to text core', () => {
  it('TEST 1 — Hi', () => {
    const r = convertBinaryToText('01001000 01101001', 'utf-8');
    assert.ok(!('error' in r));
    assert.equal(r.text, 'Hi');
  });

  it('TEST 2 — Hello', () => {
    const r = convertBinaryToText(
      '01001000 01100101 01101100 01101100 01101111',
      'utf-8'
    );
    assert.ok(!('error' in r));
    assert.equal(r.text, 'Hello');
  });

  it('TEST 3 — Omega', () => {
    const r = convertBinaryToText(
      '01001111 01101101 01100101 01100111 01100001',
      'utf-8'
    );
    assert.ok(!('error' in r));
    assert.equal(r.text, 'Omega');
  });

  it('TEST 4 — continuous Hi', () => {
    const r = convertBinaryToText('0100100001101001', 'utf-8');
    assert.ok(!('error' in r));
    assert.equal(r.text, 'Hi');
  });

  it('TEST 5 — newline-separated Hi', () => {
    const r = convertBinaryToText('01001000\n01101001', 'utf-8');
    assert.ok(!('error' in r));
    assert.equal(r.text, 'Hi');
  });

  it('TEST 6 — invalid character', () => {
    const r = convertBinaryToText('01001002', 'utf-8');
    assert.ok('error' in r);
  });

  it('TEST 7 — incomplete byte', () => {
    const r = convertBinaryToText('0100100', 'utf-8');
    assert.ok('error' in r);
  });

  it('TEST 8 — empty → evaluate null', () => {
    const { result } = evaluateBinaryToText(createEmptyInput());
    assert.equal(result, null);
  });

  it('TEST 9 — UTF-8 é', () => {
    const r = convertBinaryToText('11000011 10101001', 'utf-8');
    assert.ok(!('error' in r));
    assert.equal(r.text, 'é');
  });

  it('TEST 10 — invalid UTF-8', () => {
    const r = convertBinaryToText('11000010 00100000', 'utf-8');
    assert.ok('error' in r);
  });

  it('binaryToDecimal 01001000 → 72', () => {
    assert.equal(binaryToDecimal('01001000'), 72);
  });

  it('ASCII rejects high byte', () => {
    const r = convertBinaryToText('11000011 10101001', 'ascii');
    assert.ok('error' in r);
  });

  it('Latin-1 maps high bytes', () => {
    // 0xE9 = 11101001 → é in Latin-1
    const r = convertBinaryToText('11101001', 'iso-8859-1');
    assert.ok(!('error' in r));
    assert.equal(r.text, 'é');
  });

  it('FAQ UANADA bytes', () => {
    assert.equal(
      decodeBinaryExample(
        '01010101 01000001 01001110 01000001 01000100 01000001'
      ),
      'UANADA'
    );
  });

  it('normalize continuous', () => {
    const n = normalizeBinaryInput('0100100001101001');
    assert.ok(!('error' in n));
    assert.deepEqual(n.bytes, ['01001000', '01101001']);
  });
});

{
  const example = convertBinaryToText(
    WORKED_EXAMPLE.inputs.binary,
    WORKED_EXAMPLE.inputs.encoding,
  );
  assert.ok(!('error' in example));
  assert.equal(example.text, WORKED_EXAMPLE.outputs.text);
  assert.deepEqual(example.decimals, [...WORKED_EXAMPLE.outputs.decimals]);
}


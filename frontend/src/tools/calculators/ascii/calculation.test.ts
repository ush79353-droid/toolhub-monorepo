import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  buildAsciiReferenceTable,
  convertTextToBinary,
  convertTextToHex,
  convertTextToOctal,
  decodeAsciiToText,
  encodeTextToAscii,
  toBinary8,
  toHex,
  toOctal,
} from './calculation';
import { createEmptyInput } from './types';
import { evaluateAscii } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

describe('ASCII encode', () => {
  it('TEST 1 — decimal ABC → 65 66 67', () => {
    const r = encodeTextToAscii({
      text: 'ABC',
      base: 'decimal',
      separator: 'space',
      hexCase: 'upper',
      hexPrefix: false,
      charset: 'ascii',
    });
    assert.ok(!('error' in r));
    assert.equal(r.output, '65 66 67');
  });

  it('TEST 2 — binary ABC', () => {
    assert.equal(convertTextToBinary('ABC'), '01000001 01000010 01000011');
  });

  it('TEST 3 — octal ABC', () => {
    assert.equal(convertTextToOctal('ABC'), '101 102 103');
  });

  it('TEST 4 — hex ABC', () => {
    assert.equal(convertTextToHex('ABC'), '41 42 43');
  });

  it('TEST 9 — space preservation HI THERE', () => {
    const r = encodeTextToAscii({
      text: 'HI THERE',
      base: 'decimal',
      separator: 'space',
      hexCase: 'upper',
      hexPrefix: false,
      charset: 'ascii',
    });
    assert.ok(!('error' in r));
    assert.equal(r.output, '72 73 32 84 72 69 82 69');
  });

  it('HELLO decimal / hex', () => {
    const d = encodeTextToAscii({
      text: 'HELLO',
      base: 'decimal',
      separator: 'space',
      hexCase: 'upper',
      hexPrefix: false,
      charset: 'ascii',
    });
    assert.ok(!('error' in d));
    assert.equal(d.output, '72 69 76 76 79');
    assert.equal(convertTextToHex('HELLO'), '48 45 4C 4C 4F');
  });

  it('rejects Unicode in ASCII mode', () => {
    const r = encodeTextToAscii({
      text: 'café',
      base: 'decimal',
      separator: 'space',
      hexCase: 'upper',
      hexPrefix: false,
      charset: 'ascii',
    });
    assert.ok('error' in r);
  });

  it('allows Latin-1 in extended mode', () => {
    const r = encodeTextToAscii({
      text: 'é',
      base: 'decimal',
      separator: 'space',
      hexCase: 'upper',
      hexPrefix: false,
      charset: 'extended',
    });
    assert.ok(!('error' in r));
    assert.equal(r.output, '233');
  });
});

describe('ASCII decode', () => {
  it('TEST 5 — decimal HELLO', () => {
    const r = decodeAsciiToText({
      raw: '72 69 76 76 79',
      base: 'decimal',
      charset: 'ascii',
    });
    assert.ok(!('error' in r));
    assert.equal(r.text, 'HELLO');
  });

  it('TEST 6 — hex HELLO', () => {
    const r = decodeAsciiToText({
      raw: '48 45 4C 4C 4F',
      base: 'hex',
      charset: 'ascii',
    });
    assert.ok(!('error' in r));
    assert.equal(r.text, 'HELLO');
  });

  it('TEST 7 — binary HELLO', () => {
    const r = decodeAsciiToText({
      raw: '01001000 01000101 01001100 01001100 01001111',
      base: 'binary',
      charset: 'ascii',
    });
    assert.ok(!('error' in r));
    assert.equal(r.text, 'HELLO');
  });

  it('TEST 8 — octal HELLO', () => {
    const r = decodeAsciiToText({
      raw: '110 105 114 114 117',
      base: 'octal',
      charset: 'ascii',
    });
    assert.ok(!('error' in r));
    assert.equal(r.text, 'HELLO');
  });

  it('WORLD decimal', () => {
    const r = decodeAsciiToText({
      raw: '87 79 82 76 68',
      base: 'decimal',
      charset: 'ascii',
    });
    assert.ok(!('error' in r));
    assert.equal(r.text, 'WORLD');
  });

  it('rejects value > 127 in ASCII mode', () => {
    const r = decodeAsciiToText({
      raw: '200',
      base: 'decimal',
      charset: 'ascii',
    });
    assert.ok('error' in r);
  });

  it('rejects invalid binary', () => {
    const r = decodeAsciiToText({
      raw: '01001002',
      base: 'binary',
      charset: 'ascii',
    });
    assert.ok('error' in r);
  });

  it('rejects negative decimal', () => {
    const r = decodeAsciiToText({
      raw: '-1',
      base: 'decimal',
      charset: 'ascii',
    });
    assert.ok('error' in r);
  });
});

describe('reference table 0–127', () => {
  it('TEST 10 — every code matches toString bases', () => {
    const table = buildAsciiReferenceTable();
    assert.equal(table.length, 128);
    for (let i = 0; i <= 127; i++) {
      const row = table[i]!;
      assert.equal(row.decimal, i);
      assert.equal(row.binary, toBinary8(i));
      assert.equal(row.octal, toOctal(i));
      assert.equal(row.hex, toHex(i, 'upper', false));
    }
    assert.equal(table[65]!.character, 'A');
    assert.equal(table[32]!.character, 'SPACE');
    assert.equal(table[0]!.character, 'NUL');
    assert.equal(table[127]!.character, 'DEL');
  });
});

describe('evaluateAscii', () => {
  it('empty input → null result', () => {
    const { result } = evaluateAscii(createEmptyInput());
    assert.equal(result, null);
  });

  it('encode HELLO decimal', () => {
    const { result, errors } = evaluateAscii({
      ...createEmptyInput(),
      text: 'HELLO',
    });
    assert.equal(Object.keys(errors).length, 0);
    assert.ok(result);
    assert.equal(result!.output, '72 69 76 76 79');
    assert.equal(result!.rows.length, 5);
  });
});

describe('WORKED_EXAMPLE', () => {
  it('locks encode ABC decimal', () => {
    const example = encodeTextToAscii(WORKED_EXAMPLE.inputs);
    assert.ok(!('error' in example));
    assert.equal(example.output, WORKED_EXAMPLE.outputs.output);
    assert.equal(example.rows.length, WORKED_EXAMPLE.outputs.rows.length);
    for (let i = 0; i < WORKED_EXAMPLE.outputs.rows.length; i++) {
      const actual = example.rows[i]!;
      const expected = WORKED_EXAMPLE.outputs.rows[i]!;
      assert.equal(actual.char, expected.char);
      assert.equal(actual.display, expected.display);
      assert.equal(actual.decimal, expected.decimal);
      assert.equal(actual.binary, expected.binary);
      assert.equal(actual.octal, expected.octal);
      assert.equal(actual.hex, expected.hex);
    }
  });
});

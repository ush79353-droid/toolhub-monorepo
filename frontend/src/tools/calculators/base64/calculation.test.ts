import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  decodeBase64,
  encodeBase64,
  validateBase64,
} from './calculation';
import { evaluateBase64 } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

describe('Base64 encode/decode', () => {
  it('hello → aGVsbG8=', () => {
    assert.equal(encodeBase64('hello'), 'aGVsbG8=');
  });

  it('aGVsbG8= → hello', () => {
    assert.equal(decodeBase64('aGVsbG8='), 'hello');
  });

  it('padding examples M / Ma / Man', () => {
    assert.equal(encodeBase64('M'), 'TQ==');
    assert.equal(encodeBase64('Ma'), 'TWE=');
    assert.equal(encodeBase64('Man'), 'TWFu');
    assert.equal(decodeBase64('TQ=='), 'M');
    assert.equal(decodeBase64('TWE='), 'Ma');
    assert.equal(decodeBase64('TWFu'), 'Man');
  });

  it('Hello World → SGVsbG8gV29ybGQ=', () => {
    assert.equal(encodeBase64('Hello World'), 'SGVsbG8gV29ybGQ=');
  });

  it('emoji 😀 round-trip', () => {
    assert.equal(encodeBase64('😀'), '8J+YgA==');
    assert.equal(decodeBase64('8J+YgA=='), '😀');
  });

  it('multiline and unicode round-trip', () => {
    const s = 'café\n日本語\nline2';
    assert.equal(decodeBase64(encodeBase64(s)), s);
  });

  it('rejects invalid Base64', () => {
    assert.equal(validateBase64('!!!').ok, false);
    assert.equal(validateBase64('abc').ok, false);
    assert.throws(() => decodeBase64('@@@@'));
  });

  it('allows whitespace in Base64 input', () => {
    assert.equal(decodeBase64('aGVs\nbG8='), 'hello');
  });
});

describe('evaluateBase64', () => {
  it('empty encode is idle', () => {
    const { result, errors } = evaluateBase64({ mode: 'encode', text: '' });
    assert.equal(result, null);
    assert.equal(Object.keys(errors).length, 0);
  });

  it('encode hello', () => {
    const { result, errors } = evaluateBase64({
      mode: 'encode',
      text: 'hello',
    });
    assert.equal(Object.keys(errors).length, 0);
    assert.equal(result?.output, 'aGVsbG8=');
  });
});

const worked = encodeBase64(WORKED_EXAMPLE.inputs.text);
assert.equal(worked, WORKED_EXAMPLE.outputs.output);

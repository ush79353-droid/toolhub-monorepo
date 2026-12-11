import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { describe, it } from 'node:test';
import {
  calculateDigestBits,
  calculateDigestBytes,
  classifyHashInput,
  detectStructuredHashFormat,
  identifyHashCandidates,
  normalizeHashInput,
  validateHexadecimalHash,
} from './calculation';
import { md5Hex } from './md5';
import { HASH_EXAMPLES } from './types';
import { WORKED_EXAMPLE } from './worked-example';

describe('normalize & validate', () => {
  it('TEST 8 — trim whitespace', () => {
    assert.equal(
      normalizeHashInput('  abcDEF  \n'),
      'abcDEF'
    );
  });

  it('TEST 5 — uppercase hex valid', () => {
    assert.equal(
      validateHexadecimalHash('5D41402ABC4B2A76B9719D911017C592'),
      true
    );
  });

  it('TEST 6 — invalid chars', () => {
    assert.equal(validateHexadecimalHash('12gh45xyz'), false);
  });

  it('TEST 7 — empty', () => {
    assert.equal(classifyHashInput(''), null);
    assert.equal(classifyHashInput('   '), null);
  });
});

describe('length identification', () => {
  it('TEST 1 — 32 hex → 128-bit candidates incl MD5', () => {
    const c = identifyHashCandidates(32);
    assert.equal(calculateDigestBits(32), 128);
    assert.equal(calculateDigestBytes(32), 16);
    assert.ok(c.some((x) => x.name === 'MD5'));
    assert.ok(c.length > 1);
  });

  it('TEST 2 — 40 hex → SHA-1 family', () => {
    const c = identifyHashCandidates(40);
    assert.ok(c.some((x) => x.name === 'SHA-1'));
    assert.ok(c.some((x) => x.name === 'RIPEMD-160'));
  });

  it('TEST 3 — 64 hex ambiguous', () => {
    const r = classifyHashInput(
      '2cf24dba5fb0a30e26e83b2ac5b9e29e1b161e5c1fa7425e73043362938b9824'
    );
    assert.ok(r);
    assert.equal(r.bitLength, 256);
    assert.ok(r.candidates.length > 1);
    assert.ok(r.candidates.some((x) => x.name === 'SHA-256'));
    assert.match(r.explanation, /cannot prove|Possible matches/i);
  });

  it('TEST 4 — 128 hex → SHA-512 candidates', () => {
    const c = identifyHashCandidates(128);
    assert.ok(c.some((x) => x.name === 'SHA-512'));
    assert.equal(calculateDigestBits(128), 512);
  });
});

describe('structured formats', () => {
  it('TEST 11 — bcrypt', () => {
    const s = detectStructuredHashFormat(
      '$2b$10$N9qo8uLOickgx2ZMRZoMyeIjZAgcfl7p92ldGxad68LJZdL17lhWy'
    );
    assert.ok(s);
    assert.equal(s.kind, 'bcrypt');
  });

  it('Argon2id', () => {
    const s = detectStructuredHashFormat(
      '$argon2id$v=19$m=65536,t=3,p=4$c29tZXNhbHQ$RdescudvJCsgt3ub+b+dWRWJTmaaJObG'
    );
    assert.ok(s);
    assert.equal(s.kind, 'argon2');
  });
});

describe('examples & generation', () => {
  it('TEST 9 — example digests have registry lengths or structured', () => {
    for (const ex of HASH_EXAMPLES) {
      const r = classifyHashInput(ex.hash);
      assert.ok(r, ex.label);
      if (ex.label === 'bcrypt' || ex.label === 'Argon2') {
        assert.ok(r.candidates.some((c) => c.matchClass === 'recognized-format'));
      } else {
        assert.equal(r.hexValid, true);
        assert.ok(r.candidates.length >= 1, ex.label);
      }
    }
  });

  it('TEST 12 — SHA-256 hello via node matches fixture', () => {
    const digest = createHash('sha256').update('hello').digest('hex');
    assert.equal(
      digest,
      '2cf24dba5fb0a30e26e83b2ac5b9e29e1b161e5c1fa7425e73043362938b9824'
    );
  });

  it('MD5 hello via pure impl', () => {
    assert.equal(md5Hex('hello'), '5d41402abc4b2a76b9719d911017c592');
  });
});

{
  const example = classifyHashInput(WORKED_EXAMPLE.inputs.hash);
  assert.ok(example);
  assert.equal(example.format, WORKED_EXAMPLE.outputs.format);
  assert.equal(example.hexValid, WORKED_EXAMPLE.outputs.hexValid);
  assert.equal(example.charCount, WORKED_EXAMPLE.outputs.charCount);
  assert.equal(example.byteLength, WORKED_EXAMPLE.outputs.byteLength);
  assert.equal(example.bitLength, WORKED_EXAMPLE.outputs.bitLength);
  assert.equal(example.statusLabel, WORKED_EXAMPLE.outputs.statusLabel);
  assert.deepEqual(
    example.candidates.map((c) => c.name),
    [...WORKED_EXAMPLE.outputs.candidateNames],
  );
}

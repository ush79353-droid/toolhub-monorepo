import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  calculatePasswordEntropy,
  convertPasswordEntropy,
  countUniqueCharacters,
  estimatePasswordStrength,
  formatCombinations,
  getCharacterPool,
} from './calculation';
import {
  DEFAULT_SYMBOLS,
  createBlankInput,
  createEmptyInput,
} from './types';
import { evaluatePasswordEntropy } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

describe('password entropy', () => {
  it('TEST 1 — standard pool 94 · length 12 ≈ 78.66', () => {
    assert.equal(countUniqueCharacters(DEFAULT_SYMBOLS), 32);
    const { size } = getCharacterPool({
      lowercase: true,
      uppercase: true,
      digits: true,
      symbols: true,
      customEnabled: false,
      customChars: '',
    });
    assert.equal(size, 94);
    const h = calculatePasswordEntropy(12, 94);
    assert.ok(Math.abs(h - 78.66) < 0.01);
  });

  it('TEST 2 — lowercase only 8', () => {
    const h = calculatePasswordEntropy(8, 26);
    assert.ok(Math.abs(h - 37.603517745) < 0.01);
  });

  it('TEST 3 — lower+upper length 10', () => {
    // 10 × log₂(52) ≈ 57.00 bits (not 56.44)
    const h = calculatePasswordEntropy(10, 52);
    assert.ok(Math.abs(h - 57.004397) < 0.02);
  });

  it('TEST 4 — letters+numbers length 12', () => {
    const h = calculatePasswordEntropy(12, 62);
    assert.ok(Math.abs(h - 71.45) < 0.02);
  });

  it('TEST 5 — symbols only pool 32', () => {
    const { size } = getCharacterPool({
      lowercase: false,
      uppercase: false,
      digits: false,
      symbols: true,
      customEnabled: false,
      customChars: '',
    });
    assert.equal(size, 32);
  });

  it('TEST 6 — custom no double-count', () => {
    const { size, customUnique } = getCharacterPool({
      lowercase: true,
      uppercase: false,
      digits: false,
      symbols: false,
      customEnabled: true,
      customChars: 'abcXYZ',
    });
    // a,b,c already in lowercase → only X,Y,Z new
    assert.equal(customUnique, 3);
    assert.equal(size, 29);
  });

  it('TEST 7 — empty pool rejected', () => {
    const { errors, result } = evaluatePasswordEntropy({
      ...createBlankInput(),
      length: '12',
    });
    assert.ok(errors.pool);
    assert.equal(result, null);
  });

  it('TEST 8 — zero length rejected', () => {
    const { errors, result } = evaluatePasswordEntropy({
      ...createEmptyInput(),
      length: '0',
    });
    assert.ok(errors.length);
    assert.equal(result, null);
  });

  it('TEST 9 — negative length rejected', () => {
    const { errors, result } = evaluatePasswordEntropy({
      ...createEmptyInput(),
      length: '-5',
    });
    assert.ok(errors.length);
    assert.equal(result, null);
  });

  it('TEST 10 — large length finite entropy', () => {
    const h = calculatePasswordEntropy(1000, 94);
    assert.ok(Number.isFinite(h));
    assert.ok(h > 6000);
  });

  it('TEST 11 — large combinations sci notation', () => {
    const s = formatCombinations(64, 94);
    assert.match(s, /× 10\^/);
  });

  it('default evaluates strong-ish', () => {
    const { result, errors } = evaluatePasswordEntropy(createEmptyInput());
    assert.deepEqual(errors, {});
    assert.ok(result);
    assert.equal(result.poolSize, 94);
    assert.equal(result.strengthLabel, 'Strong');
    assert.ok(!result.shareText.includes('!"#'));
  });

  it('strength thresholds', () => {
    assert.equal(estimatePasswordStrength(20).tier, 'very-weak');
    assert.equal(estimatePasswordStrength(30).tier, 'weak');
    assert.equal(estimatePasswordStrength(50).tier, 'moderate');
    assert.equal(estimatePasswordStrength(70).tier, 'strong');
    assert.equal(estimatePasswordStrength(90).tier, 'very-strong');
  });
});

const worked = convertPasswordEntropy(
  {
    lowercase: WORKED_EXAMPLE.inputs.lowercase,
    uppercase: WORKED_EXAMPLE.inputs.uppercase,
    digits: WORKED_EXAMPLE.inputs.digits,
    symbols: WORKED_EXAMPLE.inputs.symbols,
    customEnabled: WORKED_EXAMPLE.inputs.customEnabled,
    customChars: WORKED_EXAMPLE.inputs.customChars,
    length: String(WORKED_EXAMPLE.inputs.length),
  },
  WORKED_EXAMPLE.inputs.length,
);
assert.equal(worked.poolSize, WORKED_EXAMPLE.outputs.poolSize);
assert.ok(
  Math.abs(worked.entropyBits - WORKED_EXAMPLE.outputs.entropyBits) < 1e-6,
);
assert.equal(
  worked.combinationsDisplay,
  WORKED_EXAMPLE.outputs.combinationsDisplay,
);
assert.equal(worked.strengthTier, WORKED_EXAMPLE.outputs.strengthTier);
assert.equal(worked.strengthLabel, WORKED_EXAMPLE.outputs.strengthLabel);

console.log('password-entropy/calculation.test.ts: ok');

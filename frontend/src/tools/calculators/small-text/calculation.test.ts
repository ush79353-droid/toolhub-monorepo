import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  convertAllStyles,
  convertToSmallCaps,
  convertToSubscript,
  convertToSuperscript,
} from './calculation';
import {
  SMALL_CAPS_ALPHABET,
  SUBSCRIPT_DIGITS,
  SUBSCRIPT_LETTERS,
  SUPERSCRIPT_CAPITALS,
  SUPERSCRIPT_DIGITS,
  SUPERSCRIPT_SMALL,
} from './mappings';
import { evaluateSmallText } from './validation';
import { createEmptyInput } from './types';
import { WORKED_EXAMPLE } from './worked-example';


describe('small text generator', () => {
  it('TEST 1 — small capitals', () => {
    assert.equal(convertToSmallCaps('Hello World'), 'ʜᴇʟʟᴏ ᴡᴏʀʟᴅ');
  });

  it('TEST 2 — small capitals uppercase', () => {
    assert.equal(
      convertToSmallCaps('OMEGA CALCULATORS'),
      'ᴏᴍᴇɢᴀ ᴄᴀʟᴄᴜʟᴀᴛᴏʀꜱ'
    );
  });

  it('TEST 3 — superscript digits', () => {
    assert.equal(convertToSuperscript('123'), '¹²³');
  });

  it('TEST 3b — superscript Hello 123', () => {
    assert.equal(convertToSuperscript('Hello 123'), 'ᴴᵉˡˡᵒ ¹²³');
  });

  it('TEST 4 — subscript H2O / CO2', () => {
    assert.equal(convertToSubscript('H2O'), 'H₂O');
    assert.equal(convertToSubscript('CO2'), 'CO₂');
  });

  it('TEST 5 — multiline preserved', () => {
    const input = 'Hello World\nOmega Calculators';
    const all = convertAllStyles(input);
    assert.equal(all.smallCaps.split('\n').length, 2);
    assert.equal(all.superscript.split('\n').length, 2);
    assert.equal(all.subscript.split('\n').length, 2);
    assert.ok(all.smallCaps.includes('\n'));
    assert.equal(
      all.smallCaps,
      'ʜᴇʟʟᴏ ᴡᴏʀʟᴅ\nᴏᴍᴇɢᴀ ᴄᴀʟᴄᴜʟᴀᴛᴏʀꜱ'
    );
  });

  it('TEST 6 — special characters preserved', () => {
    const out = convertAllStyles('Hello! 123 😊 @Omega');
    assert.ok(out.smallCaps.includes('!'));
    assert.ok(out.smallCaps.includes('😊'));
    assert.ok(out.smallCaps.includes('@'));
    assert.ok(out.superscript.includes('😊'));
    assert.ok(out.superscript.includes('¹²³'));
    assert.ok(out.subscript.includes('😊'));
    assert.ok(out.subscript.includes('₁₂₃'));
  });

  it('TEST 10 — empty', () => {
    const { result, errors } = evaluateSmallText(createEmptyInput());
    assert.equal(result, null);
    assert.equal(errors.form, undefined);
  });

  it('TEST 11 — mapping tables match engines', () => {
    for (const row of SMALL_CAPS_ALPHABET) {
      assert.equal(convertToSmallCaps(row.regular), row.smallCaps);
    }
    for (const row of SUPERSCRIPT_DIGITS) {
      assert.equal(convertToSuperscript(row.regular), row.mapped);
    }
    for (const row of SUPERSCRIPT_CAPITALS) {
      assert.equal(convertToSuperscript(row.regular), row.mapped);
    }
    for (const row of SUPERSCRIPT_SMALL) {
      assert.equal(convertToSuperscript(row.regular), row.mapped);
    }
    for (const row of SUBSCRIPT_DIGITS) {
      assert.equal(convertToSubscript(row.regular), row.mapped);
    }
    for (const row of SUBSCRIPT_LETTERS) {
      assert.equal(convertToSubscript(row.regular), row.mapped);
    }
  });

  it('unsupported latin left alone in super/sub', () => {
    // q has no common superscript; C has no capital superscript
    assert.equal(convertToSuperscript('q'), 'q');
    assert.equal(convertToSuperscript('C'), 'C');
    assert.equal(convertToSubscript('b'), 'b');
  });

  it('worked example', () => {
    const r = convertAllStyles(WORKED_EXAMPLE.inputs.text);
    assert.equal(r.smallCaps, WORKED_EXAMPLE.outputs.smallCaps);
    assert.equal(r.superscript, WORKED_EXAMPLE.outputs.superscript);
    assert.equal(r.subscript, WORKED_EXAMPLE.outputs.subscript);
  });
});

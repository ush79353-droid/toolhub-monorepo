import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  convertToSmallCaps,
  generateSmallCapsResult,
  getSmallCapsCharacter,
} from './calculation';
import { evaluateSmallCaps } from './validation';
import { SMALL_CAPS_ALPHABET, createEmptyInput } from './types';
import { WORKED_EXAMPLE } from './worked-example';

describe('small caps generator', () => {
  it('TEST 1 — lowercase', () => {
    assert.equal(convertToSmallCaps('hello world'), 'ʜᴇʟʟᴏ ᴡᴏʀʟᴅ');
  });

  it('TEST 2 — uppercase', () => {
    assert.equal(
      convertToSmallCaps('OMEGA CALCULATORS'),
      'ᴏᴍᴇɢᴀ ᴄᴀʟᴄᴜʟᴀᴛᴏʀꜱ'
    );
  });

  it('TEST 3 — mixed case', () => {
    assert.equal(convertToSmallCaps('Hello World'), 'ʜᴇʟʟᴏ ᴡᴏʀʟᴅ');
  });

  it('TEST 4 — multiple words', () => {
    assert.equal(
      convertToSmallCaps('Create your own stylish text'),
      'ᴄʀᴇᴀᴛᴇ ʏᴏᴜʀ ᴏᴡɴ ꜱᴛʏʟɪꜱʜ ᴛᴇxᴛ'
    );
  });

  it('TEST 5 — punctuation', () => {
    assert.equal(
      convertToSmallCaps('Hello! How are you? Great.'),
      'ʜᴇʟʟᴏ! ʜᴏᴡ ᴀʀᴇ ʏᴏᴜ? ɢʀᴇᴀᴛ.'
    );
  });

  it('TEST 6 — numbers', () => {
    assert.equal(
      convertToSmallCaps('Omega 123 Calculator 456'),
      'ᴏᴍᴇɢᴀ 123 ᴄᴀʟᴄᴜʟᴀᴛᴏʀ 456'
    );
  });

  it('TEST 7 — multiline', () => {
    assert.equal(
      convertToSmallCaps('First line.\n\nSecond line.'),
      'ꜰɪʀꜱᴛ ʟɪɴᴇ.\n\nꜱᴇᴄᴏɴᴅ ʟɪɴᴇ.'
    );
  });

  it('TEST 8 — emoji and unsupported', () => {
    assert.equal(
      convertToSmallCaps('Hi 😀 café Ω'),
      'ʜɪ 😀 ᴄᴀꜰé Ω'
    );
  });

  it('TEST 12 — empty', () => {
    const { result, errors } = evaluateSmallCaps(createEmptyInput());
    assert.equal(result, null);
    assert.equal(errors.form, undefined);
    assert.equal(convertToSmallCaps(''), '');
  });

  it('TEST 13 — full alphabet mapping', () => {
    for (const row of SMALL_CAPS_ALPHABET) {
      assert.equal(
        getSmallCapsCharacter(row.regular),
        row.smallCaps,
        row.regular
      );
      assert.equal(
        getSmallCapsCharacter(row.regular.toUpperCase()),
        row.smallCaps,
        row.regular.toUpperCase()
      );
    }
    assert.equal(
      convertToSmallCaps('abcdefghijklmnopqrstuvwxyz'),
      SMALL_CAPS_ALPHABET.map((r) => r.smallCaps).join('')
    );
  });

  it('sentence sample', () => {
    assert.equal(
      convertToSmallCaps('Create beautiful text for social media.'),
      'ᴄʀᴇᴀᴛᴇ ʙᴇᴀᴜᴛɪꜰᴜʟ ᴛᴇxᴛ ꜰᴏʀ ꜱᴏᴄɪᴀʟ ᴍᴇᴅɪᴀ.'
    );
  });

  it('FAQ — Hello world', () => {
    assert.equal(convertToSmallCaps('Hello world'), 'ʜᴇʟʟᴏ ᴡᴏʀʟᴅ');
  });

  it('worked example', () => {
    const r = generateSmallCapsResult(WORKED_EXAMPLE.inputs.text);
    assert.equal(r.output, WORKED_EXAMPLE.outputs.output);
    assert.equal(
      convertToSmallCaps(WORKED_EXAMPLE.inputs.text),
      WORKED_EXAMPLE.outputs.output,
    );
  });
});

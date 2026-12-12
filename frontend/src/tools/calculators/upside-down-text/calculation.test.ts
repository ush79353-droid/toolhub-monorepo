import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  calculateUpsideDownText,
  convertUpsideDownText,
  countCharacters,
  countWords,
  mapUpsideDownCharacter,
  reverseGraphemes,
  segmentGraphemes,
  transformMultilineText,
} from './calculation';
import { createEmptyInput, EXAMPLE_TEXT } from './types';
import { UPSIDE_DOWN_MAP } from './unicode-mappings';
import { evaluateUpsideDownText } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

describe('upside-down-text', () => {
  it('maps lowercase letters from the table', () => {
    assert.equal(mapUpsideDownCharacter('a').out, 'ɐ');
    assert.equal(mapUpsideDownCharacter('e').out, 'ǝ');
    assert.equal(mapUpsideDownCharacter('h').out, 'ɥ');
    assert.equal(mapUpsideDownCharacter('o').out, 'o');
  });

  it('maps uppercase, numbers, punctuation', () => {
    assert.equal(mapUpsideDownCharacter('H').out, 'H');
    assert.equal(mapUpsideDownCharacter('W').out, 'M');
    assert.equal(mapUpsideDownCharacter('!').out, '¡');
    assert.equal(mapUpsideDownCharacter('?').out, '¿');
    assert.equal(mapUpsideDownCharacter('6').out, '9');
    assert.equal(mapUpsideDownCharacter('9').out, '6');
  });

  it('normal mode preserves order after mapping', () => {
    const { text } = convertUpsideDownText('hello', 'normal');
    assert.equal(text, 'ɥǝllo');
  });

  it('reversed mode maps then reverses graphemes', () => {
    const { text } = convertUpsideDownText('hello', 'reversed');
    assert.equal(text, 'ollǝɥ');
  });

  it('Hello World! reversed matches classic flip', () => {
    const { text } = convertUpsideDownText('Hello World!', 'reversed');
    assert.equal(text, '¡plɹoM ollǝH');
  });

  it('preserves spaces, tabs, newlines line-independently', () => {
    assert.equal(convertUpsideDownText('a b', 'normal').text, 'ɐ q');
    const multi = transformMultilineText('ab\ncd', 'reversed');
    // ab → ɐq → reverse qɐ; cd → ɔp → reverse pɔ
    assert.equal(multi, 'qɐ\npɔ');
    assert.ok(convertUpsideDownText('a\tb', 'normal').text.includes('\t'));
  });

  it('preserves emoji and unsupported graphemes', () => {
    const { text, unsupported } = convertUpsideDownText('Hi 😀', 'normal');
    assert.ok(text.includes('😀'));
    assert.ok(unsupported >= 1);
    assert.equal(mapUpsideDownCharacter('你').mapped, false);
  });

  it('reverseGraphemes and segmentGraphemes are grapheme-safe', () => {
    assert.equal(reverseGraphemes('ab'), 'ba');
    assert.ok(segmentGraphemes('👨‍👩‍👧').length >= 1);
    assert.equal(countCharacters('hello'), 5);
    assert.equal(countWords('Hello World!'), 2);
  });

  it('mapping table covers a–z', () => {
    for (const ch of 'abcdefghijklmnopqrstuvwxyz') {
      assert.ok(UPSIDE_DOWN_MAP[ch], `missing ${ch}`);
    }
  });

  it('evaluate example and reject oversized', () => {
    const ok = evaluateUpsideDownText({
      ...createEmptyInput(),
      text: EXAMPLE_TEXT,
      mode: 'reversed',
    });
    assert.deepEqual(ok.errors, {});
    assert.ok(ok.result);
    assert.ok(ok.result!.transformedText.length > 0);
    assert.equal(ok.result!.mode, 'reversed');

    const empty = evaluateUpsideDownText(createEmptyInput());
    assert.equal(empty.result!.transformedText, '');

    const bad = evaluateUpsideDownText({
      ...createEmptyInput(),
      text: 'x'.repeat(8001),
    });
    assert.ok(bad.errors.text);
    assert.ok(bad.result?.truncatedRejected);
  });
});

describe('WORKED_EXAMPLE', () => {
  it('matches verified literals', () => {
    const worked = calculateUpsideDownText({
      text: WORKED_EXAMPLE.inputs.text,
      mode: WORKED_EXAMPLE.inputs.mode,
    });
    assert.equal(worked.transformedText, WORKED_EXAMPLE.outputs.transformedText);
    assert.equal(worked.wordCount, WORKED_EXAMPLE.outputs.wordCount);
    assert.equal(
      worked.unsupportedCharacterCount,
      WORKED_EXAMPLE.outputs.unsupportedCharacterCount,
    );
  });
});

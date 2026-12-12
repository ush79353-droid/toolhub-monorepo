import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  applyCombiningUnderline,
  calculateUnderlineText,
  countCharacters,
  countWords,
  generateContinuousUnderline,
  generateDottedUnderline,
  generateDoubleUnderline,
  generateSeparatedUnderline,
  generateUnderlineVariants,
  generateWavyUnderline,
  removeGeneratorUnderlines,
  segmentGraphemes,
  stripGeneratorUnderlineMarks,
} from './calculation';
import { createEmptyInput, EXAMPLE_TEXT, UNDERLINE_MARKS } from './types';
import { evaluateUnderlineText } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

const LOW = UNDERLINE_MARKS.lowLine;
const DBL = UNDERLINE_MARKS.doubleLowLine;
const WAVY = UNDERLINE_MARKS.tildeBelow;
const DOT = UNDERLINE_MARKS.dotBelow;

describe('underline-text', () => {
  it('generates five styles for hello', () => {
    const text = 'hello';
    assert.equal(
      generateContinuousUnderline(text),
      `h${LOW}e${LOW}l${LOW}l${LOW}o${LOW}`
    );
    assert.equal(
      generateSeparatedUnderline(text),
      `h${LOW}e${LOW}l${LOW}l${LOW}o${LOW}`
    );
    assert.equal(
      generateDoubleUnderline(text),
      `h${DBL}e${DBL}l${DBL}l${DBL}o${DBL}`
    );
    assert.equal(
      generateWavyUnderline(text),
      `h${WAVY}e${WAVY}l${WAVY}l${WAVY}o${WAVY}`
    );
    assert.equal(
      generateDottedUnderline(text),
      `h${DOT}e${DOT}l${DOT}l${DOT}o${DOT}`
    );
  });

  it('continuous underlines spaces; separated does not', () => {
    const text = 'hi ok';
    const cont = generateContinuousUnderline(text);
    const sep = generateSeparatedUnderline(text);
    assert.ok(cont.includes(` ${LOW}`));
    assert.ok(!sep.includes(` ${LOW}`));
    assert.notEqual(cont, sep);
  });

  it('preserves newlines and tabs without marks', () => {
    const text = 'a\nb\tc';
    const out = generateContinuousUnderline(text);
    assert.ok(out.includes('\n'));
    assert.ok(out.includes('\t'));
    assert.ok(!out.includes(`\n${LOW}`));
    assert.ok(!out.includes(`\t${LOW}`));
  });

  it('handles empty, numbers, punctuation, emoji', () => {
    assert.equal(generateContinuousUnderline(''), '');
    assert.equal(generateDottedUnderline('12'), `1${DOT}2${DOT}`);
    assert.equal(generateWavyUnderline('!'), `!${WAVY}`);
    const withEmoji = generateSeparatedUnderline('Hi 😀');
    assert.ok(withEmoji.includes('😀'));
    assert.ok(withEmoji.includes(LOW));
  });

  it('does not duplicate marks on regenerate', () => {
    const once = generateContinuousUnderline('ab');
    const twice = generateContinuousUnderline(once);
    assert.equal(once, twice);
    assert.equal(stripGeneratorUnderlineMarks(`a${LOW}${LOW}`), 'a');
  });

  it('counts characters and words; grapheme segments', () => {
    assert.equal(countCharacters('hello'), 5);
    assert.equal(countWords('hello world'), 2);
    assert.equal(countWords('  '), 0);
    assert.ok(segmentGraphemes('👨‍👩‍👧').length >= 1);
    assert.equal(segmentGraphemes('café').length, 4);
  });

  it('removeGeneratorUnderlines strips only our marks', () => {
    const underlined = generateDoubleUnderline('xy');
    assert.equal(removeGeneratorUnderlines(underlined), 'xy');
    // Keep acute accent (not our mark)
    assert.equal(removeGeneratorUnderlines('é'), 'é');
  });

  it('generateUnderlineVariants returns five labeled rows', () => {
    const rows = generateUnderlineVariants('hi', false);
    assert.equal(rows.length, 5);
    assert.deepEqual(
      rows.map((r) => r.id),
      ['continuous', 'separated', 'double', 'wavy', 'dotted']
    );
  });

  it('evaluate example and reject oversized input', () => {
    const ok = evaluateUnderlineText({
      ...createEmptyInput(),
      text: EXAMPLE_TEXT,
    });
    assert.deepEqual(ok.errors, {});
    assert.ok(ok.result);
    assert.equal(ok.result!.variants.length, 5);
    assert.equal(ok.result!.wordCount, 3);

    const bad = evaluateUnderlineText({
      ...createEmptyInput(),
      text: 'x'.repeat(8001),
    });
    assert.ok(bad.errors.text);
    assert.ok(bad.result?.truncatedRejected);
  });

  it('applyCombiningUnderline respects space flag', () => {
    assert.equal(applyCombiningUnderline('a b', LOW, true), `a${LOW} ${LOW}b${LOW}`);
    assert.equal(applyCombiningUnderline('a b', LOW, false), `a${LOW} b${LOW}`);
  });

  it('WORKED_EXAMPLE matches engine', () => {
    const r = calculateUnderlineText(WORKED_EXAMPLE.inputs);
    assert.equal(r.characterCount, WORKED_EXAMPLE.outputs.characterCount);
    assert.equal(r.wordCount, WORKED_EXAMPLE.outputs.wordCount);
    const cont = r.variants.find((v) => v.id === 'continuous');
    const sep = r.variants.find((v) => v.id === 'separated');
    assert.equal(cont!.output, WORKED_EXAMPLE.outputs.continuous);
    assert.equal(sep!.output, WORKED_EXAMPLE.outputs.separated);
  });
});

import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  convertT9ToText,
  decodeMultiTapGroup,
  decodeMultiTapSequence,
  generateT9Result,
  rankSuggestions,
  textToT9,
  wordToT9Sequence,
} from './calculation';
import { lookupT9Sequence } from './dictionary';
import { multiTapLetter } from './mappings';
import { evaluateT9ToText } from './validation';
import { createEmptyInput } from './types';
import { WORKED_EXAMPLE } from './worked-example';

describe('textToT9', () => {
  it('HELLO → 43556', () => {
    assert.equal(textToT9('HELLO'), '43556');
  });

  it('WORLD → 96753', () => {
    assert.equal(textToT9('WORLD'), '96753');
  });

  it('GOOD MORNING → 4663 6676464', () => {
    assert.equal(textToT9('GOOD MORNING'), '4663 6676464');
  });

  it('is case-insensitive', () => {
    assert.equal(textToT9('hello'), '43556');
    assert.equal(textToT9('HeLLo'), '43556');
  });

  it('preserves newlines', () => {
    assert.equal(textToT9('HI\nBYE'), '44\n293');
  });
});

describe('T9 predictive dictionary', () => {
  it('4663 includes GOOD, HOME, GONE, HOOD', () => {
    const hits = rankSuggestions(lookupT9Sequence('4663'));
    for (const w of ['GOOD', 'HOME', 'GONE', 'HOOD']) {
      assert.ok(hits.includes(w), `missing ${w} in ${hits.join(',')}`);
    }
    assert.equal(hits[0], 'GOOD');
  });

  it('43556 → HELLO', () => {
    const { output, tokens } = convertT9ToText('43556');
    assert.equal(output, 'HELLO');
    assert.equal(tokens[0]?.kind, 'predictive');
  });

  it('allows selecting an alternative textonym', () => {
    const { output } = convertT9ToText('4663', { '0': 'HOME' });
    assert.equal(output, 'HOME');
  });

  it('multi-word predictive phrase', () => {
    const { output } = convertT9ToText('4663 6676464');
    assert.equal(output, 'GOOD MORNING');
  });

  it('unknown sequence preserved', () => {
    const { output, tokens } = convertT9ToText('999999999');
    assert.equal(output, '999999999');
    assert.equal(tokens[0]?.unmatched, true);
  });
});

describe('multi-tap', () => {
  it('2 / 22 / 222 → A / B / C', () => {
    assert.equal(multiTapLetter('2', 1), 'A');
    assert.equal(multiTapLetter('2', 2), 'B');
    assert.equal(multiTapLetter('2', 3), 'C');
    assert.equal(decodeMultiTapGroup('2'), 'A');
    assert.equal(decodeMultiTapGroup('22'), 'B');
    assert.equal(decodeMultiTapGroup('222'), 'C');
  });

  it('comma disambiguation HELLO', () => {
    assert.equal(
      decodeMultiTapSequence('44,33,555,555,666'),
      'HELLO'
    );
    const { output, tokens } = convertT9ToText('44,33,555,555,666');
    assert.equal(output, 'HELLO');
    assert.equal(tokens[0]?.kind, 'multitap');
  });
});

describe('evaluate / empty / invalid', () => {
  it('empty input yields null result', () => {
    const { result } = evaluateT9ToText(createEmptyInput());
    assert.equal(result, null);
  });

  it('text→T9 mode', () => {
    const { result } = evaluateT9ToText({
      ...createEmptyInput(),
      mode: 'text-to-t9',
      textInput: 'WORLD',
    });
    assert.equal(result?.output, '96753');
  });

  it('does not crash on mixed junk in T9 mode', () => {
    const r = generateT9Result('t9-to-text', '46@63!', '', {});
    assert.ok(r.output.includes('46@63!') || r.unmatchedCount >= 0);
  });

  it('wordToT9Sequence matches textToT9 for letters', () => {
    assert.equal(wordToT9Sequence('MORNING'), '6676464');
  });
});

const example = convertT9ToText(WORKED_EXAMPLE.inputs.t9Input);
assert.equal(example.output, WORKED_EXAMPLE.outputs.output);
assert.equal(example.tokens[0]?.kind, WORKED_EXAMPLE.outputs.tokenKind);
assert.equal(example.tokens[0]?.value, WORKED_EXAMPLE.outputs.tokenValue);

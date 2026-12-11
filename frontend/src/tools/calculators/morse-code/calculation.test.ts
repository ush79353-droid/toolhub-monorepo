import assert from 'node:assert/strict';
import {
  buildMorseResult,
  expandMorseToToneEvents,
  getMorseCharacterCount,
  getMorseWordCount,
  translateMorseToText,
  translateTextToMorse,
  validateEnglishInput,
  validateMorseInput,
} from './calculation';
import { MORSE_PUNCTUATION_MAP } from './mappings';
import { createBlankInput, createDefaultInput } from './types';
import { evaluateMorseTranslator } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

// TEST 1 — SOS
assert.equal(translateTextToMorse('SOS'), '... --- ...');

// TEST 2 — HELLO
assert.equal(translateTextToMorse('HELLO'), '.... . .-.. .-.. ---');

// TEST 3 — HELLO WORLD
assert.equal(
  translateTextToMorse('HELLO WORLD'),
  '.... . .-.. .-.. --- / .-- --- .-. .-.. -..',
);

// lowercase normalize
assert.equal(translateTextToMorse('hello world'), translateTextToMorse('HELLO WORLD'));

// TEST 4 — Morse → English
assert.equal(translateMorseToText('... --- ...'), 'SOS');
assert.equal(
  translateMorseToText('.... . .-.. .-.. --- / .-- --- .-. .-.. -..'),
  'HELLO WORLD',
);

// TEST 5 — numbers
assert.equal(translateTextToMorse('123'), '.---- ..--- ...--');

// TEST 6 — round trip
{
  const morse = translateTextToMorse('HELLO WORLD');
  assert.ok(morse);
  assert.equal(translateMorseToText(morse!), 'HELLO WORLD');
}

// TEST 7 — punctuation round trip
for (const [ch, code] of Object.entries(MORSE_PUNCTUATION_MAP)) {
  assert.equal(translateTextToMorse(ch), code, `punct ${ch}`);
  assert.equal(translateMorseToText(code), ch, `reverse ${code}`);
}

// I LOVE YOU fixture from brief
assert.equal(
  translateMorseToText('.. / .-.. --- ...- . / -.-- --- ..-'),
  'I LOVE YOU',
);

// TEST 8 — invalid Morse
{
  const bad = validateMorseInput('.... . .-.. .-.. --- / ......');
  assert.equal(bad.ok, false);
  assert.match(bad.error ?? '', /Unknown Morse|Invalid Morse/);
  assert.equal(translateMorseToText('......'), null);
}

// unsupported English
{
  const bad = validateEnglishInput('HELLO ✓');
  assert.equal(bad.ok, false);
  assert.match(bad.error ?? '', /Unsupported/);
  assert.equal(translateTextToMorse('HELLO ✓'), null);
}

// TEST 9 — empty
assert.equal(translateTextToMorse(''), null);
assert.equal(translateTextToMorse('   '), null);
assert.equal(validateEnglishInput('').ok, false);
{
  const evaled = evaluateMorseTranslator(createBlankInput());
  assert.equal(evaled.result, null);
  assert.equal(evaled.incomplete, true);
}

// counts
assert.equal(getMorseCharacterCount('... --- ...'), 3);
assert.equal(getMorseWordCount('.... . .-.. .-.. --- / .-- --- .-. .-.. -..'), 2);

// tone events: SOS should have tones and letter gaps
{
  const events = expandMorseToToneEvents('... --- ...');
  assert.ok(events.length > 0);
  const tones = events.filter((e) => e.kind === 'tone');
  // S=3 dots, O=3 dashes, S=3 dots
  assert.equal(tones.length, 9);
}

// evaluate default HELLO WORLD
{
  const evaled = evaluateMorseTranslator(createDefaultInput());
  assert.equal(evaled.incomplete, false);
  assert.equal(
    evaled.result?.output,
    '.... . .-.. .-.. --- / .-- --- .-. .-.. -..',
  );
}

// mode switch clears via apply path tested in evaluate blank morse mode
{
  const evaled = evaluateMorseTranslator({
    mode: 'morse-to-english',
    text: '... --- ...',
    playbackSpeed: 'normal',
  });
  assert.equal(evaled.result?.output, 'SOS');
  assert.equal(evaled.result?.morseForAudio, '... --- ...');
}

{
  const example = buildMorseResult({
    mode: WORKED_EXAMPLE.inputs.mode,
    text: WORKED_EXAMPLE.inputs.text,
  });
  assert.ok(example);
  assert.equal(example.mode, WORKED_EXAMPLE.outputs.mode);
  assert.equal(example.input, WORKED_EXAMPLE.outputs.input);
  assert.equal(example.output, WORKED_EXAMPLE.outputs.output);
  assert.equal(example.morseForAudio, WORKED_EXAMPLE.outputs.morseForAudio);
  assert.equal(example.characterCount, WORKED_EXAMPLE.outputs.characterCount);
  assert.equal(example.wordCount, WORKED_EXAMPLE.outputs.wordCount);
  assert.equal(example.summaryText, WORKED_EXAMPLE.outputs.summaryText);
  assert.equal(example.explanation, WORKED_EXAMPLE.outputs.explanation);
}

console.log('morse-code calculation.test.ts: ok');

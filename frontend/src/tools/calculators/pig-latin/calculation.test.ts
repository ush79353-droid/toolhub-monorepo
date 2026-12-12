import assert from 'node:assert/strict';
import {
  calculatePigLatin,
  findConsonantCluster,
  restoreCapitalization,
  translateTextToPigLatin,
  translateWordToPigLatin,
} from './calculation';
import { EXAMPLE_SENTENCE } from './types';
import { evaluatePigLatin } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

console.log('pig-latin calculation.test.ts: ok');

const opts = {
  vowelSuffix: 'way' as const,
  preserveCapitalization: true,
  preservePunctuation: true,
  splitHyphens: true,
};

// Basic words
assert.equal(translateWordToPigLatin('hello', 'way', false), 'ellohay');
assert.equal(translateWordToPigLatin('pig', 'way', false), 'igpay');
assert.equal(translateWordToPigLatin('latin', 'way', false), 'atinlay');
assert.equal(translateWordToPigLatin('banana', 'way', false), 'ananabay');
assert.equal(translateWordToPigLatin('computer', 'way', false), 'omputercay');

// Clusters
assert.equal(translateWordToPigLatin('string', 'way', false), 'ingstray');
assert.equal(translateWordToPigLatin('glove', 'way', false), 'oveglay');
assert.equal(translateWordToPigLatin('chair', 'way', false), 'airchay');
assert.equal(translateWordToPigLatin('school', 'way', false), 'oolschay');

// Vowels
assert.equal(translateWordToPigLatin('apple', 'way', false), 'appleway');
assert.equal(translateWordToPigLatin('orange', 'way', false), 'orangeway');
assert.equal(translateWordToPigLatin('elephant', 'way', false), 'elephantway');
assert.equal(translateWordToPigLatin('apple', 'yay', false), 'appleyay');
assert.equal(translateWordToPigLatin('apple', 'ay', false), 'appleay');

// Capitalization
assert.equal(translateWordToPigLatin('Hello', 'way', true), 'Ellohay');
assert.equal(translateWordToPigLatin('HELLO', 'way', true), 'ELLOHAY');
assert.equal(translateWordToPigLatin('hello', 'way', true), 'ellohay');

// Y handling
assert.ok(findConsonantCluster('yellow') >= 1);
assert.equal(translateWordToPigLatin('yellow', 'way', false), 'ellowyay');
assert.equal(translateWordToPigLatin('myth', 'way', false), 'ythmay');
assert.equal(translateWordToPigLatin('sky', 'way', false), 'yskay');

// Sentence + punctuation
assert.equal(
  translateTextToPigLatin('Hello!', opts),
  'Ellohay!'
);
assert.equal(
  translateTextToPigLatin('Hello, world!', opts),
  'Ellohay, orldway!'
);
assert.equal(
  translateTextToPigLatin('Good morning.', opts),
  'Oodgay orningmay.'
);

// Example sentence from brief
assert.equal(
  translateTextToPigLatin(EXAMPLE_SENTENCE, opts),
  'Ellohay orldway, elcomeway otay Igpay Atinlay!'
);

// Whitespace / multiline
assert.equal(
  translateTextToPigLatin('hello\nworld', opts),
  'ellohay\norldway'
);
assert.equal(
  translateTextToPigLatin('hello  world', opts),
  'ellohay  orldway'
);

// Empty
assert.equal(translateTextToPigLatin('', opts), '');
assert.equal(translateTextToPigLatin('   ', opts), '   ');

// Numbers / emoji preserved
assert.equal(translateTextToPigLatin('123', opts), '123');
assert.equal(translateTextToPigLatin('hi 😀', opts), 'ihay 😀');

// URL / email protected
assert.equal(
  translateTextToPigLatin('see https://example.com now', opts),
  'eesay https://example.com ownay'
);
assert.equal(
  translateTextToPigLatin('mail me@x.com please', opts),
  'ailmay me@x.com easeplay'
);

// Hyphen
assert.equal(
  translateTextToPigLatin('well-known', opts),
  'ellway-ownknay'
);

// Apostrophe-ish
assert.equal(translateWordToPigLatin("don't", 'way', false), "on'tday");

// Capitalization helper
assert.equal(restoreCapitalization('Hello', 'ellohay', true), 'Ellohay');
assert.equal(restoreCapitalization('HELLO', 'ellohay', true), 'ELLOHAY');

// Evaluate path
{
  const { result, errors } = evaluatePigLatin({
    text: 'pig',
    vowelSuffix: 'way',
    preserveCapitalization: false,
    preservePunctuation: true,
    splitHyphens: true,
    liveTranslation: true,
  });
  assert.equal(Object.keys(errors).length, 0);
  assert.equal(result?.translatedText, 'igpay');
  assert.equal(result?.stats.wordCount, 1);
}

// Deterministic repeat
{
  const a = translateTextToPigLatin('Banana', opts);
  const b = translateTextToPigLatin('Banana', opts);
  assert.equal(a, b);
  assert.equal(a, 'Ananabay');
}

{
  const example = calculatePigLatin(WORKED_EXAMPLE.inputs);
  assert.equal(example.translatedText, WORKED_EXAMPLE.outputs.translatedText);
  assert.equal(example.stats.wordCount, WORKED_EXAMPLE.outputs.wordCount);
}

console.log('pig-latin tests passed');

import assert from 'node:assert/strict';
import {
  translateNatoToText,
  translateTextToNato,
} from './calculation';
import { createEmptyInput } from './types';
import { evaluateNatoPhonetic } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

const baseFwd = {
  digitStyle: 'aviation' as const,
  wordSeparator: 'slash' as const,
  punctuationMode: 'preserve' as const,
  outputCase: 'title' as const,
};

const baseRev = {
  digitStyle: 'aviation' as const,
  wordSeparator: 'slash' as const,
  unknownTokenMode: 'strict' as const,
  outputCase: 'title' as const,
};

assert.equal(
  translateTextToNato('HELLO', baseFwd).output,
  'Hotel Echo Lima Lima Oscar'
);
assert.equal(
  translateTextToNato('hello', baseFwd).output,
  'Hotel Echo Lima Lima Oscar'
);
assert.equal(
  translateTextToNato('NATO', baseFwd).output,
  'November Alfa Tango Oscar'
);
assert.equal(
  translateTextToNato('SOS', baseFwd).output,
  'Sierra Oscar Sierra'
);
assert.equal(
  translateTextToNato('HELLO WORLD', baseFwd).output,
  'Hotel Echo Lima Lima Oscar / Whiskey Oscar Romeo Lima Delta'
);
assert.equal(
  translateTextToNato('ABC 123', baseFwd).output,
  'Alfa Bravo Charlie / Wun Too Tree'
);

assert.equal(
  translateNatoToText('Charlie Alfa Tango', baseRev).output,
  'CAT'
);
assert.equal(
  translateNatoToText('Sierra Oscar Sierra', baseRev).output,
  'SOS'
);
assert.equal(
  translateNatoToText(
    'Hotel Echo Lima Lima Oscar / Whiskey Oscar Romeo Lima Delta',
    baseRev
  ).output,
  'HELLO WORLD'
);

// Aliases
assert.equal(translateNatoToText('Alpha', baseRev).output, 'A');
assert.equal(translateNatoToText('Juliet', baseRev).output, 'J');
assert.equal(translateNatoToText('Xray', baseRev).output, 'X');
assert.equal(translateNatoToText('X-ray', baseRev).output, 'X');

// Ordinary digits
assert.equal(
  translateTextToNato('9', {
    ...baseFwd,
    digitStyle: 'ordinary',
  }).output,
  'Nine'
);

// Strict unknown
{
  const r = translateNatoToText('Hotel Foo Oscar', baseRev);
  assert.equal(r.success, false);
  assert.ok(r.unknownTokens.includes('Foo'));
}

// Lenient unknown
{
  const r = translateNatoToText('Hotel Foo Oscar', {
    ...baseRev,
    unknownTokenMode: 'lenient',
  });
  assert.equal(r.success, true);
  assert.ok(r.output.includes('{Foo}'));
}

// Empty
assert.equal(translateTextToNato('', baseFwd).output, '');
assert.equal(translateNatoToText('', baseRev).output, '');

// Punctuation
assert.ok(
  translateTextToNato('HI!', baseFwd).output.includes('[!]')
);

// Round-trip HELLO WORLD
{
  const mid = translateTextToNato('HELLO WORLD', baseFwd).output;
  const back = translateNatoToText(mid, baseRev).output;
  assert.equal(back, 'HELLO WORLD');
}

// Evaluate defaults
{
  const { result, errors } = evaluateNatoPhonetic(createEmptyInput());
  assert.equal(errors.text, undefined);
  assert.ok(result);
  assert.equal(
    result!.output,
    'Hotel Echo Lima Lima Oscar / Whiskey Oscar Romeo Lima Delta'
  );
}

{
  const example = translateTextToNato(WORKED_EXAMPLE.inputs.text, {
    digitStyle: WORKED_EXAMPLE.inputs.digitStyle,
    wordSeparator: WORKED_EXAMPLE.inputs.wordSeparator,
    punctuationMode: WORKED_EXAMPLE.inputs.punctuationMode,
    outputCase: WORKED_EXAMPLE.inputs.outputCase,
  });
  assert.equal(example.output, WORKED_EXAMPLE.outputs.output);
  assert.equal(example.success, WORKED_EXAMPLE.outputs.success);
  assert.equal(example.recognizedTokens, WORKED_EXAMPLE.outputs.recognizedTokens);
}

console.log('nato-phonetic calculation.test.ts: ok');

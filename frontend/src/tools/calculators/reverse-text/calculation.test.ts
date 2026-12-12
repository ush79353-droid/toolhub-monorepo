/**
 * Self-check for reverse text.
 * Run: npx tsx --test src/tools/calculators/reverse-text/calculation.test.ts
 */

import assert from 'node:assert/strict';
import {
  applyReverseMode,
  checkPalindrome,
  reverseDigits,
  reverseEachLine,
  reverseGraphemes,
  reverseLettersInWords,
  reverseLineOrder,
  reverseWordOrder,
  splitGraphemes,
} from './calculation';
import { createEmptyInput } from './types';
import { evaluateReverseText } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

assert.equal(reverseGraphemes('Calculator'), 'rotaluclaC');
assert.equal(reverseGraphemes('Hello World'), 'dlroW olleH');
assert.equal(reverseWordOrder('I love programming'), 'programming love I');
assert.equal(reverseLettersInWords('Hello World'), 'olleH dlroW');
assert.equal(reverseDigits('123456'), '654321');
assert.equal(reverseDigits('a12b34'), 'a21b43');
assert.equal(reverseLineOrder('One\nTwo\nThree'), 'Three\nTwo\nOne');
assert.equal(reverseEachLine('Hello\nWorld'), 'olleH\ndlroW');

{
  const p = checkPalindrome('racecar', {
    ignoreCase: true,
    ignoreSpaces: true,
    ignorePunctuation: true,
    normalizeUnicode: true,
  });
  assert.equal(p.verdict, 'palindrome');
}

{
  const p = checkPalindrome('A man, a plan, a canal: Panama!', {
    ignoreCase: true,
    ignoreSpaces: true,
    ignorePunctuation: true,
    normalizeUnicode: true,
  });
  assert.equal(p.verdict, 'palindrome');
}

{
  const p = checkPalindrome('Omega', {
    ignoreCase: true,
    ignoreSpaces: true,
    ignorePunctuation: true,
    normalizeUnicode: true,
  });
  assert.equal(p.verdict, 'not_palindrome');
}

{
  const p = checkPalindrome('', {
    ignoreCase: true,
    ignoreSpaces: true,
    ignorePunctuation: true,
    normalizeUnicode: true,
  });
  assert.equal(p.verdict, 'empty');
}

{
  const { result } = evaluateReverseText(createEmptyInput());
  assert.ok(result);
  assert.equal(result!.output, '');
}

// Family emoji stays one grapheme when Segmenter available; at least code-point safe
{
  const emoji = '👨‍👩‍👧‍👦';
  const g = splitGraphemes(emoji);
  assert.ok(g.length >= 1);
  const rev = reverseGraphemes(`Hi ${emoji}`);
  assert.ok(rev.includes(emoji) || splitGraphemes(rev).some((x) => x.includes('👨')));
  // Full ZWJ sequence should survive as contiguous substring when Segmenter works
  const out = applyReverseMode(`X${emoji}Y`, 'entire').output;
  assert.ok(out.includes('👨') || out.includes(emoji));
}

// Accented NFC
assert.equal(reverseGraphemes('café'), 'éfac');

{
  const { result } = evaluateReverseText({
    ...createEmptyInput(),
    text: 'Learn something new today',
    mode: 'wordOrder',
  });
  assert.equal(result!.output, 'today new something Learn');
}

{
  const { result } = evaluateReverseText({
    ...createEmptyInput(),
    text: 'Never odd or even',
    showPalindrome: true,
  });
  assert.equal(result!.palindrome, 'palindrome');
}

{
  const worked = reverseGraphemes(WORKED_EXAMPLE.inputs.text);
  assert.equal(worked, WORKED_EXAMPLE.outputs.reversed);
}

console.log('reverse-text calculation.test.ts: ok');

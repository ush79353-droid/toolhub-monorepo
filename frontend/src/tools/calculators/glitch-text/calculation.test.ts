import assert from 'node:assert/strict';
import {
  createRng,
  generateGlitchText,
  marksBudget,
  resolveStyle,
  segmentGraphemes,
  calculateGlitchText,
} from './calculation';
import { createEmptyInput } from './types';
import { evaluateGlitchText } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

// Empty / intensity 0
{
  const g = generateGlitchText('Hello', {
    intensity: 0,
    above: true,
    middle: true,
    below: true,
    style: 'classic',
    preserveSpaces: true,
    decoratePunctuation: false,
    preserveLineBreaks: true,
    seed: 1,
  });
  assert.equal(g.output, 'Hello');
  assert.equal(g.marksAdded, 0);
}

// Basic ASCII gets longer with marks
{
  const g = generateGlitchText('Hi', {
    intensity: 50,
    above: true,
    middle: false,
    below: false,
    style: 'custom',
    preserveSpaces: true,
    decoratePunctuation: false,
    preserveLineBreaks: true,
    seed: 42,
  });
  assert.ok(g.output.length > 2);
  assert.ok(g.output.startsWith('H') || g.output.includes('H'));
  assert.ok([...g.output][0] === 'H');
}

// Multiline / spaces preserved
{
  const g = generateGlitchText('A\nB C', {
    intensity: 40,
    above: true,
    middle: false,
    below: true,
    style: 'custom',
    preserveSpaces: true,
    decoratePunctuation: false,
    preserveLineBreaks: true,
    seed: 7,
  });
  assert.ok(g.output.includes('\n'));
  assert.ok(g.output.includes(' '));
}

// Punctuation skipped when decoratePunctuation false
{
  const g = generateGlitchText('A!', {
    intensity: 80,
    above: true,
    middle: true,
    below: true,
    style: 'custom',
    preserveSpaces: true,
    decoratePunctuation: false,
    preserveLineBreaks: true,
    seed: 3,
  });
  assert.ok(g.output.endsWith('!'));
}

// Seeded deterministic
{
  const opts = {
    intensity: 60,
    above: true,
    middle: true,
    below: true,
    style: 'classic' as const,
    preserveSpaces: true,
    decoratePunctuation: false,
    preserveLineBreaks: true,
    seed: 99,
  };
  const a = generateGlitchText('Test', opts);
  const b = generateGlitchText('Test', opts);
  assert.equal(a.output, b.output);
}

// Different seed → different output (usually)
{
  const a = generateGlitchText('Test', {
    intensity: 80,
    above: true,
    middle: true,
    below: true,
    style: 'zalgo',
    preserveSpaces: true,
    decoratePunctuation: false,
    preserveLineBreaks: true,
    seed: 1,
  });
  const b = generateGlitchText('Test', {
    intensity: 80,
    above: true,
    middle: true,
    below: true,
    style: 'zalgo',
    preserveSpaces: true,
    decoratePunctuation: false,
    preserveLineBreaks: true,
    seed: 2,
  });
  assert.notEqual(a.output, b.output);
}

// Direction only
{
  const above = generateGlitchText('X', {
    intensity: 100,
    above: true,
    middle: false,
    below: false,
    style: 'custom',
    preserveSpaces: true,
    decoratePunctuation: true,
    preserveLineBreaks: true,
    seed: 5,
  });
  assert.ok(above.marksAdded > 0);
  const none = generateGlitchText('X', {
    intensity: 100,
    above: false,
    middle: false,
    below: false,
    style: 'custom',
    preserveSpaces: true,
    decoratePunctuation: true,
    preserveLineBreaks: true,
    seed: 5,
  });
  assert.equal(none.output, 'X');
}

// Style presets
assert.deepEqual(resolveStyle('underline', true, true, true, 50), {
  above: false,
  middle: false,
  below: true,
  intensity: 50,
});
assert.equal(resolveStyle('light', true, true, true, 80).intensity, 25);

// Budgets
assert.equal(marksBudget(0), 0);
assert.equal(marksBudget(100), 16);
assert.ok(marksBudget(50) >= 5 && marksBudget(50) <= 10);

// Emoji / surrogate — base preserved
{
  const g = generateGlitchText('Hi 😀', {
    intensity: 40,
    above: true,
    middle: false,
    below: false,
    style: 'custom',
    preserveSpaces: true,
    decoratePunctuation: false,
    preserveLineBreaks: true,
    seed: 11,
  });
  assert.ok(g.output.includes('😀') || segmentGraphemes(g.output).some((x) => x.includes('😀')));
}

// Non-Latin
{
  const g = generateGlitchText('你好', {
    intensity: 30,
    above: true,
    middle: false,
    below: true,
    style: 'custom',
    preserveSpaces: true,
    decoratePunctuation: false,
    preserveLineBreaks: true,
    seed: 8,
  });
  assert.ok(g.output.includes('你') || g.output.startsWith('你'));
}

// RNG deterministic
{
  const a = createRng(123)();
  const b = createRng(123)();
  assert.equal(a, b);
}

// Evaluate default
{
  const { result, errors } = evaluateGlitchText(createEmptyInput());
  assert.equal(errors.text, undefined);
  assert.ok(result);
  assert.ok(result!.output.length >= result!.inputGraphemes);
}

// Over limit
{
  const input = createEmptyInput();
  input.text = 'a'.repeat(5_001);
  const { result, errors } = evaluateGlitchText(input);
  assert.ok(errors.text);
  assert.equal(result, null);
}

// Empty → null result
{
  const input = createEmptyInput();
  input.text = '';
  const { result } = evaluateGlitchText(input);
  assert.equal(result, null);
}

// calculateGlitchText counts
{
  const r = calculateGlitchText('AB', {
    intensity: 50,
    above: true,
    middle: false,
    below: false,
    style: 'custom',
    preserveSpaces: true,
    decoratePunctuation: false,
    preserveLineBreaks: true,
    seed: 1,
  });
  assert.equal(r.inputGraphemes, 2);
  assert.ok(r.outputCodePoints >= 2);
}

{
  const g = generateGlitchText(WORKED_EXAMPLE.inputs.text, {
    intensity: WORKED_EXAMPLE.inputs.intensity,
    above: WORKED_EXAMPLE.inputs.above,
    middle: WORKED_EXAMPLE.inputs.middle,
    below: WORKED_EXAMPLE.inputs.below,
    style: WORKED_EXAMPLE.inputs.style,
    preserveSpaces: WORKED_EXAMPLE.inputs.preserveSpaces,
    decoratePunctuation: WORKED_EXAMPLE.inputs.decoratePunctuation,
    preserveLineBreaks: WORKED_EXAMPLE.inputs.preserveLineBreaks,
    seed: WORKED_EXAMPLE.inputs.seed,
  });
  assert.equal(g.output, WORKED_EXAMPLE.outputs.output);
  assert.equal(g.marksAdded, WORKED_EXAMPLE.outputs.marksAdded);
  assert.equal(
    g.truncatedByOutputLimit,
    WORKED_EXAMPLE.outputs.truncatedByOutputLimit,
  );
}

console.log('glitch-text calculation.test.ts: ok');


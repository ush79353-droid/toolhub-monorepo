import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  densityToKgPerM,
  frequencyFromMidi,
  lengthToMeters,
  midiFromNote,
  newtonsTo,
  tensionNewtons,
} from './calculation';
import { evaluateGuitarStringTension } from './validation';
import { createEmptyInput } from './types';
import { WORKED_EXAMPLE } from './worked-example';

function near(actual: number, expected: number, eps = 1e-6) {
  assert.ok(
    Math.abs(actual - expected) <= eps,
    `expected ${expected}, got ${actual}`
  );
}

describe('Guitar string tension engine', () => {
  it('standard fixture T = 4μL²f²', () => {
    const L = 0.6477;
    const f = 329.63;
    const mu = 0.0004;
    const expected = 4 * mu * L * L * f * f;
    near(tensionNewtons(mu, L, f), expected);
    near(tensionNewtons(mu, L, f), mu * (2 * L * f) ** 2);
  });

  it('doubling frequency multiplies tension by 4', () => {
    const base = tensionNewtons(0.0004, 0.65, 200);
    const doubled = tensionNewtons(0.0004, 0.65, 400);
    near(doubled / base, 4);
  });

  it('doubling scale length multiplies tension by 4', () => {
    const base = tensionNewtons(0.0004, 0.5, 300);
    const doubled = tensionNewtons(0.0004, 1.0, 300);
    near(doubled / base, 4);
  });

  it('doubling μ doubles tension', () => {
    const base = tensionNewtons(0.0003, 0.65, 300);
    const doubled = tensionNewtons(0.0006, 0.65, 300);
    near(doubled / base, 2);
  });

  it('pitch conversions A4 / E4 / E2 / E5', () => {
    near(frequencyFromMidi(69), 440);
    near(frequencyFromMidi(midiFromNote('E', 4)), 329.6275569128699, 1e-6);
    near(frequencyFromMidi(midiFromNote('E', 2)), 82.4068892282175, 1e-6);
    near(frequencyFromMidi(midiFromNote('E', 5)), 659.2551138257398, 1e-6);
  });

  it('force unit conversions', () => {
    const n = 44.48221615;
    near(newtonsTo('lbf', n), 10, 1e-6);
    near(newtonsTo('kgf', 9.80665), 1, 1e-9);
    near(newtonsTo('N', n), n);
  });

  it('25.5 in ≡ 647.7 mm ≡ 64.77 cm', () => {
    near(lengthToMeters(25.5, 'in'), 0.6477, 1e-9);
    near(lengthToMeters(647.7, 'mm'), 0.6477, 1e-9);
    near(lengthToMeters(64.77, 'cm'), 0.6477, 1e-9);
  });

  it('density unit conversions', () => {
    near(densityToKgPerM(1000, 'g/m'), 1);
    near(densityToKgPerM(1, 'lb/ft'), 1.4881639436, 1e-9);
    near(densityToKgPerM(1, 'lb/in'), 17.8579683, 1e-7);
  });

  it('default plain-steel E4 evaluates finite tension', () => {
    const { result, errors } = evaluateGuitarStringTension(createEmptyInput());
    assert.equal(Object.keys(errors).length, 0);
    assert.ok(result);
    assert.ok(result!.tensionN > 0);
    assert.ok(Number.isFinite(result!.tensionN));
    assert.equal(result!.densitySource, 'estimated');
  });

  it('wound string without μ fails clearly', () => {
    const { result, errors } = evaluateGuitarStringTension({
      ...createEmptyInput(),
      stringType: 'phosphor-bronze',
      density: '',
      densityLocked: false,
    });
    assert.equal(result, null);
    assert.ok(errors.density);
  });
});

{
  const { result: example } = evaluateGuitarStringTension({
    ...WORKED_EXAMPLE.inputs,
  });
  assert.ok(example);
  assert.ok(
    Math.abs(example.scaleLengthM - WORKED_EXAMPLE.outputs.scaleLengthM) < 1e-6,
  );
  assert.equal(example.scaleLengthLabel, WORKED_EXAMPLE.outputs.scaleLengthLabel);
  assert.equal(example.noteLabel, WORKED_EXAMPLE.outputs.noteLabel);
  assert.equal(example.midi, WORKED_EXAMPLE.outputs.midi);
  assert.ok(
    Math.abs(example.frequencyHz - WORKED_EXAMPLE.outputs.frequencyHz) < 1e-6,
  );
  assert.equal(example.frequencyLabel, WORKED_EXAMPLE.outputs.frequencyLabel);
  assert.ok(Math.abs(example.gaugeM - WORKED_EXAMPLE.outputs.gaugeM) < 1e-6);
  assert.equal(example.gaugeLabel, WORKED_EXAMPLE.outputs.gaugeLabel);
  assert.ok(
    Math.abs(example.densityKgPerM - WORKED_EXAMPLE.outputs.densityKgPerM) < 1e-6,
  );
  assert.equal(example.densityLabel, WORKED_EXAMPLE.outputs.densityLabel);
  assert.equal(example.densitySource, WORKED_EXAMPLE.outputs.densitySource);
  assert.ok(Math.abs(example.tensionN - WORKED_EXAMPLE.outputs.tensionN) < 1e-6);
  assert.ok(
    Math.abs(example.tensionDisplay - WORKED_EXAMPLE.outputs.tensionDisplay) < 1e-6,
  );
  assert.equal(example.tensionLabel, WORKED_EXAMPLE.outputs.tensionLabel);
  assert.equal(example.tensionUnit, WORKED_EXAMPLE.outputs.tensionUnit);
}

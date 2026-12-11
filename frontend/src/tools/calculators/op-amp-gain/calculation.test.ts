import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  calculateInvertingGain,
  calculateNonInvertingGain,
  convertOpAmpGain,
  normalizeResistance,
} from './calculation';
import { createBlankInput, createEmptyInput } from './types';
import { evaluateOpAmpGain } from './validation';
import { WORKED_EXAMPLE } from './worked-example';


describe('op-amp gain', () => {
  it('TEST 1 — inverting 1 kΩ / 10 kΩ → −10', () => {
    const rin = normalizeResistance(1, 'kohm');
    const rf = normalizeResistance(10, 'kohm');
    assert.equal(calculateInvertingGain(rin, rf), -10);
  });

  it('TEST 2 — non-inverting 1 kΩ / 10 kΩ → 11', () => {
    const rin = normalizeResistance(1, 'kohm');
    const rf = normalizeResistance(10, 'kohm');
    assert.equal(calculateNonInvertingGain(rin, rf), 11);
  });

  it('TEST 3 — mixed units', () => {
    const rin = normalizeResistance(1, 'kohm');
    const rf = normalizeResistance(10000, 'ohm');
    assert.equal(calculateInvertingGain(rin, rf), -10);
    assert.equal(calculateNonInvertingGain(rin, rf), 11);
  });

  it('TEST 4 — decimal resistances', () => {
    const rin = normalizeResistance(2.5, 'kohm');
    const rf = normalizeResistance(10, 'kohm');
    assert.equal(calculateInvertingGain(rin, rf), -4);
    assert.equal(calculateNonInvertingGain(rin, rf), 5);
  });

  it('TEST 5 — equal resistances', () => {
    const rin = normalizeResistance(10, 'kohm');
    const rf = normalizeResistance(10, 'kohm');
    assert.equal(calculateInvertingGain(rin, rf), -1);
    assert.equal(calculateNonInvertingGain(rin, rf), 2);
  });

  it('TEST 6 — zero Rin rejected', () => {
    const { errors, result } = evaluateOpAmpGain({
      ...createEmptyInput(),
      rin: '0',
    });
    assert.ok(errors.rin);
    assert.equal(result, null);
  });

  it('TEST 7 — negative Rf rejected', () => {
    const { errors, result } = evaluateOpAmpGain({
      ...createEmptyInput(),
      rf: '-5',
    });
    assert.ok(errors.rf);
    assert.equal(result, null);
  });

  it('TEST 8 — empty inputs', () => {
    const { result } = evaluateOpAmpGain(createBlankInput());
    assert.equal(result, null);
  });

  it('default demo evaluates to −10', () => {
    const { result, errors } = evaluateOpAmpGain(createEmptyInput());
    assert.deepEqual(errors, {});
    assert.ok(result);
    assert.equal(result.gain, -10);
    assert.match(result.phaseNote, /180/);
  });

  it('convertOpAmpGain non-inverting phase', () => {
    const r = convertOpAmpGain('non-inverting', 1000, 10000);
    assert.equal(r.gain, 11);
    assert.match(r.phaseNote, /Same phase/i);
  });
});

{
  const example = convertOpAmpGain(
    WORKED_EXAMPLE.inputs.type,
    WORKED_EXAMPLE.inputs.rinOhm,
    WORKED_EXAMPLE.inputs.rfOhm,
  );
  assert.ok(Math.abs(example.gain - WORKED_EXAMPLE.outputs.gain) < 1e-6);
  assert.equal(example.primaryValue, WORKED_EXAMPLE.outputs.primaryValue);
  assert.equal(example.formula, WORKED_EXAMPLE.outputs.formula);
  assert.equal(example.substitution, WORKED_EXAMPLE.outputs.substitution);
}

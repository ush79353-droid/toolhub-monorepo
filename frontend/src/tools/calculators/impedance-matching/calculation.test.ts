import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  cAbs,
  convertImpedanceMatching,
  evaluateLNetworkZin,
  frequencyToHz,
  lMatchReactances,
  qMinResistive,
  c,
} from './calculation';
import { createEmptyInput } from './types';
import { evaluateImpedanceMatching } from './validation';
import { WORKED_EXAMPLE } from './worked-example';

describe('impedance matching', () => {
  it('TEST 2 — frequency units', () => {
    assert.equal(frequencyToHz(100, 'Hz'), 100);
    assert.equal(frequencyToHz(10, 'kHz'), 10_000);
    assert.equal(frequencyToHz(100, 'MHz'), 100_000_000);
    assert.equal(frequencyToHz(1, 'GHz'), 1_000_000_000);
  });

  it('TEST 3 — equal resistances L-match message', () => {
    const r = convertImpedanceMatching({
      circuitType: 'l-match',
      freqHz: 1e8,
      rs: 50,
      xs: 0,
      rl: 50,
      xl: 0,
      qFactor: 3,
      dcMode: 'pass',
    });
    assert.ok('error' in r);
  });

  it('TEST 4 — L-match 50→100 resistive', () => {
    const base = lMatchReactances(50, 100);
    assert.ok(!('error' in base));
    assert.ok(Math.abs(base.q - 1) < 1e-9);
    const zin = evaluateLNetworkZin(
      c(100),
      base.xSeriesMag,
      -base.xShuntMag,
      'load'
    );
    assert.ok(Math.abs(zin.re - 50) < 1e-6);
    assert.ok(Math.abs(zin.im) < 1e-6);

    const r = convertImpedanceMatching({
      circuitType: 'l-match',
      freqHz: 1e8,
      rs: 50,
      xs: 0,
      rl: 100,
      xl: 0,
      qFactor: 3,
      dcMode: 'pass',
    });
    assert.ok(!('error' in r));
    assert.ok(r.matchingErrorOhm < 0.05);
    assert.ok(r.inductanceH != null && r.inductanceH > 0);
    assert.ok(r.capacitanceF != null && r.capacitanceF > 0);
  });

  it('TEST 1 — defaults evaluate', () => {
    const { result, errors } = evaluateImpedanceMatching(createEmptyInput());
    assert.equal(errors.form, undefined);
    assert.ok(result);
    assert.equal(result.circuitType, 'l-match');
    assert.ok(result.sweep.length >= 2);
  });

  it('TEST 5 — inductive Xs absorbed', () => {
    const r = convertImpedanceMatching({
      circuitType: 'l-match',
      freqHz: 1e8,
      rs: 50,
      xs: 10,
      rl: 100,
      xl: 0,
      qFactor: 3,
      dcMode: 'pass',
    });
    assert.ok(!('error' in r));
    assert.ok(Number.isFinite(r.zinRe));
  });

  it('TEST 6 — capacitive XL', () => {
    const r = convertImpedanceMatching({
      circuitType: 'l-match',
      freqHz: 1e8,
      rs: 50,
      xs: 0,
      rl: 100,
      xl: -20,
      qFactor: 3,
      dcMode: 'pass',
    });
    assert.ok(!('error' in r));
  });

  it('TEST 7 — Pi-match', () => {
    const qMin = qMinResistive(50, 200);
    const r = convertImpedanceMatching({
      circuitType: 'pi-match',
      freqHz: 1e8,
      rs: 50,
      xs: 0,
      rl: 200,
      xl: 0,
      qFactor: Math.max(3, qMin + 0.5),
      dcMode: 'pass',
    });
    assert.ok(!('error' in r));
    assert.equal(r.elements.length, 3);
    assert.ok(r.matchingErrorOhm < 1);
  });

  it('TEST 8 — T-match', () => {
    const qMin = qMinResistive(50, 200);
    const r = convertImpedanceMatching({
      circuitType: 't-match',
      freqHz: 1e8,
      rs: 50,
      xs: 0,
      rl: 200,
      xl: 0,
      qFactor: Math.max(3, qMin + 0.5),
      dcMode: 'pass',
    });
    assert.ok(!('error' in r));
    assert.equal(r.elements.length, 3);
  });

  it('TEST 9 — Q too low for Pi', () => {
    const r = convertImpedanceMatching({
      circuitType: 'pi-match',
      freqHz: 1e8,
      rs: 50,
      xs: 0,
      rl: 200,
      xl: 0,
      qFactor: 0.1,
      dcMode: 'pass',
    });
    assert.ok('error' in r);
  });

  it('TEST 10/11 — DC pass vs block polarity', () => {
    const pass = convertImpedanceMatching({
      circuitType: 'l-match',
      freqHz: 1e8,
      rs: 50,
      xs: 0,
      rl: 100,
      xl: 0,
      qFactor: 3,
      dcMode: 'pass',
    });
    const block = convertImpedanceMatching({
      circuitType: 'l-match',
      freqHz: 1e8,
      rs: 50,
      xs: 0,
      rl: 100,
      xl: 0,
      qFactor: 3,
      dcMode: 'block',
    });
    assert.ok(!('error' in pass) && !('error' in block));
    const passSer = pass.elements.find((e) => e.position.includes('Series'));
    const blockSer = block.elements.find((e) => e.position.includes('Series'));
    assert.ok(passSer && blockSer);
    assert.equal(passSer.kind, 'L');
    assert.equal(blockSer.kind, 'C');
  });

  it('TEST 14 — invalid frequency', () => {
    const { errors, result } = evaluateImpedanceMatching({
      ...createEmptyInput(),
      frequency: '0',
    });
    assert.ok(errors.frequency);
    assert.equal(result, null);
  });

  it('L-match Zin near Rs', () => {
    const r = convertImpedanceMatching({
      circuitType: 'l-match',
      freqHz: 1e8,
      rs: 50,
      xs: 0,
      rl: 100,
      xl: 0,
      qFactor: 3,
      dcMode: 'pass',
    });
    assert.ok(!('error' in r));
    assert.ok(cAbs({ re: r.zinRe - 50, im: r.zinIm }) < 0.05);
  });

  it('WORKED_EXAMPLE lock', () => {
    const r = convertImpedanceMatching({
      circuitType: WORKED_EXAMPLE.inputs.circuitType,
      freqHz: WORKED_EXAMPLE.inputs.freqHz,
      rs: WORKED_EXAMPLE.inputs.rs,
      xs: WORKED_EXAMPLE.inputs.xs,
      rl: WORKED_EXAMPLE.inputs.rl,
      xl: WORKED_EXAMPLE.inputs.xl,
      qFactor: WORKED_EXAMPLE.inputs.qFactor,
      dcMode: WORKED_EXAMPLE.inputs.dcMode,
    });
    assert.ok(!('error' in r));
    assert.equal(r.qUsed, WORKED_EXAMPLE.outputs.qUsed);
    assert.ok(
      Math.abs(r.inductanceH! - WORKED_EXAMPLE.outputs.inductanceH) < 1e-6,
    );
    assert.ok(
      Math.abs(r.capacitanceF! - WORKED_EXAMPLE.outputs.capacitanceF) < 1e-6,
    );
    assert.equal(r.inductanceLabel, WORKED_EXAMPLE.outputs.inductanceLabel);
    assert.equal(r.capacitanceLabel, WORKED_EXAMPLE.outputs.capacitanceLabel);
    assert.ok(Math.abs(r.zinRe - WORKED_EXAMPLE.outputs.zinRe) < 1e-6);
    assert.ok(Math.abs(r.zinIm - WORKED_EXAMPLE.outputs.zinIm) < 1e-6);
    assert.ok(
      Math.abs(r.matchingErrorOhm - WORKED_EXAMPLE.outputs.matchingErrorOhm) <
        1e-6,
    );
  });
});

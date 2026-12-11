import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  calculateSymbolicPermissions,
  convertBinaryToSymbolic,
  convertOctalToSymbolic,
  convertSymbolicToBinary,
  convertSymbolicToOctal,
  generateChmodResult,
} from './calculation';
import { evaluateChmod } from './validation';
import { createEmptyInput, type PermissionBits } from './types';
import { WORKED_EXAMPLE } from './worked-example';

const rwx: PermissionBits = { read: true, write: true, execute: true };
const r_x: PermissionBits = { read: true, write: false, execute: true };
const r__: PermissionBits = { read: true, write: false, execute: false };
const rw_: PermissionBits = { read: true, write: true, execute: false };
const none: PermissionBits = { read: false, write: false, execute: false };

describe('find chmod defaults & fixtures', () => {
  it('TEST 1 — default 755', () => {
    const r = generateChmodResult(rwx, r_x, r_x, false, false, false);
    assert.equal(r.octal, '755');
    assert.equal(r.symbolic, 'rwxr-xr-x');
    assert.equal(r.command, 'chmod 755 filename');
    assert.equal(r.binary, '111 101 101');
  });

  it('empty input defaults match 755', () => {
    const { result } = evaluateChmod(createEmptyInput());
    assert.equal(result?.octal, '755');
    assert.equal(result?.symbolic, 'rwxr-xr-x');
  });

  it('TEST 2 — 444', () => {
    const r = generateChmodResult(r__, r__, r__, false, false, false);
    assert.equal(r.octal, '444');
    assert.equal(r.symbolic, 'r--r--r--');
  });

  it('TEST 3 — 644', () => {
    const r = generateChmodResult(rw_, r__, r__, false, false, false);
    assert.equal(r.octal, '644');
    assert.equal(r.symbolic, 'rw-r--r--');
  });

  it('TEST 4 — 777', () => {
    const r = generateChmodResult(rwx, rwx, rwx, false, false, false);
    assert.equal(r.octal, '777');
  });

  it('TEST 5 — 000', () => {
    const r = generateChmodResult(none, none, none, false, false, false);
    assert.equal(r.octal, '000');
    assert.equal(r.symbolic, '---------');
  });

  it('TEST 6 — setuid 4755', () => {
    const r = generateChmodResult(rwx, r_x, r_x, true, false, false);
    assert.equal(r.octal, '4755');
    assert.equal(r.symbolic, 'rwsr-xr-x');
  });

  it('TEST 7 — setgid 2755', () => {
    const r = generateChmodResult(rwx, r_x, r_x, false, true, false);
    assert.equal(r.octal, '2755');
    assert.equal(r.symbolic, 'rwxr-sr-x');
  });

  it('TEST 8 — sticky 1777', () => {
    const r = generateChmodResult(rwx, rwx, rwx, false, false, true);
    assert.equal(r.octal, '1777');
    assert.equal(r.symbolic, 'rwxrwxrwt');
  });

  it('setuid without execute → S', () => {
    assert.equal(
      calculateSymbolicPermissions(rw_, r__, r__, true, false, false),
      'rwSr--r--'
    );
  });

  it('sticky without other execute → T', () => {
    assert.equal(
      calculateSymbolicPermissions(rwx, rwx, rw_, false, false, true),
      'rwxrwxrwT'
    );
  });
});

describe('conversions', () => {
  it('TEST 9 — octal to symbolic 755', () => {
    assert.equal(convertOctalToSymbolic('755'), 'rwxr-xr-x');
  });

  it('TEST 10 — symbolic to octal 644', () => {
    assert.equal(convertSymbolicToOctal('rw-r--r--'), '644');
  });

  it('TEST 11 — binary to symbolic', () => {
    assert.equal(convertBinaryToSymbolic('111101101'), 'rwxr-xr-x');
    assert.equal(convertBinaryToSymbolic('111 101 101'), 'rwxr-xr-x');
  });

  it('TEST 12 — symbolic to binary', () => {
    assert.equal(convertSymbolicToBinary('rwxr-xr-x'), '111 101 101');
  });

  it('TEST 13 — invalid octal 999', () => {
    const out = convertOctalToSymbolic('999');
    assert.equal(typeof out, 'object');
  });

  it('TEST 14 — invalid symbolic short', () => {
    const out = convertSymbolicToOctal('rwxr-x');
    assert.equal(typeof out, 'object');
  });

  it('4755 round-trip', () => {
    assert.equal(convertOctalToSymbolic('4755'), 'rwsr-xr-x');
    assert.equal(convertSymbolicToOctal('rwsr-xr-x'), '4755');
  });
});

{
  const result = generateChmodResult(
    WORKED_EXAMPLE.inputs.user,
    WORKED_EXAMPLE.inputs.group,
    WORKED_EXAMPLE.inputs.other,
    WORKED_EXAMPLE.inputs.setuid,
    WORKED_EXAMPLE.inputs.setgid,
    WORKED_EXAMPLE.inputs.sticky,
  );
  assert.equal(result.octal, WORKED_EXAMPLE.outputs.octal);
  assert.equal(result.octalDigits.special, WORKED_EXAMPLE.outputs.octalDigits.special);
  assert.equal(result.octalDigits.user, WORKED_EXAMPLE.outputs.octalDigits.user);
  assert.equal(result.octalDigits.group, WORKED_EXAMPLE.outputs.octalDigits.group);
  assert.equal(result.octalDigits.other, WORKED_EXAMPLE.outputs.octalDigits.other);
  assert.equal(result.symbolic, WORKED_EXAMPLE.outputs.symbolic);
  assert.equal(result.binary, WORKED_EXAMPLE.outputs.binary);
  assert.equal(result.binarySpecial, WORKED_EXAMPLE.outputs.binarySpecial);
  assert.equal(result.command, WORKED_EXAMPLE.outputs.command);
}

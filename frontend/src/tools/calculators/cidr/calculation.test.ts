import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  calculateCIDRBlocksFromRange,
  generateNetworkResults,
  ipv4ToUnsignedInteger,
  validateCIDRPrefix,
} from './calculation';
import { evaluateCidr } from './validation';
import { createEmptyInput } from './types';
import { WORKED_EXAMPLE } from './worked-example';

function octets(ip: string): number[] {
  return ip.split('.').map(Number);
}

function range(ip: string, prefix: number) {
  return generateNetworkResults(octets(ip), prefix);
}

describe('CIDR to IP range', () => {
  it('TEST 1 — 192.168.1.0/24', () => {
    const r = range('192.168.1.0', 24);
    assert.equal(r.networkAddress, '192.168.1.0');
    assert.equal(r.broadcastAddress, '192.168.1.255');
    assert.equal(r.subnetMask, '255.255.255.0');
    assert.equal(r.wildcardMask, '0.0.0.255');
    assert.equal(r.firstUsable, '192.168.1.1');
    assert.equal(r.lastUsable, '192.168.1.254');
    assert.equal(r.totalAddresses, 256);
    assert.equal(r.usableHosts, 254);
  });

  it('TEST 2 — /16', () => {
    const r = range('192.168.0.0', 16);
    assert.equal(r.networkAddress, '192.168.0.0');
    assert.equal(r.broadcastAddress, '192.168.255.255');
    assert.equal(r.subnetMask, '255.255.0.0');
    assert.equal(r.totalAddresses, 65536);
    assert.equal(r.usableHosts, 65534);
  });

  it('TEST 3 — /8', () => {
    const r = range('10.0.0.0', 8);
    assert.equal(r.networkAddress, '10.0.0.0');
    assert.equal(r.broadcastAddress, '10.255.255.255');
    assert.equal(r.subnetMask, '255.0.0.0');
    assert.equal(r.totalAddresses, 16_777_216);
    assert.equal(r.usableHosts, 16_777_214);
  });

  it('TEST 4 — /30', () => {
    const r = range('192.168.1.0', 30);
    assert.equal(r.networkAddress, '192.168.1.0');
    assert.equal(r.broadcastAddress, '192.168.1.3');
    assert.equal(r.firstUsable, '192.168.1.1');
    assert.equal(r.lastUsable, '192.168.1.2');
    assert.equal(r.totalAddresses, 4);
    assert.equal(r.usableHosts, 2);
  });

  it('TEST 5 — /31 RFC 3021', () => {
    const r = range('192.168.1.0', 31);
    assert.equal(r.totalAddresses, 2);
    assert.equal(r.usableHosts, 2);
    assert.equal(r.firstUsable, '192.168.1.0');
    assert.equal(r.lastUsable, '192.168.1.1');
  });

  it('TEST 6 — /32', () => {
    const r = range('192.168.1.1', 32);
    assert.equal(r.totalAddresses, 1);
    assert.equal(r.usableHosts, 1);
    assert.equal(r.networkAddress, '192.168.1.1');
    assert.equal(r.broadcastAddress, '192.168.1.1');
  });

  it('TEST 7 — /0', () => {
    const r = range('0.0.0.0', 0);
    assert.equal(r.networkAddress, '0.0.0.0');
    assert.equal(r.broadcastAddress, '255.255.255.255');
    assert.equal(r.totalAddresses, 4_294_967_296);
  });

  it('default empty input → 192.168.0.0 with /8 → network 192.0.0.0/8', () => {
    const { result } = evaluateCidr(createEmptyInput());
    assert.ok(result && result.kind === 'cidr-to-range');
    if (result?.kind === 'cidr-to-range') {
      assert.equal(result.ip, '192.168.0.0');
      assert.equal(result.cidrNotation, '192.0.0.0/8');
      assert.equal(result.networkAddress, '192.0.0.0');
      assert.equal(result.subnetMask, '255.0.0.0');
      assert.equal(result.wildcardMask, '0.255.255.255');
    }
  });
});

describe('IP range to CIDR', () => {
  it('TEST 9 — single /24', () => {
    const blocks = calculateCIDRBlocksFromRange(
      ipv4ToUnsignedInteger(octets('192.168.1.0')),
      ipv4ToUnsignedInteger(octets('192.168.1.255'))
    );
    assert.equal(blocks.length, 1);
    assert.equal(blocks[0]!.cidr, '192.168.1.0/24');
  });

  it('TEST 10 — two /24s', () => {
    const blocks = calculateCIDRBlocksFromRange(
      ipv4ToUnsignedInteger(octets('192.168.1.0')),
      ipv4ToUnsignedInteger(octets('192.168.2.255'))
    );
    assert.deepEqual(
      blocks.map((b) => b.cidr),
      ['192.168.1.0/24', '192.168.2.0/24']
    );
  });

  it('TEST 11 — non-aligned 10–20', () => {
    const blocks = calculateCIDRBlocksFromRange(
      ipv4ToUnsignedInteger(octets('192.168.1.10')),
      ipv4ToUnsignedInteger(octets('192.168.1.20'))
    );
    assert.ok(blocks.length > 1);
    const first = ipv4ToUnsignedInteger(octets(blocks[0]!.start));
    const last = ipv4ToUnsignedInteger(
      octets(blocks[blocks.length - 1]!.end)
    );
    assert.equal(first, ipv4ToUnsignedInteger(octets('192.168.1.10')));
    assert.equal(last, ipv4ToUnsignedInteger(octets('192.168.1.20')));
    // Exact cover: sum of sizes = 11
    const sum = blocks.reduce((a, b) => a + b.totalAddresses, 0);
    assert.equal(sum, 11);
  });
});

describe('validation', () => {
  it('TEST 12 — invalid octet', () => {
    const { errors, result } = evaluateCidr({
      ...createEmptyInput(),
      ip: { o1: '192', o2: '168', o3: '300', o4: '1' },
      prefix: '24',
    });
    assert.equal(result, null);
    assert.ok(errors.ip);
  });

  it('TEST 13 — invalid prefix', () => {
    assert.equal(validateCIDRPrefix('33'), null);
    const { errors, result } = evaluateCidr({
      ...createEmptyInput(),
      prefix: '33',
    });
    assert.equal(result, null);
    assert.ok(errors.prefix);
  });

  it('TEST 14 — invalid range order', () => {
    const { errors, result } = evaluateCidr({
      ...createEmptyInput(),
      mode: 'range-to-cidr',
      start: { o1: '192', o2: '168', o3: '2', o4: '0' },
      end: { o1: '192', o2: '168', o3: '1', o4: '0' },
    });
    assert.equal(result, null);
    assert.ok(errors.form);
  });
});

{
  const example = generateNetworkResults(
    [...WORKED_EXAMPLE.inputs.octets],
    WORKED_EXAMPLE.inputs.prefix,
  );
  assert.equal(example.cidrNotation, WORKED_EXAMPLE.outputs.cidrNotation);
  assert.equal(example.networkAddress, WORKED_EXAMPLE.outputs.networkAddress);
  assert.equal(example.broadcastAddress, WORKED_EXAMPLE.outputs.broadcastAddress);
  assert.equal(example.subnetMask, WORKED_EXAMPLE.outputs.subnetMask);
  assert.equal(example.wildcardMask, WORKED_EXAMPLE.outputs.wildcardMask);
  assert.equal(example.firstUsable, WORKED_EXAMPLE.outputs.firstUsable);
  assert.equal(example.lastUsable, WORKED_EXAMPLE.outputs.lastUsable);
  assert.equal(example.totalAddresses, WORKED_EXAMPLE.outputs.totalAddresses);
  assert.equal(example.usableHosts, WORKED_EXAMPLE.outputs.usableHosts);
}

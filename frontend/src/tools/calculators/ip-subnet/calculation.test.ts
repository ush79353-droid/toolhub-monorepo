import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  buildCidrReferenceTable,
  calculateSubnetDetails,
  cidrToSubnetMask,
  subnetMaskToCIDR,
  unsignedIntegerToIPv4,
  validateIPv4,
  validateSubnetMask,
} from './calculation';
import { WORKED_EXAMPLE } from './worked-example';

function calc(ip: string, cidr: number) {
  return calculateSubnetDetails(validateIPv4(ip)!, cidr);
}

describe('subnet examples', () => {
  it('192.168.1.100/24', () => {
    const r = calc('192.168.1.100', 24);
    assert.equal(r.subnetMask, '255.255.255.0');
    assert.equal(r.wildcardMask, '0.0.0.255');
    assert.equal(r.networkAddress, '192.168.1.0');
    assert.equal(r.broadcastAddress, '192.168.1.255');
    assert.equal(r.firstUsable, '192.168.1.1');
    assert.equal(r.lastUsable, '192.168.1.254');
    assert.equal(r.totalAddresses, 256);
    assert.equal(r.usableHosts, 254);
  });

  it('192.168.1.100/26', () => {
    const r = calc('192.168.1.100', 26);
    assert.equal(r.subnetMask, '255.255.255.192');
    assert.equal(r.wildcardMask, '0.0.0.63');
    assert.equal(r.networkAddress, '192.168.1.64');
    assert.equal(r.broadcastAddress, '192.168.1.127');
    assert.equal(r.firstUsable, '192.168.1.65');
    assert.equal(r.lastUsable, '192.168.1.126');
    assert.equal(r.totalAddresses, 64);
    assert.equal(r.usableHosts, 62);
  });

  it('172.16.10.20/16', () => {
    const r = calc('172.16.10.20', 16);
    assert.equal(r.subnetMask, '255.255.0.0');
    assert.equal(r.networkAddress, '172.16.0.0');
    assert.equal(r.broadcastAddress, '172.16.255.255');
    assert.equal(r.totalAddresses, 65536);
    assert.equal(r.usableHosts, 65534);
  });

  it('192.168.1.10/30', () => {
    const r = calc('192.168.1.10', 30);
    assert.equal(r.subnetMask, '255.255.255.252');
    assert.equal(r.networkAddress, '192.168.1.8');
    assert.equal(r.broadcastAddress, '192.168.1.11');
    assert.equal(r.firstUsable, '192.168.1.9');
    assert.equal(r.lastUsable, '192.168.1.10');
    assert.equal(r.totalAddresses, 4);
    assert.equal(r.usableHosts, 2);
  });

  it('10.0.0.1/8', () => {
    const r = calc('10.0.0.1', 8);
    assert.equal(r.networkAddress, '10.0.0.0');
    assert.equal(r.broadcastAddress, '10.255.255.255');
  });

  it('/31 and /32 specials', () => {
    const p31 = calc('192.168.1.0', 31);
    assert.equal(p31.usableHosts, 2);
    assert.equal(p31.firstUsable, '192.168.1.0');
    assert.equal(p31.lastUsable, '192.168.1.1');
    const p32 = calc('192.168.1.1', 32);
    assert.equal(p32.usableHosts, 1);
    assert.equal(p32.networkAddress, '192.168.1.1');
    assert.equal(p32.broadcastAddress, '192.168.1.1');
  });
});

describe('mask ↔ CIDR', () => {
  it('round-trip common masks', () => {
    assert.equal(unsignedIntegerToIPv4(cidrToSubnetMask(24)), '255.255.255.0');
    assert.equal(subnetMaskToCIDR(validateSubnetMask('255.255.255.192')!), 26);
  });

  it('rejects non-contiguous mask', () => {
    assert.equal(validateSubnetMask('255.255.0.255'), null);
  });

  it('reference table has 33 rows', () => {
    assert.equal(buildCidrReferenceTable().length, 33);
  });
});

{
  const worked = calculateSubnetDetails(
    validateIPv4(WORKED_EXAMPLE.inputs.ip)!,
    WORKED_EXAMPLE.inputs.cidr,
  );
  assert.equal(worked.subnetMask, WORKED_EXAMPLE.outputs.subnetMask);
  assert.equal(worked.wildcardMask, WORKED_EXAMPLE.outputs.wildcardMask);
  assert.equal(worked.networkAddress, WORKED_EXAMPLE.outputs.networkAddress);
  assert.equal(worked.broadcastAddress, WORKED_EXAMPLE.outputs.broadcastAddress);
  assert.equal(worked.firstUsable, WORKED_EXAMPLE.outputs.firstUsable);
  assert.equal(worked.lastUsable, WORKED_EXAMPLE.outputs.lastUsable);
  assert.equal(worked.totalAddresses, WORKED_EXAMPLE.outputs.totalAddresses);
  assert.equal(worked.usableHosts, WORKED_EXAMPLE.outputs.usableHosts);
}

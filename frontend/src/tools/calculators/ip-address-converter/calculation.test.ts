import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import {
  binaryToIPv4,
  buildIpv4Results,
  compressIPv6,
  convertAddress,
  decimalToIPv4,
  expandIPv6,
  hexadecimalToIPv4,
  ipv4ToBinary,
  ipv4ToDecimal,
  ipv4ToHexadecimal,
  ipv4ToOctal,
  validateIPv4,
} from './calculation';
import { WORKED_EXAMPLE } from './worked-example';

describe('IPv4 conversions', () => {
  const octets = validateIPv4('192.168.0.1')!;

  it('parses 192.168.0.1', () => {
    assert.deepEqual(octets, [192, 168, 0, 1]);
  });

  it('to binary', () => {
    assert.equal(
      ipv4ToBinary(octets),
      '11000000.10101000.00000000.00000001'
    );
  });

  it('to hex', () => {
    const h = ipv4ToHexadecimal(octets);
    assert.equal(h.dotted, 'C0.A8.00.01');
    assert.equal(h.continuous, 'C0A80001');
  });

  it('to decimal', () => {
    assert.equal(ipv4ToDecimal(octets).toString(), '3232235521');
  });

  it('to octal', () => {
    assert.equal(ipv4ToOctal(octets).dotted, '300.250.000.001');
  });

  it('192.168.1.1 decimal', () => {
    const o = validateIPv4('192.168.1.1')!;
    assert.equal(ipv4ToDecimal(o).toString(), '3232235777');
    assert.equal(
      ipv4ToBinary(o),
      '11000000.10101000.00000001.00000001'
    );
  });

  it('reverse decimal / binary / hex', () => {
    assert.deepEqual(decimalToIPv4('3232235521'), [192, 168, 0, 1]);
    assert.deepEqual(
      binaryToIPv4('11000000.10101000.00000000.00000001'),
      [192, 168, 0, 1]
    );
    assert.deepEqual(hexadecimalToIPv4('C0A80001'), [192, 168, 0, 1]);
  });

  it('buildIpv4Results', () => {
    const r = buildIpv4Results(octets);
    assert.equal(r.dotted, '192.168.0.1');
    assert.equal(r.decimal, '3232235521');
  });
});

describe('IPv6', () => {
  it('expands and compresses 2001:db8::1', () => {
    const g = expandIPv6('2001:db8::1')!;
    assert.equal(g.length, 8);
    assert.equal(g[0], '2001');
    assert.equal(g[7], '0001');
    assert.equal(compressIPv6(g), '2001:db8::1');
  });

  it('::1 and google DNS', () => {
    assert.ok(expandIPv6('::1'));
    assert.ok(expandIPv6('2001:4860:4860::8888'));
  });

  it('convertAddress IPv6', () => {
    const c = convertAddress('2001:db8::1', 'standard');
    assert.ok(!('error' in c));
    if (!('error' in c)) {
      assert.equal(c.result.version, 'ipv6');
    }
  });
});

describe('convertAddress IPv4', () => {
  it('standard 192.168.0.1', () => {
    const c = convertAddress('192.168.0.1', 'standard');
    assert.ok(!('error' in c));
    if (!('error' in c) && c.result.results.version === 'ipv4') {
      assert.equal(c.result.results.binary, '11000000.10101000.00000000.00000001');
    }
  });
});

{
  const octets = validateIPv4(WORKED_EXAMPLE.inputs.ipv4);
  assert.ok(octets);
  assert.deepEqual([...octets], [...WORKED_EXAMPLE.outputs.octets]);
  const r = buildIpv4Results(octets);
  assert.equal(r.dotted, WORKED_EXAMPLE.outputs.dotted);
  assert.equal(r.binary, WORKED_EXAMPLE.outputs.binary);
  assert.equal(r.hexDotted, WORKED_EXAMPLE.outputs.hexDotted);
  assert.equal(r.hexContinuous, WORKED_EXAMPLE.outputs.hexContinuous);
  assert.equal(r.decimal, WORKED_EXAMPLE.outputs.decimal);
  assert.equal(r.octalDotted, WORKED_EXAMPLE.outputs.octalDotted);
}

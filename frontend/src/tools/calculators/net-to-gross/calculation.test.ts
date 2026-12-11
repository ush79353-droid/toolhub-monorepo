import assert from 'node:assert/strict';
import {
  fromGrossAndRateFromGross,
  fromNetAndRateFromNet,
  fromNetAndGross,
} from './calculation';
import { WORKED_EXAMPLE } from './worked-example';

{
  const r = fromNetAndRateFromNet(100, 20);
  assert.ok(r);
  assert.equal(r.tax, 20);
  assert.equal(r.gross, 120);
  assert.ok(Math.abs(r.rateFromGross - 100 / 6) < 1e-9);
}

{
  const r = fromGrossAndRateFromGross(120, 100 / 6);
  assert.ok(r);
  assert.ok(Math.abs(r.net - 100) < 1e-9);
  assert.ok(Math.abs(r.tax - 20) < 1e-9);
  assert.ok(Math.abs(r.rateFromNet - 20) < 1e-9);
}

{
  const r = fromNetAndGross(100, 120);
  assert.ok(r);
  assert.equal(r.tax, 20);
}

assert.equal(fromGrossAndRateFromGross(100, 100), null);

{
  const example = fromNetAndRateFromNet(
    WORKED_EXAMPLE.inputs.net,
    WORKED_EXAMPLE.inputs.rateFromNet,
  );
  assert.ok(example);
  assert.equal(example.net, WORKED_EXAMPLE.outputs.net);
  assert.equal(example.gross, WORKED_EXAMPLE.outputs.gross);
  assert.equal(example.tax, WORKED_EXAMPLE.outputs.tax);
  assert.equal(example.rateFromNet, WORKED_EXAMPLE.outputs.rateFromNet);
  assert.ok(
    Math.abs(example.rateFromGross - WORKED_EXAMPLE.outputs.rateFromGross) < 1e-6,
  );
}

console.log('net-to-gross calculation.test.ts: ok');

import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { calculateCryptocurrencyFootprint } from './calculation';
import { createDefaultInput } from './types';

describe('calculateCryptocurrencyFootprint', () => {
  it('default BTC 2021 vs copper energy → ~4.39 kWh/$ and ~4.4:1', () => {
    const r = calculateCryptocurrencyFootprint(createDefaultInput());
    assert.equal(r.energyCryptoKwhPerDollar, 4.3898);
    assert.equal(r.energyMetalKwhPerDollar, 0.9898);
    assert.equal(r.energyRatio, 4.43);
    assert.equal(r.householdHours, 3.7);
  });

  it('2018 year switches exchange default path via miner EP18 when price overridden', () => {
    const r = calculateCryptocurrencyFootprint({
      ...createDefaultInput(),
      year: 2018,
      exchangePrice: '6404',
      marketPrice: '6.23',
    });
    assert.ok(r.energyCryptoKwhPerDollar > 0);
    assert.equal(r.year, 2018);
  });

  it('rejects non-positive exchange price', () => {
    assert.throws(() =>
      calculateCryptocurrencyFootprint({
        ...createDefaultInput(),
        exchangePrice: '0',
      }),
    );
  });
});

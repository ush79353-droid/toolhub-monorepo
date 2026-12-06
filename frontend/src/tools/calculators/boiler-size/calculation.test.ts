import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { calculateBoilerSize, combiDhwKw, heatingLoadKw } from './calculation';
import { createDefaultInput } from './types';
import { validateBoilerSizeInput } from './validation';

describe('Omni FAQ fixture', () => {
  it('3 bed / 2 bath / 2000+ combi → ~18–19 kW', () => {
    const r = calculateBoilerSize({
      boilerType: 'combi',
      propertyAge: '2000s',
      bedrooms: 3,
      bathrooms: 2,
    });
    assert.ok(r.minimumKw >= 18 && r.minimumKw <= 19.5);
    assert.equal(combiDhwKw(2), 19);
    assert.ok(Math.abs(heatingLoadKw(3, '2000s') - 13.6) < 1e-9);
  });
});

describe('heat-only path', () => {
  it('adds cylinder allowance', () => {
    const r = calculateBoilerSize({
      boilerType: 'heatOnly',
      propertyAge: '2000s',
      bedrooms: 3,
      bathrooms: 0,
    });
    assert.ok(Math.abs(r.minimumKw - 16.6) < 1e-9);
  });
});

describe('validation', () => {
  it('blank → no result', () => {
    assert.equal(validateBoilerSizeInput(createDefaultInput()).result, null);
  });
});

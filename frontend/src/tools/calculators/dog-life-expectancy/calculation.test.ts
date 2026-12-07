import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { DEFAULT_BREED_ID, DOG_LIFE_EXPECTANCY_BREEDS } from './breeds';
import { calculateDogLifeExpectancy } from './calculation';

describe('dog-life-expectancy', () => {
  it('Great Dane default is 7-10 years', () => {
    const r = calculateDogLifeExpectancy({ breedId: DEFAULT_BREED_ID });
    assert.equal(r.breedName, 'Great Dane');
    assert.equal(r.low, 7);
    assert.equal(r.high, 10);
    assert.equal(r.rangeLabel, '7-10');
    assert.match(r.lifeExpectancyDisplay, /7-10 years/);
  });

  it('Affenpinscher is 12-14 years', () => {
    const breed = DOG_LIFE_EXPECTANCY_BREEDS.find(
      (b) => b.name === 'Affenpinscher',
    );
    assert.ok(breed);
    const r = calculateDogLifeExpectancy({ breedId: breed.id });
    assert.equal(r.low, 12);
    assert.equal(r.high, 14);
  });

  it('rejects unknown breed id', () => {
    assert.throws(() =>
      calculateDogLifeExpectancy({ breedId: 'not-a-real-breed' }),
    );
  });
});

import assert from 'node:assert/strict';
import test from 'node:test';
import { turnstileAccepted } from './turnstile';

test('only an explicit Turnstile success is accepted', () => {
  assert.equal(turnstileAccepted({ success: true }), true);
  assert.equal(turnstileAccepted({ success: false, 'error-codes': ['invalid-input-response'] }), false);
  assert.equal(turnstileAccepted({}), false);
});

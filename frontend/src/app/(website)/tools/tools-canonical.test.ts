import assert from 'node:assert/strict';
import { toolsCanonicalPath } from './tools-canonical';

assert.equal(toolsCanonicalPath(1), '/tools');
assert.equal(toolsCanonicalPath(2), '/tools?page=2');
assert.equal(toolsCanonicalPath(0), '/tools');
assert.equal(toolsCanonicalPath(NaN), '/tools');

console.log('tools-canonical ok');

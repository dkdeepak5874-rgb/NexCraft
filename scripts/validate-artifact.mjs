import assert from 'node:assert/strict';
import app from '../dist/server/index.js';
assert.equal(typeof app.fetch,'function');
console.log('Worker exports fetch()');

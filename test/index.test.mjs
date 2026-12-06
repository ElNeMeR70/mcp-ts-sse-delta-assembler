import test from 'node:test';
import assert from 'node:assert/strict';
import * as mod from '../index.mjs';

test('mcp-ts-sse-delta-assembler', async () => {
  assert.equal(mod.assembleDeltas([{delta:{content:'Hel'}},{delta:{content:'lo'}}]), 'Hello');
});

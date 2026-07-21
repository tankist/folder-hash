import assert from 'node:assert/strict';
import test from 'node:test';

import { getHashFromFolder } from '../util.js';

test('get folder hash', async () => {
  const hash = await getHashFromFolder(['tests/fixtures/folder-hash']);
  assert.strictEqual(hash, 'db77ad63e62ed354224cfedf529f1534cbacfb58');
});

test('get empty folder hash', async () => {
  const hash = await getHashFromFolder(['tests/fixtures/folder-hash-not-exist']);
  assert.strictEqual(hash, '');
});

// Tests of store-catalog.mjs: node --test tools/
import assert from 'node:assert/strict';
import { generateKeyPairSync, sign } from 'node:crypto';
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { createServer } from 'node:http';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { test } from 'node:test';

import { CatalogError, checkCatalog, storeKeys, writeCatalog } from './store-catalog.mjs';

function keyPair() {
  const { publicKey, privateKey } = generateKeyPairSync('ed25519');
  const hex = Buffer.from(publicKey.export({ format: 'jwk' }).x, 'base64url').toString('hex');
  return { hex, privateKey };
}

function signature(bytes, pair) {
  const signed = sign(null, Buffer.concat([Buffer.from('deki-store catalog v1\n'), bytes]), pair.privateKey);
  return `deki-store-signature 1\n${pair.hex}\n${signed.toString('hex')}\n`;
}

const catalog = Buffer.from(JSON.stringify({ format: 1, sequence: 3, apps: [{ id: 'com.example.game' }], pulled: [] }, null, 2) + '\n');

test('a catalog signed by a store key is taken', () => {
  const pair = keyPair();
  assert.equal(checkCatalog(catalog, signature(catalog, pair), [pair.hex]).sequence, 3);
});

test('a catalog changed after signing, or signed by another key, is refused', () => {
  const pair = keyPair();
  const other = keyPair();
  const changed = Buffer.from(catalog.toString().replace('"sequence": 3', '"sequence": 4'));
  assert.throws(() => checkCatalog(changed, signature(catalog, pair), [pair.hex]), CatalogError);
  assert.throws(() => checkCatalog(catalog, signature(catalog, other), [pair.hex]), /not the store's/);
  assert.throws(() => checkCatalog(catalog, 'not a signature', [pair.hex]), /not a signature file/);
});

test('the keys are the ones the store app is built with', () => {
  assert.deepEqual(storeKeys(), [
    '61252a96ba7953dcc2f34d142fd56b936a98416f4713635f7f3a6ac9c0d93de1',
    '04644a78e72b5e92e64f9f47152cd1cd6805ca8e921a70332df79ded84b18940',
  ]);
});

async function withStore(files, run) {
  const server = createServer((request, answer) => {
    const body = files[request.url];
    if (body === undefined) {
      answer.writeHead(files.status || 404);
      answer.end();
      return;
    }
    answer.writeHead(200);
    answer.end(body);
  });
  await new Promise((done) => server.listen(0, '127.0.0.1', done));
  const folder = mkdtempSync(join(tmpdir(), 'deki-web-store-'));
  try {
    await run(`http://127.0.0.1:${server.address().port}`, join(folder, 'store.json'));
  } finally {
    server.close();
    rmSync(folder, { recursive: true, force: true });
  }
}

test('the signed catalog is written byte for byte', async () => {
  const pair = keyPair();
  await withStore({ '/catalog.json': catalog, '/catalog.json.sig': signature(catalog, pair) }, async (store, out) => {
    const said = await writeCatalog({ store, keys: [pair.hex], out });
    assert.match(said, /catalog 3, signed, with 1 app/);
    assert.deepEqual(readFileSync(out), catalog);
  });
});

test('no catalog yet makes a store with no apps', async () => {
  await withStore({}, async (store, out) => {
    await writeCatalog({ store, keys: [keyPair().hex], out });
    assert.deepEqual(JSON.parse(readFileSync(out, 'utf8')), { format: 1, sequence: 0, apps: [], pulled: [] });
  });
});

test('a store that answers with an error, or a bad signature, writes nothing', async () => {
  const pair = keyPair();
  await withStore({ status: 500 }, async (store, out) => {
    writeFileSync(out, 'before');
    await assert.rejects(writeCatalog({ store, keys: [pair.hex], out }), /answered 500/);
    assert.equal(readFileSync(out, 'utf8'), 'before');
  });
  await withStore({ '/catalog.json': catalog, '/catalog.json.sig': signature(catalog, keyPair()) }, async (store, out) => {
    writeFileSync(out, 'before');
    await assert.rejects(writeCatalog({ store, keys: [pair.hex], out }), CatalogError);
    assert.equal(readFileSync(out, 'utf8'), 'before');
  });
  await withStore({ '/catalog.json': catalog }, async (store, out) => {
    await assert.rejects(writeCatalog({ store, keys: [pair.hex], out }), /no signature/);
  });
});

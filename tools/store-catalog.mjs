// Fetches the store's catalog before Hugo builds the site, checks its
// signature, and writes it to data/store.json, which the store pages are made
// from. The site shows only a catalog the store owner signed, as a device
// does: one that is not signed by a key in store-keys.json stops the build.
//
//   node tools/store-catalog.mjs [--from <folder>]
//
// It reads https://store.dekiengine.com/catalog.json and catalog.json.sig, or
// the two files in <folder> to try it. When the store has no catalog yet (it
// answers 404) the site is built with no apps. When the store cannot be read,
// the build stops and the site online stays as it was.
//
// Publishing the store starts a build of the site (the deploy hook, see
// README.md), so a new catalog reaches these pages without a commit here.
//
// Node 18 or later, no dependencies.
import { createPublicKey, verify } from 'node:crypto';
import { readFileSync, renameSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const HERE = dirname(fileURLToPath(import.meta.url));
const STORE = 'https://store.dekiengine.com';
const CATALOG_DOMAIN = 'deki-store catalog v1\n';
const SIGNATURE_HEADER = 'deki-store-signature 1';
const MAX_CATALOG_BYTES = 512 * 1024;
// Our own name: Cloudflare refuses some tools' default names (Python's, with
// a 403) on the store, so this does not rely on Node's.
const USER_AGENT = 'deki-web-build/1';
const EMPTY = '{\n  "format": 1,\n  "sequence": 0,\n  "apps": [],\n  "pulled": []\n}\n';

export class CatalogError extends Error {}

const HEX = /^[0-9a-f]+$/;
const isHex = (text, length) => typeof text === 'string' && text.length === length && HEX.test(text);

// The store's public keys, the ones the store app is built with.
export function storeKeys(path = join(HERE, 'store-keys.json')) {
  const keys = JSON.parse(readFileSync(path, 'utf8')).keys;
  if (!Array.isArray(keys) || !keys.length || !keys.every((key) => isHex(key, 64) && !/^0+$/.test(key))) {
    throw new CatalogError(`${path}: "keys" must be the store's public keys, 64 hex each`);
  }
  return keys;
}

function readSignature(text) {
  // Three lines (a final line end allowed, \r\n read as \n), as a device reads them.
  if (text.length > 256) return null;
  const lines = text.split('\n').map((line) => (line.endsWith('\r') ? line.slice(0, -1) : line));
  if (lines.length === 4 && lines[3] === '') lines.pop();
  if (lines.length !== 3 || lines[0] !== SIGNATURE_HEADER || !isHex(lines[1], 64) || !isHex(lines[2], 128)) return null;
  return { key: lines[1], signature: lines[2] };
}

function signedBy(catalogBytes, key, signature) {
  const publicKey = createPublicKey({
    key: { kty: 'OKP', crv: 'Ed25519', x: Buffer.from(key, 'hex').toString('base64url') },
    format: 'jwk',
  });
  return verify(null, Buffer.concat([Buffer.from(CATALOG_DOMAIN), catalogBytes]), publicKey, Buffer.from(signature, 'hex'));
}

// The catalog, checked as a device checks it: signed by one of `keys`, and a
// format 1 catalog. Returns it read; throws CatalogError with the reason.
export function checkCatalog(catalogBytes, signatureText, keys) {
  if (catalogBytes.length > MAX_CATALOG_BYTES) throw new CatalogError('the catalog is larger than a device reads (512 KiB)');
  const signature = readSignature(signatureText);
  if (!signature) throw new CatalogError('catalog.json.sig is not a signature file');
  if (!keys.includes(signature.key)) throw new CatalogError('the catalog is signed by a key that is not the store\'s');
  if (!signedBy(catalogBytes, signature.key, signature.signature)) {
    throw new CatalogError('the catalog does not match its signature');
  }
  let catalog;
  try {
    catalog = JSON.parse(catalogBytes.toString('utf8'));
  } catch {
    throw new CatalogError('the catalog is signed but is not JSON');
  }
  if (catalog?.format !== 1 || !Number.isSafeInteger(catalog.sequence) || !Array.isArray(catalog.apps)) {
    throw new CatalogError('the catalog is not a format 1 catalog');
  }
  return catalog;
}

async function download(url, limit) {
  let answer;
  try {
    answer = await fetch(url, { signal: AbortSignal.timeout(30000), headers: { 'Cache-Control': 'no-cache', 'User-Agent': USER_AGENT } });
  } catch (error) {
    throw new CatalogError(`${url} could not be reached (${error.cause?.code || error.message})`);
  }
  if (answer.status === 404) return null;
  if (!answer.ok) throw new CatalogError(`${url} answered ${answer.status}`);
  const bytes = Buffer.from(await answer.arrayBuffer());
  if (bytes.length > limit) throw new CatalogError(`${url} is larger than a catalog may be`);
  return bytes;
}

// The catalog's bytes and its signature: from the store, or from a folder.
// Null when the store has no catalog yet.
export async function readStore({ from = null, store = STORE } = {}) {
  if (from) {
    return { catalog: readFileSync(join(from, 'catalog.json')), signature: readFileSync(join(from, 'catalog.json.sig'), 'latin1') };
  }
  const catalog = await download(`${store}/catalog.json`, MAX_CATALOG_BYTES + 1);
  if (catalog === null) return null;
  const signature = await download(`${store}/catalog.json.sig`, 4096);
  if (signature === null) throw new CatalogError('the store has a catalog but no signature for it');
  return { catalog, signature: signature.toString('latin1') };
}

// Writes data/store.json: the catalog as it was signed, byte for byte, or an
// empty one when the store has none yet. Returns what it wrote, in words.
export async function writeCatalog({ from = null, store = STORE, keys = storeKeys(), out = join(HERE, '..', 'data', 'store.json') } = {}) {
  const read = await readStore({ from, store });
  let bytes = Buffer.from(EMPTY);
  let said = 'The store has no catalog yet: the store pages list no apps.';
  if (read) {
    const catalog = checkCatalog(read.catalog, read.signature, keys);
    bytes = read.catalog;
    said = `Store catalog ${catalog.sequence}, signed, with ${catalog.apps.length} app(s).`;
  }
  writeFileSync(`${out}.new`, bytes);
  renameSync(`${out}.new`, out);
  return said;
}

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  const at = process.argv.indexOf('--from');
  try {
    console.log(await writeCatalog({ from: at > 0 ? process.argv[at + 1] : null }));
  } catch (error) {
    if (!(error instanceof CatalogError)) throw error;
    console.error(`The store's catalog was not taken: ${error.message}. The site was not built, so the one online ` +
      'stays as it is. Build again once the store answers with a signed catalog.');
    process.exit(1);
  }
}

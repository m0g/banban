import { randomUUID } from 'node:crypto';
import { createReadStream } from 'node:fs';
import fs from 'node:fs/promises';
import path from 'node:path';
import { Readable } from 'node:stream';
import { error } from '@sveltejs/kit';

const root = path.resolve(process.env.STORAGE_DIR ?? 'storage');

// Types a browser can display without running scripts from our origin.
// Everything else (HTML, SVG...) is served as a download.
const INLINE_TYPES = new Set([
  ...['image/png', 'image/jpeg', 'image/gif', 'image/webp', 'image/avif'],
  ...['video/mp4', 'video/webm', 'application/pdf']
]);

/**
 * Resolves a stored file name, refusing anything that is not directly inside the storage directory.
 * @param {string} name
 */
function resolveFile(name) {
  const file = path.join(root, name);
  if (path.dirname(file) !== root) error(404, 'Not found');
  return file;
}

/**
 * @param {Buffer} content
 * @param {string} extension including the dot
 * @returns {Promise<string>} the generated file name
 */
export async function saveFile(content, extension) {
  const name = `${randomUUID()}${/^\.[a-z0-9]{1,10}$/i.test(extension) ? extension : ''}`;
  await fs.mkdir(root, { recursive: true });
  await fs.writeFile(resolveFile(name), content);
  return name;
}

/** @param {string | null | undefined} name */
export async function deleteFile(name) {
  if (name) await fs.rm(resolveFile(name), { force: true });
}

/**
 * @param {string} name
 * @param {{ type?: string | null, filename?: string | null }} [options]
 */
export async function serveFile(name, { type, filename } = {}) {
  const file = resolveFile(name);
  const stats = await fs.stat(file).catch(() => null);
  if (!stats?.isFile()) error(404, 'Not found');

  const inline = !!type && INLINE_TYPES.has(type);
  const encodedName = encodeURIComponent(filename ?? name).replace(/['()*]/g, escape);
  const body = /** @type {ReadableStream} */ (Readable.toWeb(createReadStream(file)));

  return new Response(body, {
    headers: {
      'Content-Type': inline ? type : 'application/octet-stream',
      'Content-Length': String(stats.size),
      'Content-Disposition': `${inline ? 'inline' : 'attachment'}; filename*=UTF-8''${encodedName}`,
      'Cache-Control': 'private, no-cache'
    }
  });
}

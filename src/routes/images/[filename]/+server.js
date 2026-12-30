import path from 'node:path';
import { error } from '@sveltejs/kit';
import { requireUser } from '#lib/server/access.js';
import prisma from '#lib/server/prisma.js';
import { serveFile } from '#lib/server/storage.js';

/** @type {Record<string, string>} */
const TYPES = {
  '.webp': 'image/webp',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg'
};

// Serves avatars only: attachments have their own, access-controlled endpoint
/** @type {import('./$types').RequestHandler} */
export async function GET({ params: { filename }, locals }) {
  requireUser(locals);
  const owner = await prisma.user.findFirst({ where: { avatar: filename }, select: { id: true } });
  if (!owner) error(404, 'Not found');

  return serveFile(filename, { type: TYPES[path.extname(filename).toLowerCase()] });
}

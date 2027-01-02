import { requireAttachment } from '#lib/server/access.js';
import { publish } from '#lib/server/events.js';
import prisma from '#lib/server/prisma.js';
import { deleteFile, serveFile } from '#lib/server/storage.js';

/** @type {import('./$types').RequestHandler} */
export async function GET({ params, locals }) {
  const { type, filename } = await requireAttachment(locals, { url: params.filename });

  return serveFile(params.filename, { type, filename });
}

// Unlike GET, takes the id of the attachment
/** @type {import('./$types').RequestHandler} */
export async function DELETE({ params, locals }) {
  const { id, url, boardId } = await requireAttachment(locals, { id: params.filename });

  await prisma.attachment.delete({ where: { id } });
  await deleteFile(url);

  publish(boardId);
  return Response.json({ success: true });
}

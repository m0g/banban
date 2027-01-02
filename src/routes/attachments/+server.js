import path from 'node:path';
import { error } from '@sveltejs/kit';
import { requireCard, requireUser } from '#lib/server/access.js';
import { publish } from '#lib/server/events.js';
import { requiredText } from '#lib/server/form.js';
import prisma from '#lib/server/prisma.js';
import { deleteFile, saveFile } from '#lib/server/storage.js';

/** @type {import('./$types').RequestHandler} */
export async function POST({ locals, request }) {
  const { id: userId } = requireUser(locals);
  const form = await request.formData();
  const { id: cardId, boardId } = await requireCard(locals, requiredText(form, 'cardId'));
  const file = form.get('file');
  if (!(file instanceof File)) error(400, 'Missing file');

  // The client-provided name is only ever displayed: the name on disk is generated
  const filename = path.basename(file.name).slice(-255);
  const url = await saveFile(Buffer.from(await file.arrayBuffer()), path.extname(filename));

  try {
    await prisma.$transaction(async (tx) => {
      const { id: attachmentId } = await tx.attachment.create({
        data: { filename, type: file.type, url, cardId, userId }
      });
      await tx.action.create({
        data: { type: 'addAttachmentToCard', attachmentId, cardId, userId }
      });
    });
  } catch (e) {
    await deleteFile(url);
    throw e;
  }

  publish(boardId);
  return Response.json({ success: true });
}

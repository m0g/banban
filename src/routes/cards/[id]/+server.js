import { error } from '@sveltejs/kit';
import { requireCard, requireList, requireUser } from '#lib/server/access.js';
import { MAX_HTML_LENGTH, optionalPosition, optionalText, requiredText } from '#lib/server/form.js';
import { escapeHtml } from '#lib/server/html.js';
import prisma from '#lib/server/prisma.js';
import { deleteFile } from '#lib/server/storage.js';

/** @type {import('./$types').RequestHandler} */
export async function DELETE({ params, locals }) {
  const { id: cardId } = await requireCard(locals, params.id);
  const attachments = await prisma.attachment.findMany({ where: { cardId } });

  await prisma.$transaction([
    prisma.action.deleteMany({ where: { cardId } }),
    prisma.comment.deleteMany({ where: { cardId } }),
    prisma.attachment.deleteMany({ where: { cardId } }),
    prisma.checkItem.deleteMany({ where: { checkList: { cardId } } }),
    prisma.checkList.deleteMany({ where: { cardId } }),
    prisma.card.delete({ where: { id: cardId } })
  ]);
  await Promise.all(attachments.map(({ url }) => deleteFile(url)));

  return Response.json({ success: true });
}

/** @type {import('./$types').RequestHandler} */
export async function PUT({ params, request, locals }) {
  const { id: userId } = requireUser(locals);
  const card = await requireCard(locals, params.id);
  const form = await request.formData();

  /** @type {import('#lib/server/generated/prisma/client.ts').Prisma.CardUpdateInput} */
  const data = { name: optionalText(form, 'name'), pos: optionalPosition(form) };

  if (form.has('desc')) {
    data.desc = optionalText(form, 'desc', MAX_HTML_LENGTH) ?? null;
  }

  if (form.has('listId')) {
    const list = await requireList(locals, requiredText(form, 'listId'));
    if (list.boardId !== card.boardId) error(400, 'The list belongs to another board');

    if (list.id !== card.listId) {
      data.list = { connect: { id: list.id } };
      data.actions = {
        create: { type: 'moveCard', text: `<b>${escapeHtml(list.name)}</b>`, userId }
      };
    }
  }

  await prisma.card.update({ where: { id: card.id }, data });

  return Response.json({ success: true });
}

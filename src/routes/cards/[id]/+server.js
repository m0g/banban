import { error } from '@sveltejs/kit';
import { requireCard, requireList, requireUser } from '#lib/server/access.js';
import { publish } from '#lib/server/events.js';
import {
  MAX_HTML_LENGTH,
  optionalAfter,
  optionalText,
  requiredInteger,
  requiredText
} from '#lib/server/form.js';
import { escapeHtml } from '#lib/server/html.js';
import prisma from '#lib/server/prisma.js';
import { placeCard } from '#lib/server/positions.js';
import { deleteFile } from '#lib/server/storage.js';

/** @type {import('./$types').RequestHandler} */
export async function DELETE({ params, locals }) {
  const { id: cardId, boardId } = await requireCard(locals, params.id);
  const attachments = await prisma.attachment.findMany({ where: { cardId } });

  await prisma.$transaction([
    prisma.action.deleteMany({ where: { cardId } }),
    prisma.comment.deleteMany({ where: { cardId } }),
    prisma.attachment.deleteMany({ where: { cardId } }),
    prisma.checkItem.deleteMany({ where: { checkList: { cardId } } }),
    prisma.checkList.deleteMany({ where: { cardId } }),
    prisma.card.delete({ where: { id: cardId } })
  ]);
  publish(boardId, { deletedCardId: cardId });
  await Promise.all(attachments.map(({ url }) => deleteFile(url)));

  return Response.json({ success: true });
}

/** @type {import('./$types').RequestHandler} */
export async function PUT({ params, request, locals }) {
  const { id: userId } = requireUser(locals);
  const card = await requireCard(locals, params.id);
  const form = await request.formData();

  /** @type {import('#lib/server/generated/prisma/client.ts').Prisma.CardUpdateInput} */
  const data = { name: optionalText(form, 'name') };
  const after = optionalAfter(form);
  let listId = card.listId;

  const description = form.has('desc') && {
    desc: optionalText(form, 'desc', MAX_HTML_LENGTH) ?? null,
    // The version that was edited
    descVersion: requiredInteger(form, 'descVersion')
  };

  if (form.has('listId')) {
    const list = await requireList(locals, requiredText(form, 'listId'));
    if (list.boardId !== card.boardId) error(400, 'The list belongs to another board');

    if (list.id !== card.listId) {
      listId = list.id;
      data.list = { connect: { id: list.id } };
      data.actions = {
        create: { type: 'moveCard', text: `<b>${escapeHtml(list.name)}</b>`, userId }
      };
    }
  }

  await prisma.$transaction(async (tx) => {
    if (description) {
      const { desc, descVersion } = description;
      const { count } = await tx.card.updateMany({
        where: { id: card.id, descVersion },
        data: { desc, descVersion: { increment: 1 } }
      });
      if (count === 0) error(409, 'The description was changed by someone else');
    }

    if (listId && (after !== undefined || listId !== card.listId)) {
      data.pos = await placeCard(tx, listId, { cardId: card.id, after });
    }
    await tx.card.update({ where: { id: card.id }, data });
  });

  publish(card.boardId);

  return Response.json({ success: true });
}

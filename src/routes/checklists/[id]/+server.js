import { requireCheckList, requireUser } from '#lib/server/access.js';
import { requiredText } from '#lib/server/form.js';
import { escapeHtml } from '#lib/server/html.js';
import prisma from '#lib/server/prisma.js';

/** @type {import('./$types').RequestHandler} */
export async function DELETE({ params, locals }) {
  const { id: userId } = requireUser(locals);
  const { id, name, cardId } = await requireCheckList(locals, params.id);

  await prisma.$transaction([
    prisma.checkItem.deleteMany({ where: { checkListId: id } }),
    prisma.checkList.delete({ where: { id } }),
    prisma.action.create({
      data: {
        type: 'deleteCheckListFromCard',
        text: `removed <b>${escapeHtml(name)}</b> from this card`,
        cardId,
        userId
      }
    })
  ]);

  return Response.json({ success: true });
}

/** @type {import('./$types').RequestHandler} */
export async function PUT({ params, request, locals }) {
  const { id } = await requireCheckList(locals, params.id);
  const name = requiredText(await request.formData(), 'name');

  await prisma.checkList.update({ where: { id }, data: { name } });

  return Response.json({ success: true });
}

import { requireList } from '#lib/server/access.js';
import { publish } from '#lib/server/events.js';
import { optionalAfter, optionalText } from '#lib/server/form.js';
import prisma from '#lib/server/prisma.js';
import { placeList } from '#lib/server/positions.js';

/** @type {import('./$types').RequestHandler} */
export async function PUT({ params, request, locals }) {
  const list = await requireList(locals, params.id);
  const form = await request.formData();

  const name = optionalText(form, 'name');
  const after = optionalAfter(form);

  await prisma.$transaction(async (tx) => {
    const pos =
      after !== undefined && list.boardId
        ? await placeList(tx, list.boardId, { listId: list.id, after })
        : undefined;
    await tx.list.update({ where: { id: list.id }, data: { name, pos } });
  });

  publish(list.boardId);
  return Response.json({ success: true });
}

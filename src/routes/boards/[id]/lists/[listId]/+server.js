import { error } from '@sveltejs/kit';
import { requireList } from '#lib/server/access.js';
import { publish } from '#lib/server/events.js';
import prisma from '#lib/server/prisma.js';

/** @type {import('./$types').RequestHandler} */
export async function DELETE({ params, locals }) {
  const list = await requireList(locals, params.listId);
  if (list.boardId !== params.id) error(404, 'Not found');

  // The condition is part of the query so that a card added meanwhile is not orphaned
  const { count } = await prisma.list.deleteMany({ where: { id: list.id, cards: { none: {} } } });
  if (count === 0) error(409, 'Only empty lists can be deleted');

  publish(list.boardId);
  return Response.json({ success: true });
}

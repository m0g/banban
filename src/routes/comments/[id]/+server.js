import { requireOwnComment } from '#lib/server/access.js';
import { publish } from '#lib/server/events.js';
import prisma from '#lib/server/prisma.js';

/** @type {import('./$types').RequestHandler} */
export async function DELETE({ params, locals }) {
  const { id, boardId } = await requireOwnComment(locals, params.id);

  await prisma.comment.delete({ where: { id } });

  publish(boardId);
  return Response.json({ success: true });
}

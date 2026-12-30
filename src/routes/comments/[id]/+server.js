import { requireOwnComment } from '#lib/server/access.js';
import prisma from '#lib/server/prisma.js';

/** @type {import('./$types').RequestHandler} */
export async function DELETE({ params, locals }) {
  const { id } = await requireOwnComment(locals, params.id);

  await prisma.comment.delete({ where: { id } });

  return Response.json({ success: true });
}

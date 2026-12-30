import { requireBoard } from '#lib/server/access.js';
import { requiredText } from '#lib/server/form.js';
import prisma from '#lib/server/prisma.js';

// Share the board with more users
/** @type {import('./$types').RequestHandler} */
export async function PUT({ params, request, locals }) {
  const board = await requireBoard(locals, params.id);
  const userIds = requiredText(await request.formData(), 'user_ids', 10_000).split(',');

  const users = await prisma.user.findMany({
    where: { id: { in: userIds } },
    select: { id: true }
  });
  await prisma.board.update({ where: { id: board.id }, data: { users: { connect: users } } });

  return Response.json({ success: true });
}

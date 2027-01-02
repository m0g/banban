import { requireBoard } from '#lib/server/access.js';
import { publish } from '#lib/server/events.js';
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

  publish(board.id);
  return Response.json({ success: true });
}

import { requireCard, requireUser } from '#lib/server/access.js';
import { publish } from '#lib/server/events.js';
import { MAX_HTML_LENGTH, requiredText } from '#lib/server/form.js';
import prisma from '#lib/server/prisma.js';

/** @type {import('./$types').RequestHandler} */
export async function POST({ request, locals }) {
  const { id: userId } = requireUser(locals);
  const form = await request.formData();
  const text = requiredText(form, 'text', MAX_HTML_LENGTH);
  const { id: cardId, boardId } = await requireCard(locals, requiredText(form, 'cardId'));

  await prisma.$transaction(async (tx) => {
    const { id: commentId } = await tx.comment.create({ data: { text, cardId, userId } });
    await tx.action.create({ data: { type: 'commentCard', commentId, cardId, userId } });
  });

  publish(boardId);
  return Response.json({ success: true });
}

import { redirect } from '@sveltejs/kit';
import { requireCard, requireUser } from '#lib/server/access.js';
import { publish } from '#lib/server/events.js';
import { requiredText } from '#lib/server/form.js';
import prisma from '#lib/server/prisma.js';

/** @satisfies {import('./$types').Actions} */
export const actions = {
  default: async ({ request, locals }) => {
    const { id: userId } = requireUser(locals);
    const form = await request.formData();
    const name = requiredText(form, 'name');
    const { id: cardId, boardId } = await requireCard(locals, requiredText(form, 'cardId'));

    await prisma.$transaction(async (tx) => {
      const { id: checkListId } = await tx.checkList.create({ data: { name, cardId, userId } });
      await tx.action.create({ data: { type: 'addCheckListToCard', checkListId, cardId, userId } });
    });

    publish(boardId);
    redirect(303, `/cards/${cardId}`);
  }
};

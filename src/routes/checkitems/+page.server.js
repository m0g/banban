import { redirect } from '@sveltejs/kit';
import { requireCheckList, requireUser } from '#lib/server/access.js';
import { publish } from '#lib/server/events.js';
import { requiredText } from '#lib/server/form.js';
import prisma from '#lib/server/prisma.js';

/** @satisfies {import('./$types').Actions} */
export const actions = {
  default: async ({ request, locals }) => {
    const { id: userId } = requireUser(locals);
    const form = await request.formData();
    const name = requiredText(form, 'name');
    const checkList = await requireCheckList(locals, requiredText(form, 'checkListId'));

    await prisma.checkItem.create({
      data: { name, state: 'incomplete', checkListId: checkList.id, userId }
    });

    publish(checkList.boardId);
    redirect(303, `/cards/${checkList.cardId}`);
  }
};

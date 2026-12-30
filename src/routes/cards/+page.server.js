import { error, redirect } from '@sveltejs/kit';
import { requireList, requireUser } from '#lib/server/access.js';
import { optionalPosition, requiredText } from '#lib/server/form.js';
import prisma from '#lib/server/prisma.js';

/** @satisfies {import('./$types').Actions} */
export const actions = {
  default: async ({ request, locals }) => {
    const { id: userId } = requireUser(locals);
    const form = await request.formData();
    const name = requiredText(form, 'name');
    const pos = optionalPosition(form);
    const { id: listId, boardId } = await requireList(locals, requiredText(form, 'listId'));
    if (!boardId) error(404, 'Not found');

    await prisma.card.create({
      data: {
        name,
        pos,
        list: { connect: { id: listId } },
        board: { connect: { id: boardId } },
        user: { connect: { id: userId } },
        actions: { create: { type: 'createCard', userId } }
      }
    });

    redirect(303, `/boards/${boardId}`);
  }
};

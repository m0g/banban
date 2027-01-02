import { error, redirect } from '@sveltejs/kit';
import { requireList, requireUser } from '#lib/server/access.js';
import { publish } from '#lib/server/events.js';
import { requiredText } from '#lib/server/form.js';
import prisma from '#lib/server/prisma.js';
import { placeCard } from '#lib/server/positions.js';

/** @satisfies {import('./$types').Actions} */
export const actions = {
  default: async ({ request, locals }) => {
    const { id: userId } = requireUser(locals);
    const form = await request.formData();
    const name = requiredText(form, 'name');
    const { id: listId, boardId } = await requireList(locals, requiredText(form, 'listId'));
    if (!boardId) error(404, 'Not found');

    await prisma.$transaction(async (tx) => {
      const pos = await placeCard(tx, listId);
      await tx.card.create({
        data: {
          name,
          pos,
          list: { connect: { id: listId } },
          board: { connect: { id: boardId } },
          user: { connect: { id: userId } },
          actions: { create: { type: 'createCard', userId } }
        }
      });
    });

    publish(boardId);
    redirect(303, `/boards/${boardId}`);
  }
};

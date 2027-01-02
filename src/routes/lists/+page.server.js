import { redirect } from '@sveltejs/kit';
import { requireBoard } from '#lib/server/access.js';
import { publish } from '#lib/server/events.js';
import { requiredText } from '#lib/server/form.js';
import prisma from '#lib/server/prisma.js';
import { placeList } from '#lib/server/positions.js';

/** @satisfies {import('./$types').Actions} */
export const actions = {
  default: async ({ request, locals }) => {
    const form = await request.formData();
    const name = requiredText(form, 'name');
    const board = await requireBoard(locals, requiredText(form, 'boardId'));

    await prisma.$transaction(async (tx) => {
      const pos = await placeList(tx, board.id);
      await tx.list.create({ data: { name, pos, boardId: board.id } });
    });

    publish(board.id);
    redirect(303, `/boards/${board.id}`);
  }
};

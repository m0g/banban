import { redirect } from '@sveltejs/kit';
import { requireBoard } from '#lib/server/access.js';
import { optionalPosition, requiredText } from '#lib/server/form.js';
import prisma from '#lib/server/prisma.js';

/** @satisfies {import('./$types').Actions} */
export const actions = {
  default: async ({ request, locals }) => {
    const form = await request.formData();
    const name = requiredText(form, 'name');
    const pos = optionalPosition(form);
    const board = await requireBoard(locals, requiredText(form, 'boardId'));

    await prisma.list.create({ data: { name, pos, boardId: board.id } });

    redirect(303, `/boards/${board.id}`);
  }
};

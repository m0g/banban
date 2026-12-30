import { redirect } from '@sveltejs/kit';
import { requireUser } from '#lib/server/access.js';
import { requiredText } from '#lib/server/form.js';
import prisma from '#lib/server/prisma.js';

/** @type {import('./$types').PageServerLoad} */
export const load = async ({ locals }) => ({
  boards: await prisma.board.findMany({
    where: { users: { some: { id: requireUser(locals).id } } },
    select: { id: true, name: true }
  })
});

/** @satisfies {import('./$types').Actions} */
export const actions = {
  default: async ({ request, locals }) => {
    const user = requireUser(locals);
    const name = requiredText(await request.formData(), 'name');

    await prisma.board.create({ data: { name, users: { connect: { id: user.id } } } });

    redirect(303, '/boards');
  }
};

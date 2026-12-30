import { error } from '@sveltejs/kit';
import { requireUser } from '#lib/server/access.js';
import prisma from '#lib/server/prisma.js';
import { publicUser } from '#lib/server/views.js';

/** @type {import('./$types').PageServerLoad} */
export const load = async ({ params, locals }) => {
  requireUser(locals);
  const profile = await prisma.user.findUnique({ where: { id: params.id }, select: publicUser });
  return { profile: profile ?? error(404, 'Not found') };
};

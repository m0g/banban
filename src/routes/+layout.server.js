import prisma from '#lib/server/prisma.js';

/** @type {import('./$types').LayoutServerLoad} */
export async function load({ locals }) {
  if (!locals.user) return { user: null };

  const user = await prisma.user.findUnique({
    where: { id: locals.user.id },
    select: {
      id: true,
      name: true,
      email: true,
      avatar: true,
      boards: { select: { id: true, name: true } }
    }
  });

  return { user };
}

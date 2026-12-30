import { requireList } from '#lib/server/access.js';
import { optionalPosition, optionalText } from '#lib/server/form.js';
import prisma from '#lib/server/prisma.js';

/** @type {import('./$types').RequestHandler} */
export async function PUT({ params, request, locals }) {
  const list = await requireList(locals, params.id);
  const form = await request.formData();

  await prisma.list.update({
    where: { id: list.id },
    data: { name: optionalText(form, 'name'), pos: optionalPosition(form) }
  });

  return Response.json({ success: true });
}

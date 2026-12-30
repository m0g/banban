import { error } from '@sveltejs/kit';
import { requireCheckItem } from '#lib/server/access.js';
import { optionalText } from '#lib/server/form.js';
import prisma from '#lib/server/prisma.js';

/** @type {import('./$types').RequestHandler} */
export async function DELETE({ params, locals }) {
  const { id } = await requireCheckItem(locals, params.id);

  await prisma.checkItem.delete({ where: { id } });

  return Response.json({ success: true });
}

/** @type {import('./$types').RequestHandler} */
export async function PUT({ params, request, locals }) {
  const { id } = await requireCheckItem(locals, params.id);
  const form = await request.formData();
  const name = optionalText(form, 'name');
  const state = optionalText(form, 'state');
  if (state && !['complete', 'incomplete'].includes(state)) error(400, 'Invalid state');

  await prisma.checkItem.update({ where: { id }, data: { name, state } });

  return Response.json({ success: true });
}

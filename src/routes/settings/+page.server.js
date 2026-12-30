import { error, fail, redirect } from '@sveltejs/kit';
import sharp from 'sharp';
import { requireUser } from '#lib/server/access.js';
import { requiredText } from '#lib/server/form.js';
import prisma from '#lib/server/prisma.js';
import { deleteFile, saveFile } from '#lib/server/storage.js';

/** @type {import('./$types').PageServerLoad} */
export const load = async ({ parent }) => {
  const { user } = await parent();
  return { user: user ?? error(401, 'Unauthorized') };
};

/** @satisfies {import('./$types').Actions} */
export const actions = {
  name: async ({ request, locals }) => {
    const { id } = requireUser(locals);
    const name = requiredText(await request.formData(), 'name');

    await prisma.user.update({ where: { id }, data: { name } });
  },

  avatar: async ({ request, locals }) => {
    const { id } = requireUser(locals);
    const file = (await request.formData()).get('file');
    if (!(file instanceof File)) return fail(400, { message: 'Missing file' });

    let image;
    try {
      image = await sharp(Buffer.from(await file.arrayBuffer()), { limitInputPixels: 50_000_000 })
        .autoOrient()
        .resize(512, 512, { fit: 'cover', withoutEnlargement: true })
        .webp()
        .toBuffer();
    } catch {
      return fail(400, { message: 'This file is not a supported image' });
    }

    const previous = await prisma.user.findUnique({ where: { id }, select: { avatar: true } });
    const avatar = await saveFile(image, '.webp');
    await prisma.user.update({ where: { id }, data: { avatar } });
    await deleteFile(previous?.avatar);

    redirect(303, '/settings');
  }
};

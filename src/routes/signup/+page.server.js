import { fail, redirect } from '@sveltejs/kit';
import { hashPassword, MAX_PASSWORD_LENGTH, MIN_PASSWORD_LENGTH } from '#lib/server/password.js';
import prisma from '#lib/server/prisma.js';
import { createRateLimiter } from '#lib/server/rate-limit.js';
import { createSession } from '#lib/server/session.js';

const signupsPerAddress = createRateLimiter({ limit: 10, windowMs: 60 * 60 * 1000 });
const disabled = process.env.DISABLE_SIGNUP === 'true';

/** @type {import('./$types').PageServerLoad} */
export const load = ({ locals }) => {
  if (locals.user) redirect(303, '/');
  return { disabled };
};

/** @satisfies {import('./$types').Actions} */
export const actions = {
  default: async ({ request, cookies, getClientAddress }) => {
    if (disabled) return fail(403, { message: 'Sign-up is disabled' });

    const form = await request.formData();
    const email = String(form.get('email') ?? '').trim();
    const name = String(form.get('name') ?? '').trim();
    const password = form.get('password');

    if (!name || name.length > 255) {
      return fail(400, { message: 'Please enter your name' });
    }
    if (!/^[^\s@]+@[^\s@]+$/.test(email) || email.length > 255) {
      return fail(400, { message: 'Please enter a valid email' });
    }
    if (
      typeof password !== 'string' ||
      password.length < MIN_PASSWORD_LENGTH ||
      password.length > MAX_PASSWORD_LENGTH
    ) {
      return fail(400, {
        message: `The password must have at least ${MIN_PASSWORD_LENGTH} characters`
      });
    }
    if (!signupsPerAddress.consume(getClientAddress())) {
      return fail(429, { message: 'Too many attempts, please try again later' });
    }

    if (await prisma.user.findUnique({ where: { email }, select: { id: true } })) {
      return fail(400, { message: 'This email cannot be used' });
    }

    const user = await prisma.user.create({
      data: { email, name, password: await hashPassword(password) }
    });

    await createSession(cookies, user.id);
    redirect(303, '/');
  }
};

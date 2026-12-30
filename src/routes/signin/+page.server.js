import { fail, redirect } from '@sveltejs/kit';
import { MAX_PASSWORD_LENGTH, verifyPassword } from '#lib/server/password.js';
import prisma from '#lib/server/prisma.js';
import { createRateLimiter } from '#lib/server/rate-limit.js';
import { createSession } from '#lib/server/session.js';

const windowMs = 15 * 60 * 1000;
const attemptsPerAccount = createRateLimiter({ limit: 10, windowMs });
const attemptsPerAddress = createRateLimiter({ limit: 50, windowMs });

/** @type {import('./$types').PageServerLoad} */
export const load = ({ locals }) => {
  if (locals.user) redirect(303, '/');
};

/** @satisfies {import('./$types').Actions} */
export const actions = {
  default: async ({ request, cookies, getClientAddress }) => {
    const form = await request.formData();
    const email = form.get('email');
    const password = form.get('password');

    if (
      typeof email !== 'string' ||
      typeof password !== 'string' ||
      password.length > MAX_PASSWORD_LENGTH
    ) {
      return fail(400, { message: 'Incorrect email or password' });
    }

    const address = getClientAddress();
    const account = `${address} ${email.toLowerCase().slice(0, 255)}`;
    if (!attemptsPerAddress.consume(address) || !attemptsPerAccount.consume(account)) {
      return fail(429, { message: 'Too many attempts, please try again later' });
    }

    const user = await prisma.user.findUnique({ where: { email: email.trim() } });
    const valid = await verifyPassword(user?.password, password);
    if (!user || !valid) {
      return fail(400, { message: 'Incorrect email or password' });
    }

    attemptsPerAccount.reset(account);
    await createSession(cookies, user.id);
    redirect(303, '/');
  }
};

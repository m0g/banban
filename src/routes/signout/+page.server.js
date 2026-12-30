import { redirect } from '@sveltejs/kit';
import { deleteSession } from '#lib/server/session.js';

/** @satisfies {import('./$types').Actions} */
export const actions = {
  default: async ({ cookies, locals }) => {
    if (locals.sessionId) await deleteSession(cookies, locals.sessionId);
    redirect(303, '/signin');
  }
};

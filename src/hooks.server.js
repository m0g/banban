import { error, redirect } from '@sveltejs/kit';
import { validateSession } from '#lib/server/session.js';

// Everything else requires a session
const PUBLIC_ROUTES = new Set(['/signin', '/signup', '/healthz']);

/** @type {import('@sveltejs/kit/hooks').Handle} */
export async function handle({ event, resolve }) {
  Object.assign(event.locals, await validateSession(event.cookies));

  const { id } = event.route;
  if (!event.locals.user && id !== null && !PUBLIC_ROUTES.has(id)) {
    if (event.request.method === 'GET') redirect(303, '/signin');
    error(401, 'Unauthorized');
  }

  const response = await resolve(event);

  response.headers.set('X-Content-Type-Options', 'nosniff');
  response.headers.set('X-Frame-Options', 'DENY');
  response.headers.set('Referrer-Policy', 'same-origin');
  if (event.url.protocol === 'https:') {
    response.headers.set('Strict-Transport-Security', 'max-age=31536000');
  }

  return response;
}

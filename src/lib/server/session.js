import { createHash, randomBytes } from 'node:crypto';
import { dev } from '$app/env';
import prisma from './prisma.js';

/** @typedef {{ id: string }} SessionUser */

const COOKIE = 'banban_session';
const DAY_MS = 24 * 60 * 60 * 1000;
const LIFETIME_MS = 30 * DAY_MS;

// Only a hash of the token is stored, so a leaked database does not leak usable sessions
const hash = (/** @type {string} */ token) => createHash('sha256').update(token).digest('hex');

/**
 * @param {import('@sveltejs/kit').Cookies} cookies
 * @param {string} token
 * @param {Date} expires
 */
function setCookie(cookies, token, expires) {
  cookies.set(COOKIE, token, { path: '/', httpOnly: true, sameSite: 'lax', secure: !dev, expires });
}

/**
 * @param {import('@sveltejs/kit').Cookies} cookies
 * @param {string} userId
 */
export async function createSession(cookies, userId) {
  const token = randomBytes(32).toString('base64url');
  const expiresAt = new Date(Date.now() + LIFETIME_MS);

  await prisma.session.deleteMany({ where: { expiresAt: { lt: new Date() } } });
  await prisma.session.create({ data: { id: hash(token), userId, expiresAt } });
  setCookie(cookies, token, expiresAt);
}

/**
 * Resolves the session cookie, extending sessions that are past half of their lifetime.
 * @param {import('@sveltejs/kit').Cookies} cookies
 * @returns {Promise<{ user: SessionUser | null, sessionId: string | null }>}
 */
export async function validateSession(cookies) {
  const token = cookies.get(COOKIE);
  if (!token) return { user: null, sessionId: null };

  const id = hash(token);
  const session = await prisma.session.findUnique({ where: { id } });

  if (!session || session.expiresAt <= new Date()) {
    cookies.delete(COOKIE, { path: '/' });
    return { user: null, sessionId: null };
  }

  if (session.expiresAt.getTime() - Date.now() < LIFETIME_MS / 2) {
    const expiresAt = new Date(Date.now() + LIFETIME_MS);
    await prisma.session.updateMany({ where: { id }, data: { expiresAt } });
    setCookie(cookies, token, expiresAt);
  }

  return { user: { id: session.userId }, sessionId: id };
}

/**
 * @param {import('@sveltejs/kit').Cookies} cookies
 * @param {string} sessionId
 */
export async function deleteSession(cookies, sessionId) {
  await prisma.session.deleteMany({ where: { id: sessionId } });
  cookies.delete(COOKIE, { path: '/' });
}

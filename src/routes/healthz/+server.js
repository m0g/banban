import prisma from '#lib/server/prisma.js';

/** @type {import('./$types').RequestHandler} */
export async function GET() {
  await prisma.$queryRaw`SELECT 1`;
  return new Response('ok');
}

import { getBoardView, getCardView } from '#lib/server/views.js';

/** @type {import('./$types').PageServerLoad} */
export const load = async ({ params, locals }) => {
  const card = await getCardView(locals, params.id);
  return { card, ...(await getBoardView(locals, card.boardId)) };
};

import { requireBoard, requireUser } from '#lib/server/access.js';
import { subscribe } from '#lib/server/events.js';

/** @type {import('./$types').RequestHandler} */
export async function GET({ params, locals }) {
  const { id: userId } = requireUser(locals);
  const board = await requireBoard(locals, params.id);

  return subscribe(board.id, userId);
}

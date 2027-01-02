// Positions are computed here rather than in the browser, whose data may be outdated: two people
// dropping something in the same place must not end up with the same position.

/** @typedef {import('./generated/prisma/client.ts').Prisma.TransactionClient} Transaction */

const STEP = 32;

/** The order everything with a position is displayed in: ids settle equal positions. */
export const byPosition = /** @type {const} */ ([{ pos: 'asc' }, { id: 'asc' }]);

/**
 * @param {{ id: string, pos: number }[]} siblings sorted, without the item to place
 * @param {string | null | undefined} after id of the item to follow, null to be first. Goes to the
 *   end when it is undefined, or when that item is gone.
 * @returns {{ pos: number, moved: { id: string, pos: number }[] }} `moved` has the siblings that need
 *   a new position to make room
 */
function place(siblings, after) {
  const anchor = siblings.findIndex(({ id }) => id === after);
  const index = after === null ? 0 : anchor === -1 ? siblings.length : anchor + 1;

  const previous = siblings[index - 1]?.pos;
  const next = siblings[index]?.pos;
  if (next === undefined) return { pos: (previous ?? 0) + STEP, moved: [] };

  const pos = previous === undefined ? next - STEP : (previous + next) / 2;
  if (pos < next && (previous === undefined || pos > previous)) return { pos, moved: [] };

  return {
    pos: (index + 1) * STEP,
    moved: siblings.map(({ id }, i) => ({ id, pos: (i < index ? i + 1 : i + 2) * STEP }))
  };
}

/**
 * Finds the position of a card, making room for it if needed.
 * @param {Transaction} tx
 * @param {string} listId
 * @param {{ cardId?: string, after?: string | null }} [options]
 */
export async function placeCard(tx, listId, { cardId, after } = {}) {
  const siblings = await tx.card.findMany({
    where: { listId, id: { not: cardId } },
    orderBy: [...byPosition],
    select: { id: true, pos: true }
  });
  const { pos, moved } = place(siblings, after);
  for (const { id, pos } of moved) await tx.card.update({ where: { id }, data: { pos } });
  return pos;
}

/**
 * Finds the position of a list, making room for it if needed.
 * @param {Transaction} tx
 * @param {string} boardId
 * @param {{ listId?: string, after?: string | null }} [options]
 */
export async function placeList(tx, boardId, { listId, after } = {}) {
  const siblings = await tx.list.findMany({
    where: { boardId, id: { not: listId } },
    orderBy: [...byPosition],
    select: { id: true, pos: true }
  });
  const { pos, moved } = place(siblings, after);
  for (const { id, pos } of moved) await tx.list.update({ where: { id }, data: { pos } });
  return pos;
}

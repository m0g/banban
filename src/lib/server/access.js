import { error } from '@sveltejs/kit';
import prisma from './prisma.js';

// Every board resource is looked up together with the membership of the current user.
// Resources of other boards answer 404, which does not reveal that they exist.

/** @param {App.Locals} locals */
export function requireUser(locals) {
  if (!locals.user) error(401, 'Unauthorized');
  return locals.user;
}

/** @param {App.Locals} locals */
const membership = (locals) => ({ users: { some: { id: requireUser(locals).id } } });

/**
 * @template T
 * @param {T | null} resource
 */
function found(resource) {
  if (!resource) error(404, 'Not found');
  return resource;
}

/** @param {App.Locals} locals @param {string} id */
export const requireBoard = async (locals, id) =>
  found(await prisma.board.findFirst({ where: { id, ...membership(locals) } }));

/** @param {App.Locals} locals @param {string} id */
export const requireList = async (locals, id) =>
  found(await prisma.list.findFirst({ where: { id, board: membership(locals) } }));

/** @param {App.Locals} locals @param {string} id */
export const requireCard = async (locals, id) =>
  found(await prisma.card.findFirst({ where: { id, board: membership(locals) } }));

// What belongs to a card also comes with the id of its board, to publish changes
const card = { select: { boardId: true } };

/** @param {App.Locals} locals @param {string} id */
export async function requireCheckList(locals, id) {
  const checkList = found(
    await prisma.checkList.findFirst({
      where: { id, card: { board: membership(locals) } },
      include: { card }
    })
  );
  return { ...checkList, boardId: checkList.card?.boardId };
}

/** @param {App.Locals} locals @param {string} id */
export async function requireCheckItem(locals, id) {
  const checkItem = found(
    await prisma.checkItem.findFirst({
      where: { id, checkList: { card: { board: membership(locals) } } },
      include: { checkList: { select: { card } } }
    })
  );
  return { ...checkItem, boardId: checkItem.checkList?.card?.boardId };
}

/** @param {App.Locals} locals @param {{ id: string } | { url: string }} where */
export async function requireAttachment(locals, where) {
  const attachment = found(
    await prisma.attachment.findFirst({
      where: { ...where, card: { board: membership(locals) } },
      include: { card }
    })
  );
  return { ...attachment, boardId: attachment.card?.boardId };
}

/**
 * Comments can only be changed by their author.
 * @param {App.Locals} locals @param {string} id
 */
export async function requireOwnComment(locals, id) {
  const comment = found(
    await prisma.comment.findFirst({
      where: { id, userId: requireUser(locals).id, card: { board: membership(locals) } },
      include: { card }
    })
  );
  return { ...comment, boardId: comment.card?.boardId };
}

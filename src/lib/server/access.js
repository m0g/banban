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

/** @param {App.Locals} locals @param {string} id */
export const requireCheckList = async (locals, id) =>
  found(await prisma.checkList.findFirst({ where: { id, card: { board: membership(locals) } } }));

/** @param {App.Locals} locals @param {string} id */
export const requireCheckItem = async (locals, id) =>
  found(
    await prisma.checkItem.findFirst({
      where: { id, checkList: { card: { board: membership(locals) } } }
    })
  );

/** @param {App.Locals} locals @param {{ id: string } | { url: string }} where */
export const requireAttachment = async (locals, where) =>
  found(
    await prisma.attachment.findFirst({ where: { ...where, card: { board: membership(locals) } } })
  );

/**
 * Comments can only be changed by their author.
 * @param {App.Locals} locals @param {string} id
 */
export const requireOwnComment = async (locals, id) =>
  found(
    await prisma.comment.findFirst({
      where: { id, userId: requireUser(locals).id, card: { board: membership(locals) } }
    })
  );

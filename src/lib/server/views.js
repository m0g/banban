import { error } from '@sveltejs/kit';
import { requireBoard, requireCard } from './access.js';
import { sanitize } from './html.js';
import { byPosition } from './positions.js';
import prisma from './prisma.js';

/** The only user fields that other users may see. */
export const publicUser = /** @type {const} */ ({ id: true, name: true, avatar: true });

/**
 * A board with everything its page displays, if the current user is a member of it.
 * @param {App.Locals} locals
 * @param {string} id
 */
export async function getBoardView(locals, id) {
  await requireBoard(locals, id);

  const [board, users] = await Promise.all([
    prisma.board.findUniqueOrThrow({
      where: { id },
      select: {
        id: true,
        name: true,
        users: { select: publicUser },
        lists: {
          orderBy: [...byPosition],
          select: {
            id: true,
            name: true,
            cards: {
              orderBy: [...byPosition],
              select: {
                id: true,
                name: true,
                desc: true,
                checklists: { select: { checkItems: { select: { state: true } } } },
                _count: { select: { attachments: true, comments: true } }
              }
            }
          }
        }
      }
    }),
    prisma.user.findMany({ select: publicUser, orderBy: { name: 'asc' } })
  ]);

  const lists = board.lists.map((list) => ({
    ...list,
    cards: list.cards.map(({ desc, ...card }) => ({ ...card, hasDesc: !!desc }))
  }));

  return { board: { ...board, lists }, users };
}

/**
 * A card with everything its modal displays, if the current user is a member of its board.
 * @param {App.Locals} locals
 * @param {string} id
 */
export async function getCardView(locals, id) {
  const { boardId } = await requireCard(locals, id);
  if (!boardId) error(404, 'Not found');

  const card = await prisma.card.findUniqueOrThrow({
    where: { id },
    select: {
      id: true,
      name: true,
      desc: true,
      descVersion: true,
      list: { select: { id: true, name: true } },
      attachments: { select: { id: true, url: true, filename: true } },
      checklists: {
        orderBy: { date: 'asc' },
        select: {
          id: true,
          name: true,
          checkItems: { orderBy: { date: 'asc' }, select: { id: true, name: true, state: true } }
        }
      },
      actions: {
        orderBy: { date: 'desc' },
        select: {
          id: true,
          type: true,
          text: true,
          date: true,
          user: { select: publicUser },
          attachment: { select: { filename: true } },
          checkList: { select: { name: true } },
          comment: { select: { id: true, text: true, userId: true } }
        }
      }
    }
  });

  return {
    ...card,
    boardId,
    desc: sanitize(card.desc),
    actions: card.actions.map((action) => ({
      ...action,
      text: sanitize(action.text),
      comment: action.comment && { ...action.comment, text: sanitize(action.comment.text) }
    }))
  };
}

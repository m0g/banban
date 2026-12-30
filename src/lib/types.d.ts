import type { getBoardView, getCardView } from './server/views.js';

type BoardView = Awaited<ReturnType<typeof getBoardView>>;

export type BoardData = BoardView['board'];
export type PublicUser = BoardView['users'][number];
export type ListData = BoardData['lists'][number];
export type CardSummary = ListData['cards'][number];

export type CardData = Awaited<ReturnType<typeof getCardView>>;
export type ActionData = CardData['actions'][number];
export type AttachmentData = CardData['attachments'][number];
export type CheckListData = CardData['checklists'][number];
export type CheckItemData = CheckListData['checkItems'][number];

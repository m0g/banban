<script>
  import { fromAction } from 'svelte/attachments';
  import { setContext } from 'svelte';
  import { dndzone, TRIGGERS } from 'svelte-dnd-action';
  import { refresh, send } from '#lib/api.js';
  import { hueOf, TOUCH_DRAG_DELAY_MS } from '#lib/helpers.js';
  import { live } from '#lib/live.svelte.js';
  import AvatarStack from './AvatarStack.svelte';
  import CardModal from './CardModal.svelte';
  import Header from './Header.svelte';
  import List from './List.svelte';
  import NewList from './NewList.svelte';
  import ShareBoardModal from './ShareBoardModal.svelte';

  /**
   * @typedef {import('#lib/types.d.ts').ListData} ListData
   * @typedef {import('#lib/types.d.ts').CardSummary} CardSummary
   */

  /**
   * @type {{
   *   board: import('#lib/types.d.ts').BoardData,
   *   users: import('#lib/types.d.ts').PublicUser[],
   *   card?: import('#lib/types.d.ts').CardData,
   *   user?: import('#lib/types.d.ts').PublicUser | null
   * }}
   */
  let { board, users, card, user } = $props();

  const flipDurationMs = 200;

  // What is being dragged, until it is saved: changes made by others meanwhile are displayed after
  let draggedLists = $state.raw(/** @type {ListData[] | null} */ (null));
  const lists = $derived(draggedLists ?? board.lists);

  // Scroll snapping would fight the scrolling of svelte-dnd-action near the edges
  let dragging = $state(false);

  // Which "new list" or "new card" form is open
  const ui = $state({ /** @type {string | null} */ openForm: null });
  setContext('ui', ui);

  /** @param {Event} e */
  function cancel(e) {
    e.preventDefault();
    e.stopPropagation();
  }

  /**
   * On touch screens, svelte-dnd-action emits a click on top of the one of the browser.
   * @param {MouseEvent} e
   */
  function ignoreEmittedClick(e) {
    if (!e.isTrusted) cancel(e);
  }

  /**
   * A touch that picks something up is also a long press, which opens a menu on Android, and a
   * click when it is released in place.
   * @param {Event} e
   */
  function ignoreWhileDragging(e) {
    if (dragging) cancel(e);
  }

  let pendingMoves = 0;
  /** @type {Promise<unknown>} */
  let lastMove = Promise.resolve();

  /** Saves moves in the order they were made. @param {string} url @param {Record<string, string>} fields */
  async function saveMove(url, fields) {
    pendingMoves++;
    lastMove = lastMove.then(() => send('PUT', url, fields));
    await lastMove;
    await refresh().catch(() => {});
    pendingMoves--;
    showLatest();
  }

  /** Goes back to the saved lists, unless there are moves left to save. */
  function showLatest() {
    if (!dragging && pendingMoves === 0) draggedLists = null;
  }

  /**
   * Dragging with the keyboard saves each step, then ends without anything to save.
   * @param {CustomEvent<import('svelte-dnd-action').DndEvent>} e
   */
  function hasStopped(e) {
    dragging = e.detail.info.trigger !== TRIGGERS.DRAG_STOPPED;
    if (!dragging) showLatest();
    return !dragging;
  }

  /** @param {CustomEvent<import('svelte-dnd-action').DndEvent<ListData>>} e */
  function onListsConsider(e) {
    if (!hasStopped(e)) draggedLists = e.detail.items;
  }

  /** @param {CustomEvent<import('svelte-dnd-action').DndEvent<ListData>>} e */
  async function onListsFinalize(e) {
    const { items, info } = e.detail;
    const index = items.findIndex(({ id }) => id === info.id);

    dragging = false;
    draggedLists = items;
    if (index !== -1) await saveMove(`/lists/${info.id}`, { after: items[index - 1]?.id ?? '' });
  }

  /**
   * @param {string} listId
   * @param {CustomEvent<import('svelte-dnd-action').DndEvent<CardSummary>>} e
   */
  function onCardsConsider(listId, e) {
    if (!hasStopped(e)) setCards(listId, e.detail.items);
  }

  /** @param {string} listId @param {CardSummary[]} cards */
  function setCards(listId, cards) {
    draggedLists = lists.map((list) => (list.id === listId ? { ...list, cards } : list));
  }

  /**
   * Fires for the list the card comes from, then for the one it is dropped in.
   * @param {string} listId
   * @param {CustomEvent<import('svelte-dnd-action').DndEvent<CardSummary>>} e
   */
  async function onCardsFinalize(listId, e) {
    const { items, info } = e.detail;
    const index = items.findIndex(({ id }) => id === info.id);

    dragging = false;
    setCards(listId, items);
    if (index === -1) return;

    await saveMove(`/cards/${info.id}`, { listId, after: items[index - 1]?.id ?? '' });
  }
</script>

<svelte:window onclickcapture={ignoreWhileDragging} oncontextmenucapture={ignoreWhileDragging} />

<main class="board-tint flex min-h-0 grow flex-col" style:--hue={hueOf(board.id)}>
  <Header name={board.name}>
    <AvatarStack users={board.users} online={live.online} />
    <ShareBoardModal {board} {users} />
  </Header>
  <div
    class={[
      'flex min-h-0 grow items-start gap-x-3 overflow-x-auto overscroll-x-contain px-4 pt-1 pb-4 sm:px-5',
      !dragging && 'max-sm:snap-x max-sm:snap-mandatory'
    ]}
    role="presentation"
    onclickcapture={ignoreEmittedClick}
  >
    <section
      class={['flex items-start gap-x-3 self-stretch', lists.length === 0 && 'hidden']}
      {@attach fromAction(dndzone, () => ({
        items: lists,
        flipDurationMs,
        type: 'lists',
        delayTouchStart: TOUCH_DRAG_DELAY_MS,
        dropTargetStyle: {}
      }))}
      onconsider={onListsConsider}
      onfinalize={onListsFinalize}
    >
      {#each lists as list (list.id)}
        <List
          {list}
          boardId={board.id}
          onCardsConsider={(e) => onCardsConsider(list.id, e)}
          onCardsFinalize={(e) => onCardsFinalize(list.id, e)}
        />
      {/each}
    </section>
    <NewList boardId={board.id} />
  </div>
</main>

{#if card && user}
  {#key card.id}
    <CardModal {card} {user} lists={board.lists} />
  {/key}
{/if}

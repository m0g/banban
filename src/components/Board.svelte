<script>
  import { fromAction } from 'svelte/attachments';
  import { onMount, setContext } from 'svelte';
  import { dndzone } from 'svelte-dnd-action';
  import { refreshAll } from '$app/navigation';
  import { send } from '#lib/api.js';
  import { hueOf, nextPosition, positionAt } from '#lib/helpers.js';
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

  // Overridden while dragging, reset whenever fresh data is loaded
  let lists = $derived(board.lists);

  // On touch screens, dragging only starts after a long press, to allow scrolling
  let isTouch = $state(false);
  let listDragEnabled = $state(false);
  let cardDragEnabled = $state(false);

  // Which "new list" or "new card" form is open
  const ui = $state({ /** @type {string | null} */ openForm: null });
  setContext('ui', ui);

  onMount(() => {
    isTouch = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
  });

  /** @param {CustomEvent<import('svelte-dnd-action').DndEvent<ListData>>} e */
  function onListsConsider(e) {
    lists = e.detail.items;
  }

  /** @param {CustomEvent<import('svelte-dnd-action').DndEvent<ListData>>} e */
  async function onListsFinalize(e) {
    const { items, info } = e.detail;
    const index = items.findIndex(({ id }) => id === info.id);

    listDragEnabled = false;
    lists = items;
    if (index === -1) return;

    const pos = positionAt(items, index);
    lists = items.with(index, { ...items[index], pos });
    if (!(await send('PUT', `/lists/${info.id}`, { pos }))) await refreshAll();
  }

  /** @param {string} listId @param {CardSummary[]} cards */
  function setCards(listId, cards) {
    lists = lists.map((list) => (list.id === listId ? { ...list, cards } : list));
  }

  /**
   * Fires for the list the card comes from, then for the one it is dropped in.
   * @param {string} listId
   * @param {CustomEvent<import('svelte-dnd-action').DndEvent<CardSummary>>} e
   */
  async function onCardsFinalize(listId, e) {
    const { items, info } = e.detail;
    const index = items.findIndex(({ id }) => id === info.id);

    cardDragEnabled = false;
    setCards(listId, items);
    if (index === -1) return;

    const pos = positionAt(items, index);
    setCards(listId, items.with(index, { ...items[index], pos }));
    if (!(await send('PUT', `/cards/${info.id}`, { pos, listId }))) await refreshAll();
  }
</script>

<main class="board-tint flex min-h-0 grow flex-col" style:--hue={hueOf(board.id)}>
  <Header name={board.name}>
    <AvatarStack users={board.users} />
    <ShareBoardModal {board} {users} />
  </Header>
  <div class="flex min-h-0 grow items-start gap-x-3 overflow-x-auto px-4 pt-1 pb-4 sm:px-5">
    <section
      class={['flex items-start gap-x-3 self-stretch', lists.length === 0 && 'hidden']}
      {@attach fromAction(dndzone, () => ({
        items: lists,
        flipDurationMs,
        type: 'lists',
        dragDisabled: isTouch && !listDragEnabled,
        dropTargetStyle: {}
      }))}
      onconsider={onListsConsider}
      onfinalize={onListsFinalize}
    >
      {#each lists as list (list.id)}
        <List
          {list}
          boardId={board.id}
          cardDragDisabled={isTouch && !cardDragEnabled}
          onCardsConsider={(e) => setCards(list.id, e.detail.items)}
          onCardsFinalize={(e) => onCardsFinalize(list.id, e)}
          onListLongPress={() => (listDragEnabled = true)}
          onCardLongPress={() => (cardDragEnabled = true)}
        />
      {/each}
    </section>
    <NewList boardId={board.id} pos={nextPosition(lists)} />
  </div>
</main>

{#if card && user}
  {#key card.id}
    <CardModal {card} {user} />
  {/key}
{/if}

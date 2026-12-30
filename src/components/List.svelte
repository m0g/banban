<script>
  import { fromAction } from 'svelte/attachments';
  import { refreshAll } from '$app/navigation';
  import { Dropdown, DropdownItem } from 'flowbite-svelte';
  import { DotsHorizontalOutline } from 'flowbite-svelte-icons';
  import { dndzone } from 'svelte-dnd-action';
  import { send } from '#lib/api.js';
  import { longpress, nextPosition } from '#lib/helpers.js';
  import Card from './Card.svelte';
  import EditableName from './EditableName.svelte';
  import NewCard from './NewCard.svelte';

  /**
   * @typedef {CustomEvent<
   *   import('svelte-dnd-action').DndEvent<import('#lib/types.d.ts').CardSummary>
   * >} CardsEvent
   */

  /**
   * @type {{
   *   list: import('#lib/types.d.ts').ListData,
   *   boardId: string,
   *   cardDragDisabled: boolean,
   *   onCardsConsider: (e: CardsEvent) => void,
   *   onCardsFinalize: (e: CardsEvent) => void,
   *   onListLongPress: () => void,
   *   onCardLongPress: () => void
   * }}
   */
  let {
    list,
    boardId,
    cardDragDisabled,
    onCardsConsider,
    onCardsFinalize,
    onListLongPress,
    onCardLongPress
  } = $props();

  const flipDurationMs = 200;

  async function deleteList() {
    await send('DELETE', `/boards/${boardId}/lists/${list.id}`);
    await refreshAll();
  }
</script>

<div
  class="relative z-1 flex max-h-full w-72 min-w-72 cursor-pointer flex-col gap-y-2 rounded-lg bg-gray-100 py-4 dark:bg-gray-700 dark:text-white"
  {@attach longpress(onListLongPress)}
>
  <div class="flex flex-row px-6">
    <EditableName name={list.name} url={`/lists/${list.id}`} placeholder="Enter list title" />
    {#if list.cards.length === 0}
      <button type="button" class="cursor-pointer" aria-label="List menu">
        <DotsHorizontalOutline class="dark:text-white" />
      </button>
      <Dropdown simple>
        <DropdownItem onclick={deleteList}>Delete</DropdownItem>
      </Dropdown>
    {/if}
  </div>
  <div
    {@attach fromAction(dndzone, () => ({
      items: list.cards,
      flipDurationMs,
      type: 'cards',
      dragDisabled: cardDragDisabled,
      dropTargetStyle: { outline: 'rgba(255, 255, 255, 0.7) solid 2px' }
    }))}
    onconsider={onCardsConsider}
    onfinalize={onCardsFinalize}
    class="flex min-h-16 flex-col gap-y-2 overflow-x-hidden overflow-y-auto px-2"
  >
    {#each list.cards as card (card.id)}
      <Card {card} onLongPress={onCardLongPress} />
    {/each}
  </div>
  <NewCard listId={list.id} pos={nextPosition(list.cards)} />
</div>

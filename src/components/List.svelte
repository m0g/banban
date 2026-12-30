<script>
  import Ellipsis from '@lucide/svelte/icons/ellipsis';
  import Trash2 from '@lucide/svelte/icons/trash-2';
  import { DropdownMenu } from 'bits-ui';
  import { fromAction } from 'svelte/attachments';
  import { refreshAll } from '$app/navigation';
  import { dndzone } from 'svelte-dnd-action';
  import { send } from '#lib/api.js';
  import { longpress, nextPosition } from '#lib/helpers.js';
  import Card from './Card.svelte';
  import EditableName from './EditableName.svelte';
  import NewCard from './NewCard.svelte';
  import { buttonClass, menuClass, menuItemClass } from './ui/styles.js';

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
  class="flex max-h-full w-72 min-w-72 cursor-grab flex-col rounded-xl border border-line bg-surface shadow-card"
  {@attach longpress(onListLongPress)}
>
  <div class="flex items-center gap-2 py-2 pr-2 pl-4">
    <EditableName
      name={list.name}
      url={`/lists/${list.id}`}
      placeholder="Enter list title"
      class="text-sm font-bold"
    />
    <span class="text-xs text-muted tabular-nums">{list.cards.length}</span>
    <DropdownMenu.Root>
      <DropdownMenu.Trigger class={buttonClass('ghost', 'icon')} aria-label="List menu">
        <Ellipsis class="size-4" />
      </DropdownMenu.Trigger>
      <DropdownMenu.Portal>
        <DropdownMenu.Content class={menuClass} align="end" sideOffset={4}>
          <DropdownMenu.Item
            class={menuItemClass}
            disabled={list.cards.length > 0}
            onSelect={deleteList}
          >
            <Trash2 class="size-4 text-muted" /> Delete list
          </DropdownMenu.Item>
          {#if list.cards.length > 0}
            <p class="px-2.5 pb-1.5 text-xs text-muted">Only empty lists can be deleted.</p>
          {/if}
        </DropdownMenu.Content>
      </DropdownMenu.Portal>
    </DropdownMenu.Root>
  </div>
  <div
    {@attach fromAction(dndzone, () => ({
      items: list.cards,
      flipDurationMs,
      type: 'cards',
      dragDisabled: cardDragDisabled,
      dropTargetStyle: {},
      dropTargetClasses: ['drop-target']
    }))}
    onconsider={onCardsConsider}
    onfinalize={onCardsFinalize}
    class="mx-2 flex min-h-10 flex-col gap-y-2 overflow-x-hidden overflow-y-auto"
  >
    {#each list.cards as card (card.id)}
      <Card {card} onLongPress={onCardLongPress} />
    {/each}
  </div>
  <NewCard listId={list.id} pos={nextPosition(list.cards)} />
</div>

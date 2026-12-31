<script>
  import Check from '@lucide/svelte/icons/check';
  import ChevronDown from '@lucide/svelte/icons/chevron-down';
  import { DropdownMenu } from 'bits-ui';
  import { refreshAll } from '$app/navigation';
  import { send } from '#lib/api.js';
  import { nextPosition } from '#lib/helpers.js';
  import { menuClass, menuItemClass } from './ui/styles.js';

  /**
   * @type {{
   *   card: import('#lib/types.d.ts').CardData,
   *   lists: import('#lib/types.d.ts').ListData[]
   * }}
   */
  let { card, lists } = $props();

  /** Moves the card to the end of the list. @param {import('#lib/types.d.ts').ListData} list */
  async function moveTo(list) {
    if (list.id === card.list?.id) return;
    await send('PUT', `/cards/${card.id}`, { listId: list.id, pos: nextPosition(list.cards) });
    await refreshAll();
  }
</script>

<DropdownMenu.Root>
  <DropdownMenu.Trigger
    class="-mx-1.5 flex min-w-0 items-center gap-1 rounded-md px-1.5 py-0.5 font-medium text-ink transition-colors hover:bg-white/8 aria-expanded:bg-white/8 pointer-coarse:py-2"
    title="Move to another list"
  >
    <span class="truncate">{card.list?.name}</span>
    <ChevronDown class="size-4 shrink-0 text-muted" />
  </DropdownMenu.Trigger>
  <DropdownMenu.Portal>
    <DropdownMenu.Content
      class={[menuClass, 'max-h-80 max-w-72 overflow-y-auto']}
      align="start"
      sideOffset={4}
    >
      <p class="px-2.5 pt-1 pb-1.5 text-xs text-muted">Move to</p>
      {#each lists as list (list.id)}
        <DropdownMenu.Item
          class={menuItemClass}
          textValue={list.name}
          onSelect={() => moveTo(list)}
        >
          <span class="grow truncate">{list.name}</span>
          {#if list.id === card.list?.id}<Check class="size-4 shrink-0 text-primary-500" />{/if}
        </DropdownMenu.Item>
      {/each}
    </DropdownMenu.Content>
  </DropdownMenu.Portal>
</DropdownMenu.Root>

<script>
  import ChevronDown from '@lucide/svelte/icons/chevron-down';
  import { DropdownMenu } from 'bits-ui';
  import { hueOf } from '#lib/helpers.js';
  import { buttonClass, menuClass, menuItemClass } from './ui/styles.js';

  /** @type {{ boards: { id: string, name: string }[] }} */
  let { boards } = $props();
</script>

<DropdownMenu.Root>
  <DropdownMenu.Trigger class={buttonClass('ghost', 'sm')}>
    Boards <ChevronDown class="size-4" />
  </DropdownMenu.Trigger>
  <DropdownMenu.Portal>
    <DropdownMenu.Content
      class={[menuClass, 'max-h-96 max-w-72 overflow-y-auto']}
      align="start"
      sideOffset={6}
    >
      {#each boards as board (board.id)}
        <DropdownMenu.Item class={menuItemClass} textValue={board.name}>
          {#snippet child({ props })}
            <a href={`/boards/${board.id}`} {...props}>
              <span class="board-tint size-4 shrink-0 rounded-sm" style:--hue={hueOf(board.id)}
              ></span>
              <span class="truncate">{board.name}</span>
            </a>
          {/snippet}
        </DropdownMenu.Item>
      {/each}
    </DropdownMenu.Content>
  </DropdownMenu.Portal>
</DropdownMenu.Root>

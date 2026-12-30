<script>
  import { hueOf, pluralize } from '#lib/helpers.js';
  import AvatarStack from './AvatarStack.svelte';

  /** @type {{ board: import('../routes/boards/$types').PageData['boards'][number] }} */
  let { board } = $props();
  const cardCount = $derived(board.lists.reduce((sum, list) => sum + list._count.cards, 0));
</script>

<a
  href={`/boards/${board.id}`}
  style:--hue={hueOf(board.id)}
  class="group flex flex-col overflow-hidden rounded-xl border border-line bg-surface shadow-card transition hover:-translate-y-0.5 hover:border-white/25 hover:shadow-float"
>
  <!-- The board in miniature: a column per list, a bar per card -->
  <div
    class="board-tint flex h-28 items-start gap-1.5 overflow-hidden px-4 pt-4"
    aria-hidden="true"
  >
    {#each board.lists.slice(0, 7) as list (list.id)}
      <div class="flex w-8 shrink-0 flex-col gap-1 rounded-sm bg-black/30 p-1 pb-2">
        {#each { length: Math.min(list._count.cards, 9) }, index (index)}
          <div class="h-1.5 rounded-[2px] bg-white/45"></div>
        {/each}
      </div>
    {/each}
  </div>
  <div class="flex items-end justify-between gap-3 px-4 py-3">
    <div class="min-w-0">
      <h2 class="truncate font-bold">{board.name}</h2>
      <p class="text-sm text-muted">
        {#if board.lists.length > 0}
          {pluralize(cardCount, 'card')} in {pluralize(board.lists.length, 'list')}
        {:else}
          No lists yet
        {/if}
      </p>
    </div>
    <AvatarStack users={board.users} max={3} />
  </div>
</a>

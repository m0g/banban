<script>
  import SquareCheckBig from '@lucide/svelte/icons/square-check-big';

  /** @type {{ checklists: import('#lib/types.d.ts').CardSummary['checklists'] }} */
  let { checklists } = $props();
  const items = $derived(checklists.flatMap(({ checkItems }) => checkItems));
  const completed = $derived(items.filter(({ state }) => state === 'complete'));
  const isDone = $derived(items.length > 0 && completed.length === items.length);
</script>

<span class={['flex items-center gap-1', isDone && 'text-success']} title="Checklists">
  <SquareCheckBig class="size-3.5" />
  {#if items.length > 0}
    {completed.length}/{items.length}
  {/if}
</span>

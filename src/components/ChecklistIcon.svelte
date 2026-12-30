<script>
  import { CheckCircleSolid } from 'flowbite-svelte-icons';

  /** @type {{ checklists: import('#lib/types.d.ts').CardSummary['checklists'] }} */
  let { checklists } = $props();
  const items = $derived(checklists.flatMap(({ checkItems }) => checkItems));
  const completed = $derived(items.filter(({ state }) => state === 'complete'));
</script>

<span class="flex gap-1">
  <CheckCircleSolid />
  {#if items.length > 0}
    <span class="text-xs">{completed.length}/{items.length}</span>
  {/if}
</span>

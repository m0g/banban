<script>
  import { refreshAll } from '$app/navigation';
  import { send } from '#lib/api.js';
  import TipTap from './TipTap.svelte';

  /** @type {{ cardId: string }} */
  let { cardId } = $props();
  let showForm = $state(false);

  /** @param {string} text */
  async function onSubmit(text) {
    if (await send('POST', '/comments', { text, cardId })) {
      showForm = false;
      await refreshAll();
    }
  }
</script>

{#if showForm}
  <div class="flex flex-col gap-2">
    <TipTap value="" {onSubmit} onCancel={() => (showForm = false)} />
  </div>
{:else}
  <button
    type="button"
    class="grow cursor-pointer rounded-lg bg-gray-600 px-2 py-1 text-left text-gray-400"
    onclick={() => (showForm = true)}
  >
    Write a comment...
  </button>
{/if}

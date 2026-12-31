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
  <div class="min-w-0 grow">
    <TipTap value="" {onSubmit} onCancel={() => (showForm = false)} />
  </div>
{:else}
  <button
    type="button"
    class="h-9 grow rounded-lg border border-line bg-canvas px-3 text-left text-sm text-muted transition-colors hover:border-white/20 pointer-coarse:h-11"
    onclick={() => (showForm = true)}
  >
    Write a comment…
  </button>
{/if}

<script>
  import { refreshAll } from '$app/navigation';
  import { send } from '#lib/api.js';
  import TipTap from './TipTap.svelte';

  /** @type {{ card: import('#lib/types.d.ts').CardData }} */
  let { card } = $props();
  let showForm = $state(false);

  /** @param {string} desc */
  async function onSubmit(desc) {
    if (await send('PUT', `/cards/${card.id}`, { desc })) {
      await refreshAll();
      showForm = false;
    }
  }

  /** @param {Event} e */
  function onOpen(e) {
    // Let the links of the description work
    if (e.target instanceof Element && e.target.closest('a')) return;
    showForm = true;
  }
</script>

{#if showForm}
  <TipTap value={card.desc} {onSubmit} onCancel={() => (showForm = false)} />
{:else}
  <div
    class={[
      'editor-prose -mx-2 rounded-lg px-2 py-1 transition-colors hover:bg-white/5',
      !card.desc && 'text-muted'
    ]}
    role="button"
    tabindex="0"
    onclick={onOpen}
    onkeydown={(e) => e.key === 'Enter' && onOpen(e)}
  >
    {#if card.desc}
      <!-- eslint-disable-next-line svelte/no-at-html-tags -- sanitized in getCardView -->
      {@html card.desc}
    {:else}
      <span>Add a more detailed description…</span>
    {/if}
  </div>
{/if}

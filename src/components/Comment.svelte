<script>
  import { refreshAll } from '$app/navigation';
  import { send } from '#lib/api.js';
  import ConfirmModal from './ConfirmModal.svelte';

  /** @type {{ comment: { id: string, text: string }, canDelete: boolean }} */
  let { comment, canDelete } = $props();
  let confirming = $state(false);

  async function onConfirm() {
    if (await send('DELETE', `/comments/${comment.id}`)) {
      confirming = false;
      await refreshAll();
    }
  }
</script>

<div class="editor-prose rounded-lg rounded-tl-sm bg-raised px-3 py-2 shadow-card">
  <!-- eslint-disable-next-line svelte/no-at-html-tags -- sanitized in getCardView -->
  {@html comment.text}
</div>
{#if canDelete}
  <button
    type="button"
    class="self-start rounded-sm text-xs text-muted hover:text-ink hover:underline pointer-coarse:py-2 pointer-coarse:pr-4"
    onclick={() => (confirming = true)}
  >
    Delete
  </button>
  <ConfirmModal
    bind:open={confirming}
    title="Delete this comment?"
    message="There is no way to get it back."
    {onConfirm}
  />
{/if}

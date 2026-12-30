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

<div class="grow rounded-lg bg-gray-600 px-2 py-1">
  <!-- eslint-disable-next-line svelte/no-at-html-tags -- sanitized in getCardView -->
  {@html comment.text}
</div>
{#if canDelete}
  <button
    type="button"
    class="cursor-pointer text-sm underline underline-offset-2"
    onclick={() => (confirming = true)}
  >
    Delete
  </button>
  <ConfirmModal
    bind:open={confirming}
    message="Are you sure you want to delete this comment?"
    {onConfirm}
  />
{/if}

<script>
  import Trash2 from '@lucide/svelte/icons/trash-2';
  import { goto } from '$app/navigation';
  import { send } from '#lib/api.js';
  import ConfirmModal from './ConfirmModal.svelte';
  import Button from './ui/Button.svelte';

  /** @type {{ cardId: string, boardId: string }} */
  let { cardId, boardId } = $props();
  let confirming = $state(false);

  async function onConfirm() {
    if (await send('DELETE', `/cards/${cardId}`)) await goto(`/boards/${boardId}`);
  }
</script>

<Button variant="danger-ghost" class="sm:justify-start" onclick={() => (confirming = true)}>
  <Trash2 class="size-4" /> Delete card
</Button>
<ConfirmModal
  bind:open={confirming}
  title="Delete this card?"
  message="Its comments, checklists and attachments are deleted too, and there is no way to get them back."
  {onConfirm}
/>

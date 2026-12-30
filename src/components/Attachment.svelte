<script>
  import { refreshAll } from '$app/navigation';
  import { Button } from 'flowbite-svelte';
  import { TrashBinSolid } from 'flowbite-svelte-icons';
  import { send } from '#lib/api.js';
  import ConfirmModal from './ConfirmModal.svelte';

  /** @type {{ attachment: import('#lib/types.d.ts').AttachmentData }} */
  let { attachment } = $props();
  let confirming = $state(false);

  async function onConfirm() {
    if (await send('DELETE', `/attachments/${attachment.id}`)) {
      confirming = false;
      await refreshAll();
    }
  }
</script>

<li class="flex flex-row items-center justify-between rounded-sm bg-gray-600 px-2 py-1">
  <a href={`/attachments/${attachment.url}`} target="_blank">{attachment.filename}</a>
  <Button
    size="xs"
    outline
    color="alternative"
    aria-label="Delete attachment"
    onclick={() => (confirming = true)}
  >
    <TrashBinSolid />
  </Button>
  <ConfirmModal
    bind:open={confirming}
    message="Are you sure you want to remove this attachment?"
    {onConfirm}
  />
</li>

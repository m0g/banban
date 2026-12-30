<script>
  import FileText from '@lucide/svelte/icons/file-text';
  import Trash2 from '@lucide/svelte/icons/trash-2';
  import { refreshAll } from '$app/navigation';
  import { send } from '#lib/api.js';
  import ConfirmModal from './ConfirmModal.svelte';
  import Button from './ui/Button.svelte';

  /** @type {{ attachment: import('#lib/types.d.ts').AttachmentData }} */
  let { attachment } = $props();
  let confirming = $state(false);

  const href = $derived(`/attachments/${attachment.url}`);
  const isImage = $derived(/\.(png|jpe?g|gif|webp|avif)$/i.test(attachment.filename ?? ''));

  async function onConfirm() {
    if (await send('DELETE', `/attachments/${attachment.id}`)) {
      confirming = false;
      await refreshAll();
    }
  }
</script>

<li class="flex items-center gap-3 rounded-lg bg-raised p-1.5 pr-2 shadow-card">
  <a {href} target="_blank" class="group flex min-w-0 grow items-center gap-3 rounded-md text-sm">
    <span
      class="flex h-10 w-14 shrink-0 items-center justify-center overflow-hidden rounded-md bg-canvas"
    >
      {#if isImage}
        <img src={href} alt="" loading="lazy" class="size-full object-cover" />
      {:else}
        <FileText class="size-5 text-muted" />
      {/if}
    </span>
    <span class="truncate group-hover:underline">{attachment.filename}</span>
  </a>
  <Button
    variant="ghost"
    size="icon"
    aria-label="Delete attachment"
    onclick={() => (confirming = true)}
  >
    <Trash2 class="size-4" />
  </Button>
  <ConfirmModal
    bind:open={confirming}
    title="Delete this attachment?"
    message={`${attachment.filename} will be permanently deleted.`}
    {onConfirm}
  />
</li>

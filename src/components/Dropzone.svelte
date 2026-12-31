<script>
  import Upload from '@lucide/svelte/icons/upload';
  import Dropzone from 'dropzone';
  import { refreshAll } from '$app/navigation';

  /** @type {{ action: string, cardId?: string, label?: string, touchLabel?: string }} */
  let {
    action,
    cardId,
    label = 'Drop files here, or click to browse',
    touchLabel = 'Choose files'
  } = $props();
  let errorMessage = $state('');
  let uploading = $state(false);

  /** @param {HTMLFormElement} form */
  function dropzone(form) {
    const instance = new Dropzone(form, { disablePreviews: true });

    instance.on('sending', () => {
      errorMessage = '';
      uploading = true;
    });
    instance.on('error', (file) => (errorMessage = `${file.name} could not be uploaded`));
    instance.on('complete', (file) => {
      instance.removeFile(file);
      refreshAll();
    });
    instance.on('queuecomplete', () => (uploading = false));

    return () => instance.destroy();
  }
</script>

<form
  {action}
  method="post"
  enctype="multipart/form-data"
  class="dropzone group"
  {@attach dropzone}
>
  <!-- Dropzone opens the file picker on clicks in .dz-message -->
  <button
    type="button"
    class="dz-message flex w-full items-center justify-center gap-2 rounded-lg border border-dashed border-white/20 px-4 py-4 text-sm text-muted transition-colors group-[.dz-drag-hover]:border-primary-500 group-[.dz-drag-hover]:bg-primary-500/10 group-[.dz-drag-hover]:text-ink hover:border-white/40 hover:text-ink"
  >
    <Upload class="size-4" />
    {#if uploading}
      Uploading…
    {:else}
      <span class="pointer-coarse:hidden">{label}</span>
      <span class="not-pointer-coarse:hidden">{touchLabel}</span>
    {/if}
  </button>
  {#if cardId}
    <input type="hidden" name="cardId" value={cardId} />
  {/if}
</form>
{#if errorMessage}
  <p role="alert" class="text-sm text-danger-ink">{errorMessage}</p>
{/if}

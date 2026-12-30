<script>
  import { refreshAll } from '$app/navigation';
  import Dropzone from 'dropzone';
  import 'dropzone/dist/dropzone.css';

  /** @type {{ action: string, cardId?: string }} */
  let { action, cardId } = $props();
  let errorMessage = $state('');

  /** @param {HTMLFormElement} form */
  function dropzone(form) {
    const instance = new Dropzone(form);

    instance.on('sending', () => (errorMessage = ''));
    instance.on('error', (file) => (errorMessage = `${file.name} could not be uploaded`));
    instance.on('complete', (file) => {
      instance.removeFile(file);
      refreshAll();
    });

    return () => instance.destroy();
  }
</script>

<form {action} method="post" enctype="multipart/form-data" class="dropzone" {@attach dropzone}>
  {#if cardId}
    <input type="hidden" name="cardId" value={cardId} />
  {/if}
</form>
{#if errorMessage}
  <p role="alert">{errorMessage}</p>
{/if}

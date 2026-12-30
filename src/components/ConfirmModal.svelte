<script>
  import { AlertDialog } from 'bits-ui';
  import Button from './ui/Button.svelte';
  import { buttonClass, dialogClass, overlayClass } from './ui/styles.js';

  /**
   * @type {{
   *   open: boolean,
   *   title: string,
   *   message: string,
   *   onConfirm: () => void
   * }}
   */
  let { open = $bindable(), title, message, onConfirm } = $props();
</script>

<AlertDialog.Root bind:open>
  <AlertDialog.Portal>
    <AlertDialog.Overlay class={overlayClass} />
    <AlertDialog.Content class={[dialogClass, 'top-[25vh] max-w-sm p-5']}>
      <AlertDialog.Title class="text-lg font-bold">{title}</AlertDialog.Title>
      <AlertDialog.Description class="mt-1 text-sm text-muted">{message}</AlertDialog.Description>
      <div class="mt-5 flex justify-end gap-2">
        <AlertDialog.Cancel class={buttonClass('secondary')}>Cancel</AlertDialog.Cancel>
        <Button variant="danger" onclick={onConfirm}>Delete</Button>
      </div>
    </AlertDialog.Content>
  </AlertDialog.Portal>
</AlertDialog.Root>

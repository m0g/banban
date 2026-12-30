<script>
  import { Button, Modal } from 'flowbite-svelte';
  import { ExclamationCircleOutline } from 'flowbite-svelte-icons';

  /** @type {{ open: boolean, message: string, onConfirm: () => void }} */
  let { open = $bindable(), message, onConfirm } = $props();
</script>

<Modal bind:open size="xs">
  <div class="text-center">
    <ExclamationCircleOutline class="mx-auto mb-4 h-12 w-12 text-gray-400 dark:text-gray-200" />
    <h3 class="mb-5 text-lg font-normal text-gray-500 dark:text-gray-400">{message}</h3>
    <Button color="red" class="me-2" onclick={onConfirm}>Yes, I'm sure</Button>
    <Button color="alternative" onclick={() => (open = false)}>No, cancel</Button>
  </div>
</Modal>

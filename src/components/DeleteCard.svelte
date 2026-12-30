<script>
  import { goto } from '$app/navigation';
  import { Button, GradientButton, Popover } from 'flowbite-svelte';
  import { ExclamationCircleOutline, TrashBinSolid } from 'flowbite-svelte-icons';
  import { send } from '#lib/api.js';

  /** @type {{ cardId: string, boardId: string }} */
  let { cardId, boardId } = $props();

  async function onConfirm() {
    if (await send('DELETE', `/cards/${cardId}`)) await goto(`/boards/${boardId}`);
  }
</script>

<GradientButton color="red" class="relative">
  <TrashBinSolid class="absolute left-4 h-4 w-4" /> Delete
</GradientButton>
<Popover
  class="w-80 text-sm font-light"
  title="Delete card"
  trigger="click"
  placement="bottom"
  arrow={false}
>
  <div class="py-4 text-center">
    <ExclamationCircleOutline class="mx-auto mb-4 h-12 w-12 text-gray-400 dark:text-gray-200" />
    <h3 class="mb-5 text-lg font-normal text-gray-500 dark:text-gray-400">
      Are you sure you want to delete this card?
    </h3>
    <Button color="red" onclick={onConfirm}>Yes, I'm sure</Button>
  </div>
</Popover>

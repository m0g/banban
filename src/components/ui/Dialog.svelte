<script>
  import X from '@lucide/svelte/icons/x';
  import { Dialog } from 'bits-ui';
  import { buttonClass, dialogClass, overlayClass } from './styles.js';

  /** @type {{ open: boolean, title: string, children: import('svelte').Snippet }} */
  let { open = $bindable(), title, children } = $props();
</script>

<Dialog.Root bind:open>
  <Dialog.Portal>
    <Dialog.Overlay class={overlayClass} />
    <Dialog.Content
      class={[
        dialogClass,
        'top-3 flex max-h-[calc(100dvh-1.5rem)] max-w-md flex-col gap-4 p-5 sm:top-[12vh] sm:max-h-[80dvh]'
      ]}
      aria-describedby={undefined}
    >
      <div class="flex items-center justify-between">
        <Dialog.Title class="text-lg font-bold">{title}</Dialog.Title>
        <Dialog.Close class={buttonClass('ghost', 'icon')} aria-label="Close">
          <X class="size-4" />
        </Dialog.Close>
      </div>
      {@render children()}
    </Dialog.Content>
  </Dialog.Portal>
</Dialog.Root>

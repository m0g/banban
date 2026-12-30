<script>
  import SquareCheckBig from '@lucide/svelte/icons/square-check-big';
  import { Popover } from 'bits-ui';
  import { enhance } from '$app/forms';
  import { stayOnPage } from '#lib/api.js';
  import Button from './ui/Button.svelte';
  import Input from './ui/Input.svelte';
  import { buttonClass, floatingClass } from './ui/styles.js';

  /** @type {{ cardId: string }} */
  let { cardId } = $props();
  let open = $state(false);
</script>

<Popover.Root bind:open>
  <Popover.Trigger class={[buttonClass('secondary'), 'sm:justify-start']}>
    <SquareCheckBig class="size-4" /> Add checklist
  </Popover.Trigger>
  <Popover.Portal>
    <Popover.Content class={[floatingClass, 'w-72 p-3']} align="start" sideOffset={6}>
      <form
        class="flex flex-col gap-2"
        action="/checklists"
        method="post"
        {@attach enhance(stayOnPage(() => (open = false)))}
      >
        <Input
          type="text"
          name="name"
          placeholder="Enter checklist title"
          aria-label="Checklist title"
          required
          maxlength={255}
        />
        <input type="hidden" name="cardId" value={cardId} />
        <Button type="submit" size="sm" class="self-start">Add checklist</Button>
      </form>
    </Popover.Content>
  </Popover.Portal>
</Popover.Root>

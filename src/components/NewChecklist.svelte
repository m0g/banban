<script>
  import { enhance } from '$app/forms';
  import { Button, Input, Popover } from 'flowbite-svelte';
  import { CheckCircleSolid } from 'flowbite-svelte-icons';
  import { stayOnPage } from '#lib/api.js';

  /** @type {{ cardId: string }} */
  let { cardId } = $props();
  let isOpen = $state(false);
</script>

<Button color="blue" class="relative w-full">
  <CheckCircleSolid class="absolute left-4 h-4 w-4" /> Checklist
</Button>
<Popover
  bind:isOpen
  class="w-64 text-sm font-light"
  title="Add checklist"
  trigger="click"
  placement="bottom"
  arrow={false}
>
  <form
    class="flex flex-col gap-y-2"
    action="/checklists"
    method="post"
    {@attach enhance(stayOnPage(() => (isOpen = false)))}
  >
    <Input
      type="text"
      name="name"
      placeholder="Enter checklist title"
      required
      maxlength={255}
      autofocus
    />
    <input type="hidden" name="cardId" value={cardId} />
    <Button type="submit">Add checklist</Button>
  </form>
</Popover>

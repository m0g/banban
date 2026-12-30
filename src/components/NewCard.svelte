<script>
  import { enhance } from '$app/forms';
  import { Button, Input } from 'flowbite-svelte';
  import { PlusOutline } from 'flowbite-svelte-icons';
  import { getContext } from 'svelte';
  import { stayOnPage } from '#lib/api.js';
  import { clickOutside } from '#lib/helpers.js';

  /** @type {{ listId: string, pos: number }} */
  let { listId, pos } = $props();
  const ui = getContext('ui');

  const close = () => (ui.openForm = null);
</script>

{#if ui.openForm === listId}
  <div class="flex flex-col gap-y-2 px-4 py-4" {@attach clickOutside(close)}>
    <div>New Card</div>
    <form
      class="flex flex-col gap-y-2"
      action="/cards"
      method="post"
      {@attach enhance(stayOnPage(close))}
    >
      <Input
        type="text"
        name="name"
        placeholder="Enter card title"
        required
        maxlength={255}
        autofocus
      />
      <input type="hidden" name="listId" value={listId} />
      <input type="hidden" name="pos" value={pos} />
      <Button type="submit">Add card</Button>
    </form>
  </div>
{:else}
  <button
    type="button"
    class="flex cursor-pointer flex-row gap-x-2 px-4 pt-1"
    onclick={(e) => {
      e.stopPropagation();
      ui.openForm = listId;
    }}
  >
    <PlusOutline />
    <span>Add a card</span>
  </button>
{/if}

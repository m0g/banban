<script>
  import { enhance } from '$app/forms';
  import { Button, Input } from 'flowbite-svelte';
  import { stayOnPage } from '#lib/api.js';
  import { clickOutside } from '#lib/helpers.js';

  /** @type {{ checkListId: string }} */
  let { checkListId } = $props();
  let showForm = $state(false);

  const close = () => (showForm = false);
</script>

{#if showForm}
  <form
    class="flex flex-col items-start gap-y-2"
    action="/checkitems"
    method="post"
    {@attach enhance(stayOnPage(close))}
    {@attach clickOutside(close)}
  >
    <Input
      type="text"
      name="name"
      placeholder="Enter item name"
      required
      maxlength={255}
      autofocus
    />
    <input type="hidden" name="checkListId" value={checkListId} />
    <div>
      <Button type="submit" color="dark">Add item</Button>
      <Button color="alternative" onclick={close}>Cancel</Button>
    </div>
  </form>
{:else}
  <div>
    <Button
      color="alternative"
      onclick={(/** @type {MouseEvent} */ e) => {
        e.stopPropagation();
        showForm = true;
      }}
    >
      Add an item
    </Button>
  </div>
{/if}

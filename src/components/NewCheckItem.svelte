<script>
  import Plus from '@lucide/svelte/icons/plus';
  import { enhance } from '$app/forms';
  import { stayOnPage } from '#lib/api.js';
  import { clickOutside, escapeKey } from '#lib/helpers.js';
  import Button from './ui/Button.svelte';
  import Input from './ui/Input.svelte';

  /** @type {{ checkListId: string }} */
  let { checkListId } = $props();
  let showForm = $state(false);

  const close = () => (showForm = false);
</script>

{#if showForm}
  <form
    class="flex flex-col gap-2"
    action="/checkitems"
    method="post"
    {@attach enhance(stayOnPage(close))}
    {@attach clickOutside(close)}
    {@attach escapeKey(close)}
  >
    <Input
      type="text"
      name="name"
      placeholder="Enter item name"
      aria-label="Item name"
      required
      maxlength={255}
      autofocus
    />
    <input type="hidden" name="checkListId" value={checkListId} />
    <div class="flex gap-1">
      <Button type="submit" size="sm">Add item</Button>
      <Button variant="ghost" size="sm" onclick={close}>Cancel</Button>
    </div>
  </form>
{:else}
  <Button
    variant="ghost"
    size="sm"
    class="-ml-3 self-start"
    onclick={(/** @type {MouseEvent} */ e) => {
      e.stopPropagation();
      showForm = true;
    }}
  >
    <Plus class="size-4" /> Add an item
  </Button>
{/if}

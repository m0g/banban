<script>
  import Plus from '@lucide/svelte/icons/plus';
  import { enhance } from '$app/forms';
  import { getContext } from 'svelte';
  import { stayOnPage } from '#lib/api.js';
  import { clickOutside, escapeKey } from '#lib/helpers.js';
  import Button from './ui/Button.svelte';
  import Input from './ui/Input.svelte';

  /** @type {{ listId: string, pos: number }} */
  let { listId, pos } = $props();
  const ui = getContext('ui');

  const close = () => (ui.openForm = null);
</script>

{#if ui.openForm === listId}
  <form
    class="flex flex-col gap-2 p-2"
    action="/cards"
    method="post"
    {@attach enhance(stayOnPage(close))}
    {@attach clickOutside(close)}
    {@attach escapeKey(close)}
  >
    <Input
      type="text"
      name="name"
      placeholder="Enter card title"
      aria-label="Card title"
      required
      maxlength={255}
      autofocus
    />
    <input type="hidden" name="listId" value={listId} />
    <input type="hidden" name="pos" value={pos} />
    <div class="flex gap-1">
      <Button type="submit" size="sm">Add card</Button>
      <Button variant="ghost" size="sm" onclick={close}>Cancel</Button>
    </div>
  </form>
{:else}
  <button
    type="button"
    class="m-2 flex items-center gap-2 rounded-lg px-2 py-1.5 text-sm text-muted transition-colors hover:bg-white/8 hover:text-ink pointer-coarse:py-2.5"
    onclick={(e) => {
      e.stopPropagation();
      ui.openForm = listId;
    }}
  >
    <Plus class="size-4" /> Add a card
  </button>
{/if}

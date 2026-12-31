<script>
  import Plus from '@lucide/svelte/icons/plus';
  import { enhance } from '$app/forms';
  import { getContext } from 'svelte';
  import { stayOnPage } from '#lib/api.js';
  import { clickOutside, escapeKey } from '#lib/helpers.js';
  import Button from './ui/Button.svelte';
  import Input from './ui/Input.svelte';

  /** @type {{ boardId: string, pos: number }} */
  let { boardId, pos } = $props();
  const ui = getContext('ui');

  const close = () => (ui.openForm = null);
</script>

{#if ui.openForm === 'new-list'}
  <form
    class="flex w-[82vw] shrink-0 snap-center flex-col gap-2 rounded-xl border border-line bg-surface p-2 shadow-card sm:w-72"
    action="/lists"
    method="post"
    {@attach enhance(stayOnPage(close))}
    {@attach clickOutside(close)}
    {@attach escapeKey(close)}
  >
    <Input
      type="text"
      name="name"
      placeholder="Enter list title"
      aria-label="List title"
      required
      maxlength={255}
      autofocus
    />
    <input type="hidden" name="boardId" value={boardId} />
    <input type="hidden" name="pos" value={pos} />
    <div class="flex gap-1">
      <Button type="submit" size="sm">Add list</Button>
      <Button variant="ghost" size="sm" onclick={close}>Cancel</Button>
    </div>
  </form>
{:else}
  <button
    type="button"
    class="flex w-[82vw] shrink-0 snap-center items-center gap-2 rounded-xl bg-black/20 px-4 py-3 text-sm font-medium transition-colors hover:bg-black/30 sm:w-72"
    onclick={(e) => {
      e.stopPropagation();
      ui.openForm = 'new-list';
    }}
  >
    <Plus class="size-4" /> Add a list
  </button>
{/if}

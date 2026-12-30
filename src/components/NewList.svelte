<script>
  import { enhance } from '$app/forms';
  import { Button, Input } from 'flowbite-svelte';
  import { PlusOutline } from 'flowbite-svelte-icons';
  import { getContext } from 'svelte';
  import { stayOnPage } from '#lib/api.js';
  import { clickOutside } from '#lib/helpers.js';

  /** @type {{ boardId: string, pos: number }} */
  let { boardId, pos } = $props();
  const ui = getContext('ui');

  const close = () => (ui.openForm = null);
</script>

{#if ui.openForm === 'new-list'}
  <div
    class="z-10 flex min-w-60 flex-col gap-y-2 rounded-lg bg-slate-400 px-6 py-4"
    {@attach clickOutside(close)}
  >
    <div>New List</div>
    <form
      class="flex flex-col gap-y-2"
      action="/lists"
      method="post"
      {@attach enhance(stayOnPage(close))}
    >
      <Input
        type="text"
        name="name"
        placeholder="Enter list title"
        required
        maxlength={255}
        autofocus
      />
      <input type="hidden" name="boardId" value={boardId} />
      <input type="hidden" name="pos" value={pos} />
      <Button type="submit">Add list</Button>
    </form>
  </div>
{:else}
  <button
    type="button"
    class="z-10 flex min-w-60 shrink cursor-pointer flex-row gap-x-2 rounded-lg bg-slate-200 px-6 py-4"
    onclick={(e) => {
      e.stopPropagation();
      ui.openForm = 'new-list';
    }}
  >
    <PlusOutline />
    <span>Add another list</span>
  </button>
{/if}

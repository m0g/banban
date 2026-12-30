<script>
  import { refreshAll } from '$app/navigation';
  import { Checkbox } from 'flowbite-svelte';
  import { send } from '#lib/api.js';
  import EditableName from './EditableName.svelte';

  /** @type {{ checkItem: import('#lib/types.d.ts').CheckItemData }} */
  let { checkItem } = $props();
  const url = $derived(`/checkitems/${checkItem.id}`);
  const isChecked = $derived(checkItem.state === 'complete');

  async function onToggle() {
    await send('PUT', url, { state: isChecked ? 'incomplete' : 'complete' });
    await refreshAll();
  }

  async function onDelete() {
    if (await send('DELETE', url)) await refreshAll();
  }
</script>

<div class="flex items-center gap-2 rounded-sm hover:bg-slate-400">
  <Checkbox checked={isChecked} onchange={onToggle} aria-label={checkItem.name} />
  <EditableName
    name={checkItem.name}
    {url}
    placeholder="Enter item name"
    class={isChecked ? 'line-through' : ''}
  />
  <button type="button" class="cursor-pointer px-2" onclick={onDelete}>Delete</button>
</div>

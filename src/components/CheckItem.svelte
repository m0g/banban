<script>
  import Check from '@lucide/svelte/icons/check';
  import X from '@lucide/svelte/icons/x';
  import { Checkbox } from 'bits-ui';
  import { refreshAll } from '$app/navigation';
  import { send } from '#lib/api.js';
  import EditableName from './EditableName.svelte';
  import { buttonClass } from './ui/styles.js';

  /** @type {{ checkItem: import('#lib/types.d.ts').CheckItemData }} */
  let { checkItem } = $props();
  const url = $derived(`/checkitems/${checkItem.id}`);
  // Overridden when toggled, reset whenever fresh data is loaded
  let isChecked = $derived(checkItem.state === 'complete');

  /** @param {boolean} checked */
  async function onToggle(checked) {
    isChecked = checked;
    await send('PUT', url, { state: checked ? 'complete' : 'incomplete' });
    await refreshAll();
  }

  async function onDelete() {
    if (await send('DELETE', url)) await refreshAll();
  }
</script>

<div class="group -mx-2 flex items-center gap-3 rounded-lg px-2 py-0.5 text-sm hover:bg-white/5">
  <Checkbox.Root
    bind:checked={() => isChecked, onToggle}
    aria-label={checkItem.name}
    class="relative flex size-4.5 shrink-0 items-center justify-center rounded-[5px] border border-white/30 text-canvas transition-colors hover:border-white/60 data-[state=checked]:border-primary-500 data-[state=checked]:bg-primary-500 pointer-coarse:after:absolute pointer-coarse:after:-inset-y-2.5 pointer-coarse:after:-right-1.5 pointer-coarse:after:-left-3"
  >
    {#if isChecked}<Check class="size-3.5" strokeWidth={3} />{/if}
  </Checkbox.Root>
  <EditableName
    name={checkItem.name}
    {url}
    placeholder="Enter item name"
    class={isChecked ? 'text-muted line-through' : ''}
  />
  <button
    type="button"
    class={[
      buttonClass('ghost', 'icon'),
      'focus-visible:opacity-100 pointer-fine:opacity-0 pointer-fine:group-hover:opacity-100 pointer-fine:focus-visible:opacity-100'
    ]}
    aria-label={`Delete ${checkItem.name}`}
    onclick={onDelete}
  >
    <X class="size-4" />
  </button>
</div>

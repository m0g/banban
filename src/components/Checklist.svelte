<script>
  import { refreshAll } from '$app/navigation';
  import { Button, Popover } from 'flowbite-svelte';
  import { CheckCircleOutline } from 'flowbite-svelte-icons';
  import { send } from '#lib/api.js';
  import CheckItem from './CheckItem.svelte';
  import EditableName from './EditableName.svelte';
  import NewCheckItem from './NewCheckItem.svelte';

  /** @type {{ checklist: import('#lib/types.d.ts').CheckListData }} */
  let { checklist } = $props();
  const url = $derived(`/checklists/${checklist.id}`);

  async function onConfirm() {
    if (await send('DELETE', url)) await refreshAll();
  }
</script>

<div class="flex grow flex-row gap-2">
  <CheckCircleOutline class="h-8 w-8" />
  <div class="flex grow flex-col gap-2">
    <div class="flex">
      <EditableName
        name={checklist.name}
        {url}
        placeholder="Enter checklist title"
        class="text-xl font-bold"
      />
      <!-- Without triggeredBy, the trigger of a popover is the element before it -->
      <Button color="alternative">Delete</Button>
      <Popover
        class="w-64 text-sm font-light"
        title="Delete checklist?"
        trigger="click"
        placement="bottom"
        arrow={false}
      >
        <div class="flex flex-col gap-2">
          <div>Deleting a checklist is permanent and there is no way to get it back.</div>
          <Button color="red" onclick={onConfirm}>Yes, I'm sure</Button>
        </div>
      </Popover>
    </div>
    {#each checklist.checkItems as checkItem (checkItem.id)}
      <CheckItem {checkItem} />
    {/each}
    <NewCheckItem checkListId={checklist.id} />
  </div>
</div>

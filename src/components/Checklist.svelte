<script>
  import SquareCheckBig from '@lucide/svelte/icons/square-check-big';
  import Trash2 from '@lucide/svelte/icons/trash-2';
  import { Progress } from 'bits-ui';
  import { refreshAll } from '$app/navigation';
  import { send } from '#lib/api.js';
  import CheckItem from './CheckItem.svelte';
  import ConfirmModal from './ConfirmModal.svelte';
  import EditableName from './EditableName.svelte';
  import NewCheckItem from './NewCheckItem.svelte';
  import Button from './ui/Button.svelte';

  /** @type {{ checklist: import('#lib/types.d.ts').CheckListData }} */
  let { checklist } = $props();
  let confirming = $state(false);
  const url = $derived(`/checklists/${checklist.id}`);
  const total = $derived(checklist.checkItems.length);
  const completed = $derived(
    checklist.checkItems.filter(({ state }) => state === 'complete').length
  );

  async function onConfirm() {
    if (await send('DELETE', url)) {
      confirming = false;
      await refreshAll();
    }
  }
</script>

<section class="flex flex-col gap-2">
  <div class="flex items-center gap-2.5">
    <SquareCheckBig class="size-4.5 shrink-0 text-muted" />
    <EditableName
      name={checklist.name}
      {url}
      placeholder="Enter checklist title"
      class="font-bold"
    />
    <Button
      variant="ghost"
      size="icon"
      aria-label="Delete checklist"
      onclick={() => (confirming = true)}
    >
      <Trash2 class="size-4" />
    </Button>
  </div>
  <div class="flex flex-col gap-2 sm:pl-7">
    {#if total > 0}
      <div class="flex items-center gap-3 text-xs text-muted tabular-nums">
        <Progress.Root
          value={completed}
          max={total}
          aria-label="Completed items"
          class="h-1.5 grow overflow-hidden rounded-full bg-white/10"
        >
          <div
            class={[
              'h-full rounded-full transition-[width] duration-300',
              completed === total ? 'bg-success' : 'bg-primary-500'
            ]}
            style:width={`${(completed / total) * 100}%`}
          ></div>
        </Progress.Root>
        {completed}/{total}
      </div>
    {/if}
    <div class="flex flex-col">
      {#each checklist.checkItems as checkItem (checkItem.id)}
        <CheckItem {checkItem} />
      {/each}
    </div>
    <NewCheckItem checkListId={checklist.id} />
  </div>
</section>
<ConfirmModal
  bind:open={confirming}
  title="Delete this checklist?"
  message="Its items are deleted too, and there is no way to get them back."
  {onConfirm}
/>

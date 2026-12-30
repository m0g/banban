<script>
  import { goto } from '$app/navigation';
  import { Modal } from 'flowbite-svelte';
  import {
    ListOutline,
    PaperClipOutline,
    TextSizeOutline,
    WindowOutline
  } from 'flowbite-svelte-icons';
  import CardActivities from './CardActivities.svelte';
  import CardAttachments from './CardAttachments.svelte';
  import CardDesc from './CardDesc.svelte';
  import Checklist from './Checklist.svelte';
  import DeleteCard from './DeleteCard.svelte';
  import EditableName from './EditableName.svelte';
  import NewChecklist from './NewChecklist.svelte';

  /**
   * @type {{
   *   card: import('#lib/types.d.ts').CardData,
   *   user: import('#lib/types.d.ts').PublicUser
   * }}
   */
  let { card, user } = $props();
</script>

<!-- Popovers must be rendered inside of the modal: everything outside of a <dialog> is inert -->
<Modal
  open
  oncancel={() => goto(`/boards/${card.boardId}`)}
  size="lg"
  classes={{ body: 'bg-slate-500 rounded-lg text-white', close: 'text-white' }}
>
  <div class="flex flex-row gap-4">
    <div class="flex grow flex-col gap-4">
      <div class="flex grow flex-row gap-2">
        <WindowOutline class="h-8 w-8" />
        <div class="flex grow flex-col gap-2">
          <EditableName
            name={card.name}
            url={`/cards/${card.id}`}
            placeholder="Enter card title"
            class="text-2xl font-bold"
          />
          <div>In list: {card.list?.name}</div>
        </div>
      </div>
      <div class="flex grow flex-row gap-2">
        <TextSizeOutline class="h-8 w-8" />
        <div class="flex grow flex-col gap-2">
          <h3 class="text-xl font-bold">Description</h3>
          <CardDesc {card} />
        </div>
      </div>
      <div class="flex grow flex-row gap-2">
        <PaperClipOutline class="h-8 w-8" />
        <div class="flex grow flex-col gap-2">
          <h3 class="text-xl font-bold">Attachments</h3>
          <CardAttachments {card} />
        </div>
      </div>
      {#each card.checklists as checklist (checklist.id)}
        <Checklist {checklist} />
      {/each}
      <div class="flex grow flex-row gap-2">
        <ListOutline class="h-8 w-8" />
        <h3 class="text-xl font-bold">Activity</h3>
      </div>
      <CardActivities {card} {user} />
    </div>

    <div class="flex w-48 flex-none flex-col gap-y-2 pt-8">
      <div class="font-bold">Actions</div>
      <NewChecklist cardId={card.id} />
      <DeleteCard cardId={card.id} boardId={card.boardId} />
    </div>
  </div>
</Modal>

<script>
  import Activity from '@lucide/svelte/icons/activity';
  import Paperclip from '@lucide/svelte/icons/paperclip';
  import TextAlignStart from '@lucide/svelte/icons/text-align-start';
  import X from '@lucide/svelte/icons/x';
  import { Dialog } from 'bits-ui';
  import { goto } from '$app/navigation';
  import CardActivities from './CardActivities.svelte';
  import CardAttachments from './CardAttachments.svelte';
  import CardDesc from './CardDesc.svelte';
  import CardSection from './CardSection.svelte';
  import Checklist from './Checklist.svelte';
  import DeleteCard from './DeleteCard.svelte';
  import EditableName from './EditableName.svelte';
  import MoveCard from './MoveCard.svelte';
  import NewChecklist from './NewChecklist.svelte';
  import { buttonClass, dialogClass, overlayClass } from './ui/styles.js';

  /**
   * @type {{
   *   card: import('#lib/types.d.ts').CardData,
   *   user: import('#lib/types.d.ts').PublicUser,
   *   lists: import('#lib/types.d.ts').ListData[]
   * }}
   */
  let { card, user, lists } = $props();

  /** @type {HTMLElement | null} */
  let content = $state(null);
</script>

<Dialog.Root open onOpenChange={(open) => !open && goto(`/boards/${card.boardId}`)}>
  <Dialog.Portal>
    <Dialog.Overlay class={overlayClass} />
    <Dialog.Content
      bind:ref={content}
      class={[
        dialogClass,
        'max-w-3xl overscroll-contain max-sm:top-0 max-sm:h-dvh max-sm:w-full max-sm:rounded-none max-sm:border-0 sm:top-[6vh] sm:max-h-[88dvh]'
      ]}
      aria-describedby={undefined}
      onOpenAutoFocus={(e) => {
        // Rather than the first control, which would look selected
        e.preventDefault();
        content?.focus();
      }}
    >
      <div
        class="sticky top-0 z-10 flex items-start gap-3 border-b border-line bg-surface px-4 py-4 sm:px-6"
      >
        <div class="flex min-w-0 grow flex-col gap-0.5">
          <Dialog.Title class="flex">
            <EditableName
              name={card.name}
              url={`/cards/${card.id}`}
              placeholder="Enter card title"
              class="text-xl leading-tight font-bold tracking-tight"
            />
          </Dialog.Title>
          <div class="flex items-center gap-2.5 text-sm text-muted">
            <span class="shrink-0">In list</span>
            <MoveCard {card} {lists} />
          </div>
        </div>
        <Dialog.Close class={buttonClass('ghost', 'icon')} aria-label="Close">
          <X class="size-4" />
        </Dialog.Close>
      </div>

      <div class="flex flex-col gap-6 p-4 sm:flex-row sm:gap-8 sm:p-6">
        <div class="flex min-w-0 grow flex-col gap-8">
          <CardSection Icon={TextAlignStart} title="Description">
            <CardDesc {card} />
          </CardSection>
          {#each card.checklists as checklist (checklist.id)}
            <Checklist {checklist} />
          {/each}
          <CardSection Icon={Paperclip} title="Attachments">
            <CardAttachments {card} />
          </CardSection>
          <CardSection Icon={Activity} title="Activity">
            <CardActivities {card} {user} />
          </CardSection>
        </div>

        <div class="order-first flex flex-none gap-2 sm:order-last sm:w-40 sm:flex-col">
          <NewChecklist cardId={card.id} />
          <DeleteCard cardId={card.id} boardId={card.boardId} />
        </div>
      </div>
    </Dialog.Content>
  </Dialog.Portal>
</Dialog.Root>

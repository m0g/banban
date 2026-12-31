<script>
  import MessageSquare from '@lucide/svelte/icons/message-square';
  import Paperclip from '@lucide/svelte/icons/paperclip';
  import TextAlignStart from '@lucide/svelte/icons/text-align-start';
  import ChecklistIcon from './ChecklistIcon.svelte';

  /** @type {{ card: import('#lib/types.d.ts').CardSummary }} */
  let { card } = $props();
  const { attachments, comments } = $derived(card._count);
  const hasDetails = $derived(
    card.hasDesc || attachments > 0 || comments > 0 || card.checklists.length > 0
  );
</script>

<div class="rounded-lg">
  <a
    href={`/cards/${card.id}`}
    draggable="false"
    data-sveltekit-preload-data="tap"
    class="flex flex-col gap-2 rounded-lg bg-raised px-3 py-2.5 text-sm shadow-card transition-colors [-webkit-touch-callout:none] hover:bg-hover"
  >
    <span class="leading-snug wrap-anywhere">{card.name}</span>
    {#if hasDetails}
      <span class="flex items-center gap-3 text-xs text-muted tabular-nums">
        {#if card.hasDesc}
          <TextAlignStart class="size-3.5" aria-label="Has a description" />
        {/if}
        {#if attachments > 0}
          <span class="flex items-center gap-1" title="Attachments">
            <Paperclip class="size-3.5" />{attachments}
          </span>
        {/if}
        {#if comments > 0}
          <span class="flex items-center gap-1" title="Comments">
            <MessageSquare class="size-3.5" />{comments}
          </span>
        {/if}
        {#if card.checklists.length > 0}
          <ChecklistIcon checklists={card.checklists} />
        {/if}
      </span>
    {/if}
  </a>
</div>

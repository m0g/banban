<script>
  import { AnnotationSolid, PaperClipOutline, TextSizeOutline } from 'flowbite-svelte-icons';
  import { longpress } from '#lib/helpers.js';
  import ChecklistIcon from './ChecklistIcon.svelte';

  /** @type {{ card: import('#lib/types.d.ts').CardSummary, onLongPress: () => void }} */
  let { card, onLongPress } = $props();
</script>

<div {@attach longpress(onLongPress)}>
  <a
    href={`/cards/${card.id}`}
    draggable="false"
    data-sveltekit-preload-data="tap"
    class="flex min-w-60 flex-row rounded-lg border-2 border-slate-500 bg-slate-500 px-2 py-2 hover:border-white"
  >
    <span class="grow">{card.name}</span>
    {#if card.hasDesc}
      <TextSizeOutline />
    {/if}
    {#if card._count.attachments > 0}
      <PaperClipOutline />
    {/if}
    {#if card._count.comments > 0}
      <AnnotationSolid />
    {/if}
    {#if card.checklists.length > 0}
      <ChecklistIcon checklists={card.checklists} />
    {/if}
  </a>
</div>

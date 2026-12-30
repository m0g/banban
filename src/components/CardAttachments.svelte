<script>
  import Attachment from './Attachment.svelte';
  import Dropzone from './Dropzone.svelte';

  /** @type {{ card: import('#lib/types.d.ts').CardData }} */
  let { card } = $props();
</script>

{#if card.attachments.length > 0}
  <ul class="flex flex-col gap-1.5">
    {#each card.attachments as attachment (attachment.id)}
      <Attachment {attachment} />
    {/each}
  </ul>
{/if}
<Dropzone action="/attachments" cardId={card.id} />

<script>
  import Attachment from './Attachment.svelte';
  import Dropzone from './Dropzone.svelte';

  /** @type {{ card: import('#lib/types.d.ts').CardData }} */
  let { card } = $props();
</script>

<ul class="flex flex-col gap-1">
  {#each card.attachments as attachment (attachment.id)}
    <Attachment {attachment} />
  {/each}
</ul>
<Dropzone action="/attachments" cardId={card.id} />

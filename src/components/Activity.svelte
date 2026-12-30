<script>
  import dayjs from 'dayjs';
  import relativeTime from 'dayjs/plugin/relativeTime.js';
  import Comment from './Comment.svelte';
  import UserAvatar from './UserAvatar.svelte';

  dayjs.extend(relativeTime);

  /** @type {{ action: import('#lib/types.d.ts').ActionData, userId: string }} */
  let { action, userId } = $props();
</script>

{#snippet date()}
  <time
    datetime={action.date.toISOString()}
    title={dayjs(action.date).format('D MMMM YYYY, HH:mm')}
    class="text-xs whitespace-nowrap text-muted"
  >
    {dayjs(action.date).fromNow()}
  </time>
{/snippet}

<div class="flex items-start gap-3 text-sm">
  <UserAvatar user={action.user} />
  {#if action.type === 'commentCard' && action.comment}
    <div class="flex min-w-0 grow flex-col gap-1">
      <div class="flex items-baseline gap-2">
        <b class="font-bold">{action.user?.name}</b>
        {@render date()}
      </div>
      <Comment comment={action.comment} canDelete={action.comment.userId === userId} />
    </div>
  {:else}
    <p class="min-w-0 pt-1.5 wrap-anywhere text-muted [&_b]:font-medium [&_b]:text-ink">
      <b>{action.user?.name}</b>
      {#if action.type === 'addAttachmentToCard'}
        attached <b>{action.attachment?.filename}</b> to this card
      {:else if action.type === 'moveCard'}
        moved this card
        {#if action.text}
          <!-- eslint-disable-next-line svelte/no-at-html-tags -- sanitized in getCardView -->
          to {@html action.text}
        {/if}
      {:else if action.type === 'addCheckListToCard'}
        added a checklist <b>{action.checkList?.name}</b> to this card
      {:else if action.type === 'deleteCheckListFromCard'}
        <!-- eslint-disable-next-line svelte/no-at-html-tags -- sanitized in getCardView -->
        {@html action.text}
      {:else}
        added this card
      {/if}
      <span class="ml-1">{@render date()}</span>
    </p>
  {/if}
</div>

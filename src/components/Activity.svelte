<script>
  import dayjs from 'dayjs';
  import relativeTime from 'dayjs/plugin/relativeTime.js';
  import Comment from './Comment.svelte';
  import UserAvatar from './UserAvatar.svelte';

  dayjs.extend(relativeTime);

  /** @type {{ action: import('#lib/types.d.ts').ActionData, userId: string }} */
  let { action, userId } = $props();
</script>

<div class="flex flex-row items-start gap-2">
  <UserAvatar user={action.user} class="mt-2 h-8 w-8" />
  <div class="flex flex-col">
    <div>
      <b class="font-bold">{action.user?.name}</b>
      {#if action.type === 'addAttachmentToCard'}
        <span>attached <b class="font-bold">{action.attachment?.filename}</b> to this card</span>
      {:else if action.type === 'moveCard'}
        <span>
          moved this card
          {#if action.text}
            <!-- eslint-disable-next-line svelte/no-at-html-tags -- sanitized in getCardView -->
            to {@html action.text}
          {/if}
        </span>
      {:else if action.type === 'commentCard' && action.comment}
        <Comment comment={action.comment} canDelete={action.comment.userId === userId} />
      {:else if action.type === 'addCheckListToCard'}
        <span>
          added a checklist <b class="font-bold">{action.checkList?.name}</b> to this card
        </span>
      {:else if action.type === 'deleteCheckListFromCard'}
        <!-- eslint-disable-next-line svelte/no-at-html-tags -- sanitized in getCardView -->
        <span>{@html action.text}</span>
      {:else}
        <span>added this card</span>
      {/if}
    </div>
    <em class="text-sm">{dayjs(action.date).fromNow()}</em>
  </div>
</div>

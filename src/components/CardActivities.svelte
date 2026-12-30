<script>
  import Activity from './Activity.svelte';
  import CommentText from './CommentText.svelte';
  import UserAvatar from './UserAvatar.svelte';

  /**
   * @type {{
   *   card: import('#lib/types.d.ts').CardData,
   *   user: import('#lib/types.d.ts').PublicUser
   * }}
   */
  let { card, user } = $props();
</script>

<div class="flex flex-col gap-3">
  <div class="flex flex-row items-center gap-2">
    <UserAvatar {user} />
    <CommentText cardId={card.id} />
  </div>
  {#each card.actions as action (action.id)}
    <Activity {action} userId={user.id} />
  {/each}
</div>

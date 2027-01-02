<script>
  import UserAvatar from './UserAvatar.svelte';

  /**
   * With `online`, the ids of the users who are present, they come first and the others are dimmed.
   * @type {{ users: import('#lib/types.d.ts').PublicUser[], online?: string[], max?: number }}
   */
  let { users, online, max = 4 } = $props();

  /** @param {{ id: string }} user */
  const isOnline = (user) => !!online?.includes(user.id);
  const sorted = $derived([...users.filter(isOnline), ...users.filter((user) => !isOnline(user))]);
  const onlineNames = $derived(users.filter(isOnline).map(({ name }) => name));
</script>

<div class="flex -space-x-1">
  {#each sorted.slice(0, max) as user (user.id)}
    <UserAvatar
      {user}
      class={[
        'size-7 text-[0.6875rem] ring-2',
        isOnline(user) ? 'z-1 ring-success' : 'ring-black/30',
        online && !isOnline(user) && 'opacity-50'
      ]}
    />
  {/each}
  {#if users.length > max}
    <span
      class="inline-flex size-7 items-center justify-center rounded-full bg-raised text-[0.6875rem] font-bold ring-2 ring-black/30"
    >
      +{users.length - max}
    </span>
  {/if}
</div>
{#if onlineNames.length > 0}
  <span class="sr-only">Online: {onlineNames.join(', ')}</span>
{/if}

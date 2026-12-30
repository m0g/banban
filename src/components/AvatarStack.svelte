<script>
  import UserAvatar from './UserAvatar.svelte';

  /** @type {{ users: import('#lib/types.d.ts').PublicUser[], max?: number }} */
  let { users, max = 4 } = $props();
</script>

<div class="flex -space-x-1">
  {#each users.slice(0, max) as user (user.id)}
    <UserAvatar {user} class="size-7 text-[0.6875rem] ring-2 ring-black/30" />
  {/each}
  {#if users.length > max}
    <span
      class="inline-flex size-7 items-center justify-center rounded-full bg-raised text-[0.6875rem] font-bold ring-2 ring-black/30"
    >
      +{users.length - max}
    </span>
  {/if}
</div>

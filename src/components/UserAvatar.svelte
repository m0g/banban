<script>
  import { Avatar } from 'flowbite-svelte';

  /** @type {{ user: { name: string, avatar: string | null } | null, class?: string }} */
  let { user, class: className = 'h-8 w-8' } = $props();
</script>

{#if user?.avatar}
  <Avatar src={`/images/${user.avatar}`} alt={user.name} class={className} />
{:else}
  <Avatar class={className} />
{/if}

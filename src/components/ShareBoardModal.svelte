<script>
  import { refreshAll } from '$app/navigation';
  import { Button, Modal, MultiSelect } from 'flowbite-svelte';
  import { send } from '#lib/api.js';
  import UserAvatar from './UserAvatar.svelte';

  /**
   * @type {{
   *   open: boolean,
   *   board: import('#lib/types.d.ts').BoardData,
   *   users: import('#lib/types.d.ts').PublicUser[]
   * }}
   */
  let { open = $bindable(), board, users } = $props();
  let selected = $state(/** @type {string[]} */ ([]));

  const candidates = $derived(
    users
      .filter(({ id }) => !board.users.some((member) => member.id === id))
      .map(({ id, name }) => ({ value: id, name }))
  );

  async function onShare() {
    if (await send('PUT', `/boards/${board.id}`, { user_ids: selected.join(',') })) {
      selected = [];
      await refreshAll();
    }
  }
</script>

<Modal
  bind:open
  classes={{ body: 'bg-slate-500 rounded-lg text-white min-h-96', close: 'text-white' }}
>
  <h2 class="mt-0 text-lg font-bold">Share board</h2>
  <div class="flex gap-2">
    <MultiSelect class="grow" items={candidates} bind:value={selected} />
    <Button onclick={onShare} disabled={selected.length === 0}>Share</Button>
  </div>
  <h3>Board members</h3>
  <div class="flex flex-col gap-2">
    {#each board.users as user (user.id)}
      <div class="flex flex-row items-center gap-2">
        <UserAvatar {user} />
        <span>{user.name}</span>
      </div>
    {/each}
  </div>
</Modal>

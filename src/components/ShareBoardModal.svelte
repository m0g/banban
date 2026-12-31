<script>
  import Check from '@lucide/svelte/icons/check';
  import UserPlus from '@lucide/svelte/icons/user-plus';
  import X from '@lucide/svelte/icons/x';
  import { Combobox } from 'bits-ui';
  import { refreshAll } from '$app/navigation';
  import { send } from '#lib/api.js';
  import Button from './ui/Button.svelte';
  import Dialog from './ui/Dialog.svelte';
  import Input from './ui/Input.svelte';
  import { menuClass, menuItemClass } from './ui/styles.js';
  import UserAvatar from './UserAvatar.svelte';

  /**
   * @type {{
   *   board: import('#lib/types.d.ts').BoardData,
   *   users: import('#lib/types.d.ts').PublicUser[]
   * }}
   */
  let { board, users } = $props();
  let open = $state(false);
  let selected = $state(/** @type {string[]} */ ([]));
  let search = $state('');

  const candidates = $derived(
    users.filter(({ id }) => !board.users.some((member) => member.id === id))
  );
  const matches = $derived(
    candidates.filter(({ name }) => name.toLowerCase().includes(search.trim().toLowerCase()))
  );
  const selectedUsers = $derived(candidates.filter(({ id }) => selected.includes(id)));

  async function onShare() {
    if (await send('PUT', `/boards/${board.id}`, { user_ids: selected.join(',') })) {
      selected = [];
      await refreshAll();
    }
  }
</script>

<Button variant="secondary" size="sm" onclick={() => (open = true)}>
  <UserPlus class="size-4" /> <span class="max-sm:sr-only">Share</span>
</Button>

<Dialog bind:open title="Share board">
  {#if candidates.length > 0}
    <div class="flex gap-2">
      <Combobox.Root type="multiple" bind:value={selected} onValueChange={() => (search = '')}>
        <Combobox.Input oninput={(e) => (search = e.currentTarget.value)}>
          {#snippet child({ props })}
            <!-- bits-ui would fill it with the name of the last selected user -->
            <Input
              {...props}
              value={search}
              class="min-w-0"
              placeholder="Search people by name"
              aria-label="People to share the board with"
            />
          {/snippet}
        </Combobox.Input>
        <Combobox.Portal>
          <Combobox.Content
            class={[menuClass, 'max-h-64 w-(--bits-combobox-anchor-width) overflow-y-auto']}
            sideOffset={6}
          >
            {#each matches as user (user.id)}
              <Combobox.Item value={user.id} label={user.name} class={menuItemClass}>
                {#snippet children({ selected })}
                  <UserAvatar {user} class="size-6 text-[0.625rem]" />
                  <span class="grow truncate">{user.name}</span>
                  {#if selected}<Check class="size-4 text-primary-500" />{/if}
                {/snippet}
              </Combobox.Item>
            {:else}
              <p class="px-2.5 py-2 text-muted">Nobody matches this name.</p>
            {/each}
          </Combobox.Content>
        </Combobox.Portal>
      </Combobox.Root>
      <Button onclick={onShare} disabled={selected.length === 0}>Share</Button>
    </div>
    {#if selectedUsers.length > 0}
      <ul class="flex flex-wrap gap-1.5">
        {#each selectedUsers as user (user.id)}
          <li class="flex items-center gap-1.5 rounded-full bg-raised py-1 pr-1.5 pl-1 text-sm">
            <UserAvatar {user} class="size-5 text-[0.5rem]" />
            {user.name}
            <button
              type="button"
              class="rounded-full p-0.5 text-muted hover:bg-white/10 hover:text-ink pointer-coarse:p-2"
              aria-label={`Remove ${user.name}`}
              onclick={() => (selected = selected.filter((id) => id !== user.id))}
            >
              <X class="size-3.5" />
            </button>
          </li>
        {/each}
      </ul>
    {/if}
  {:else}
    <p class="text-sm text-muted">Everyone on this server is already a member of this board.</p>
  {/if}

  <div class="flex flex-col gap-2.5">
    <h3 class="text-sm font-medium text-muted">Members</h3>
    {#each board.users as user (user.id)}
      <div class="flex items-center gap-2.5">
        <UserAvatar {user} />
        <span class="truncate">{user.name}</span>
      </div>
    {/each}
  </div>
</Dialog>

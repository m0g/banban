<script>
  import LogOut from '@lucide/svelte/icons/log-out';
  import Settings from '@lucide/svelte/icons/settings';
  import User from '@lucide/svelte/icons/user';
  import { DropdownMenu } from 'bits-ui';
  import { dev, version } from '$app/env';
  import { enhance } from '$app/forms';
  import RecentBoards from './RecentBoards.svelte';
  import Button from './ui/Button.svelte';
  import { menuClass, menuItemClass } from './ui/styles.js';
  import UserAvatar from './UserAvatar.svelte';

  /** @type {{ user: import('../routes/$types').LayoutData['user'] }} */
  let { user } = $props();

  /** @type {HTMLFormElement | undefined} */
  let signOutForm = $state();
</script>

<nav
  class="flex h-14 shrink-0 items-center justify-between border-b border-line bg-canvas px-3 sm:px-5"
>
  <div class="flex items-center gap-3">
    <a href="/" class="flex items-center gap-2.5 rounded-md" title={`Version ${version}`}>
      <img src="/favicon.svg" alt="" class="size-7" />
      <span class="text-lg font-bold tracking-tight">BanBan</span>
    </a>
    {#if dev}
      <span class="rounded-sm bg-red-500 px-1.5 py-0.5 text-xs font-bold text-white">dev</span>
    {/if}
    {#if user && user.boards.length > 0}
      <RecentBoards boards={user.boards} />
    {/if}
  </div>
  {#if user}
    <DropdownMenu.Root>
      <DropdownMenu.Trigger
        class="relative rounded-full pointer-coarse:after:absolute pointer-coarse:after:-inset-1.5"
        aria-label="User menu"
      >
        <UserAvatar {user} />
      </DropdownMenu.Trigger>
      <DropdownMenu.Portal>
        <DropdownMenu.Content class={menuClass} align="end" sideOffset={8}>
          <div class="max-w-64 px-2.5 pt-1.5 pb-2">
            <div class="truncate font-bold">{user.name}</div>
            <div class="truncate text-muted">{user.email}</div>
          </div>
          <DropdownMenu.Separator class="-mx-1.5 mb-1.5 h-px bg-line" />
          <DropdownMenu.Item class={menuItemClass} textValue="Profile">
            {#snippet child({ props })}
              <a href={`/users/${user.id}`} {...props}>
                <User class="size-4 text-muted" /> Profile
              </a>
            {/snippet}
          </DropdownMenu.Item>
          <DropdownMenu.Item class={menuItemClass} textValue="Settings">
            {#snippet child({ props })}
              <a href="/settings" {...props}><Settings class="size-4 text-muted" /> Settings</a>
            {/snippet}
          </DropdownMenu.Item>
          <DropdownMenu.Separator class="-mx-1.5 my-1.5 h-px bg-line" />
          <DropdownMenu.Item class={menuItemClass} onSelect={() => signOutForm?.requestSubmit()}>
            <LogOut class="size-4 text-muted" /> Sign out
          </DropdownMenu.Item>
        </DropdownMenu.Content>
      </DropdownMenu.Portal>
    </DropdownMenu.Root>
    <!-- Outside of the menu, which is removed as soon as an item is selected -->
    <form
      method="post"
      action="/signout"
      class="hidden"
      bind:this={signOutForm}
      {@attach enhance()}
    ></form>
  {:else}
    <div class="flex items-center gap-1">
      <Button href="/signin" variant="ghost" size="sm">Sign in</Button>
      <Button href="/signup" variant="secondary" size="sm">Sign up</Button>
    </div>
  {/if}
</nav>

<script>
  import { version } from '$app/env';
  import { enhance } from '$app/forms';
  import {
    Dropdown,
    DropdownDivider,
    DropdownGroup,
    DropdownHeader,
    DropdownItem,
    Navbar,
    NavBrand
  } from 'flowbite-svelte';
  import RecentBoards from './RecentBoards.svelte';
  import UserAvatar from './UserAvatar.svelte';

  /** @type {{ user: import('../routes/$types').LayoutData['user'] }} */
  let { user } = $props();
</script>

<Navbar fluid color="dark">
  <div class="flex items-center gap-2">
    <NavBrand href="/" class="flex gap-2">
      <img src="/favicon.svg" alt="BanBan logo" class="w-8" />
      <div class="flex flex-col">
        <span class="self-center text-xl font-semibold whitespace-nowrap dark:text-white">
          BanBan
        </span>
        <span class="text-xs text-gray-400">{version}</span>
      </div>
    </NavBrand>
    {#if user && user.boards.length > 0}
      <RecentBoards boards={user.boards} />
    {/if}
    {#if !user}
      <a href="/signin" class="px-2 text-white hover:underline">Sign in</a>
      <a href="/signup" class="px-2 text-white hover:underline">Sign up</a>
    {/if}
  </div>
  {#if user}
    <div class="cursor-pointer" role="button" tabindex="0" aria-label="User menu">
      <UserAvatar {user} class="h-10 w-10" />
    </div>
    <Dropdown class="rounded-lg border border-gray-500">
      <DropdownHeader>
        <span class="block text-sm">{user.name}</span>
        <span class="block truncate text-sm font-medium">{user.email}</span>
      </DropdownHeader>
      <DropdownGroup>
        <DropdownItem href={`/users/${user.id}`}>Profile</DropdownItem>
        <DropdownItem href="/settings">Settings</DropdownItem>
      </DropdownGroup>
      <DropdownDivider />
      <form method="post" {@attach enhance()} action="/signout" class="px-4 py-2">
        <button type="submit" class="w-full cursor-pointer text-left text-sm">Sign out</button>
      </form>
    </Dropdown>
  {/if}
</Navbar>

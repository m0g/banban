<script>
  import { enhance } from '$app/forms';
  import { Button, Input, Label } from 'flowbite-svelte';

  /** @type {import('./$types').PageProps} */
  let { data, form } = $props();
</script>

<svelte:head>
  <title>Sign-up | BanBan</title>
</svelte:head>

<main class="flex grow flex-col bg-linear-to-r from-sky-500 to-indigo-500">
  <div class="mx-auto my-4 flex w-72 flex-col gap-4 rounded-lg bg-slate-300 px-4 py-4 shadow-md">
    <h1 class="text-center text-lg font-bold">Sign up</h1>
    {#if data.disabled}
      <p>Sign-up is disabled on this server.</p>
    {:else}
      {#if form?.message}
        <p role="alert" class="text-red-700">{form.message}</p>
      {/if}
      <form method="post" {@attach enhance()} class="flex flex-col gap-4">
        <div>
          <Label for="email" class="dark:text-gray-900">Email</Label>
          <Input type="email" name="email" id="email" autocomplete="username" required />
        </div>
        <div>
          <Label for="name" class="dark:text-gray-900">Name</Label>
          <Input name="name" id="name" autocomplete="name" required maxlength={255} />
        </div>
        <div>
          <Label for="password" class="dark:text-gray-900">Password</Label>
          <Input
            type="password"
            name="password"
            id="password"
            autocomplete="new-password"
            required
            minlength={8}
            maxlength={255}
          />
        </div>
        <a
          href="https://xkcd.com/936/"
          target="_blank"
          rel="noopener noreferrer"
          class="text-primary-700 underline"
        >
          How to choose a password?
        </a>
        <Button type="submit">Continue</Button>
      </form>
    {/if}
  </div>
</main>

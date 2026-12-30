<script>
  import { enhance } from '$app/forms';
  import { Button, Input, Label } from 'flowbite-svelte';

  /** @type {import('./$types').PageProps} */
  let { form } = $props();
</script>

<svelte:head>
  <title>Sign-in | BanBan</title>
</svelte:head>

<main class="flex grow flex-col bg-linear-to-r from-emerald-500 to-teal-500">
  <div class="mx-auto my-4 flex w-72 flex-col gap-4 rounded-lg bg-slate-300 px-4 py-4 shadow-md">
    <h1 class="text-center text-lg font-bold">Sign in</h1>
    {#if form?.message}
      <p role="alert" class="text-red-700">{form.message}</p>
    {/if}
    <form method="post" {@attach enhance()} class="flex flex-col gap-4">
      <div>
        <Label for="email" class="dark:text-gray-900">Email</Label>
        <Input type="email" name="email" id="email" autocomplete="username" required />
      </div>
      <div>
        <Label for="password" class="dark:text-gray-900">Password</Label>
        <Input
          type="password"
          name="password"
          id="password"
          autocomplete="current-password"
          required
        />
      </div>
      <Button type="submit">Continue</Button>
    </form>
  </div>
</main>

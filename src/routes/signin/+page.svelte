<script>
  import { enhance } from '$app/forms';
  import AuthCard from '#components/AuthCard.svelte';
  import Button from '#components/ui/Button.svelte';
  import Field from '#components/ui/Field.svelte';

  /** @type {import('./$types').PageProps} */
  let { form } = $props();
</script>

<svelte:head>
  <title>Sign-in | BanBan</title>
</svelte:head>

<AuthCard title="Sign in to BanBan" message={form?.message}>
  <form method="post" {@attach enhance()} class="flex flex-col gap-4">
    <Field label="Email" type="email" name="email" autocomplete="username" required />
    <Field
      label="Password"
      type="password"
      name="password"
      autocomplete="current-password"
      required
    />
    <Button type="submit" class="mt-1">Sign in</Button>
  </form>
  {#snippet footer()}
    No account yet? <a href="/signup" class="font-medium text-ink hover:underline">Sign up</a>
  {/snippet}
</AuthCard>
